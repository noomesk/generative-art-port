import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { SKILL_GROUPS } from './skills-data';
import { useTranslation } from '../../i18n/LanguageContext';
import './style.css';

const LEVEL_COLORS = [
  '#1a1a1d',
  '#2d2f34',
  '#4c515a',
  '#757d8a',
  '#aab2be',
  '#e1e5eb',
];
// Tono amarillo pálido tomado de la semilla del hero (#d6cc9e)
const HIGHLIGHT_COLOR = '#d6cc9e';

const SkillsChart = () => {
  const { t } = useTranslation();
  const hostRef = useRef(null);
  const canvasHostRef = useRef(null);
  const tooltipRef = useRef(null);

  const [cameraMode, setCameraMode] = useState('3d');
  const [activeView, setActiveView] = useState('category');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [isReady, setIsReady] = useState(false);

  const sceneRefs = useRef({
    renderer: null,
    scene: null,
    camera: null,
    controls: null,
    bars: [],
    animId: null,
    positionBars: null,
  });

  useEffect(() => {
    const container = hostRef.current;
    const canvasHost = canvasHostRef.current;
    if (!container || !canvasHost) return;

    // Prepare flattened list of skills with labels
    const allSkills = [];
    SKILL_GROUPS.forEach((group, groupIdx) => {
      const groupLabel = t(`about.groups.${group.key}`) || group.key;
      group.skills.forEach((skill, skillIdx) => {
        allSkills.push({
          ...skill,
          groupKey: group.key,
          groupLabel,
          groupIdx,
          skillIdx,
        });
      });
    });

    const scene = new THREE.Scene();

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(11, 12, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    canvasHost.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 6;
    controls.maxDistance = 35;
    controls.target.set(0, 1, 0);
    controls.update();

    // Lighting
    const ambientLight = new THREE.HemisphereLight(0xffffff, 0x1a1a20, 1.2);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight.position.set(12, 18, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 0.5;
    dirLight.shadow.camera.far = 40;
    dirLight.shadow.camera.left = -12;
    dirLight.shadow.camera.right = 12;
    dirLight.shadow.camera.top = 12;
    dirLight.shadow.camera.bottom = -12;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x8c877e, 0.6);
    fillLight.position.set(-10, 8, -8);
    scene.add(fillLight);

    // Floor
    const floorGeo = new THREE.PlaneGeometry(36, 36);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.28 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(24, 24, 0x222226, 0x161619);
    gridHelper.position.y = 0.001;
    scene.add(gridHelper);

    // Bars
    const barBoxGeo = new THREE.BoxGeometry(1, 1, 1);
    const barWidth = 0.72;
    const barDepth = 0.72;

    const bars = allSkills.map((item) => {
      const baseColor = new THREE.Color(LEVEL_COLORS[item.level] || LEVEL_COLORS[3]);
      const mat = new THREE.MeshStandardMaterial({
        color: baseColor,
        roughness: 0.35,
        metalness: 0.15,
      });

      const mesh = new THREE.Mesh(barBoxGeo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { ...item, baseColor };

      scene.add(mesh);
      return mesh;
    });

    const positionBars = (mode) => {
      if (mode === 'category') {
        const numRows = SKILL_GROUPS.length;
        const rowSpacing = 1.8;
        const colSpacing = 1.35;

        let index = 0;
        SKILL_GROUPS.forEach((group, rowIdx) => {
          const z = (rowIdx - (numRows - 1) / 2) * rowSpacing;
          const count = group.skills.length;
          group.skills.forEach((skill, colIdx) => {
            const x = (colIdx - (count - 1) / 2) * colSpacing;
            const mesh = bars[index];
            if (mesh) {
              const height = Math.max(0.4, (skill.level / 5) * 3.6);
              mesh.scale.set(barWidth, height, barDepth);
              mesh.position.set(x, height / 2, z);
            }
            index++;
          });
        });
      } else {
        const sorted = [...allSkills].sort((a, b) => b.level - a.level || a.name.localeCompare(b.name));
        const cols = 5;
        const spacing = 1.5;

        sorted.forEach((item, i) => {
          const row = Math.floor(i / cols);
          const col = i % cols;
          const x = (col - (cols - 1) / 2) * spacing;
          const z = (row - 2) * spacing;

          const mesh = bars.find((b) => b.userData.name === item.name);
          if (mesh) {
            const height = Math.max(0.4, (item.level / 5) * 3.6);
            mesh.scale.set(barWidth, height, barDepth);
            mesh.position.set(x, height / 2, z);
          }
        });
      }
    };

    positionBars(activeView);

    sceneRefs.current = {
      renderer,
      scene,
      camera,
      controls,
      bars,
      positionBars,
      animId: null,
    };

    setIsReady(true);

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let currentHoveredMesh = null;

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(bars);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (currentHoveredMesh !== hit) {
          if (currentHoveredMesh) {
            currentHoveredMesh.material.color.copy(currentHoveredMesh.userData.baseColor);
          }
          currentHoveredMesh = hit;
          currentHoveredMesh.material.color.set(HIGHLIGHT_COLOR);
          setHoveredSkill(currentHoveredMesh.userData);
        }

        if (tooltipRef.current) {
          const tooltip = tooltipRef.current;
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          tooltip.style.transform = `translate(${Math.min(rect.width - 220, Math.max(10, x + 14))}px, ${Math.max(10, y - 70)}px)`;
        }
      } else {
        if (currentHoveredMesh) {
          currentHoveredMesh.material.color.copy(currentHoveredMesh.userData.baseColor);
          currentHoveredMesh = null;
          setHoveredSkill(null);
        }
      }
    };

    const onPointerLeave = () => {
      if (currentHoveredMesh) {
        currentHoveredMesh.material.color.copy(currentHoveredMesh.userData.baseColor);
        currentHoveredMesh = null;
      }
      setHoveredSkill(null);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerdown', onPointerMove);
    dom.addEventListener('pointerleave', onPointerLeave);

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    sceneRefs.current.animId = animId;

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerleave', onPointerLeave);

      bars.forEach((b) => {
        b.geometry.dispose();
        b.material.dispose();
      });
      barBoxGeo.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      renderer.dispose();
      if (canvasHost.contains(renderer.domElement)) {
        canvasHost.removeChild(renderer.domElement);
      }
    };
  }, [t]);

  useEffect(() => {
    if (sceneRefs.current?.positionBars) {
      sceneRefs.current.positionBars(activeView);
    }
  }, [activeView]);

  const handleCameraToggle = (mode) => {
    setCameraMode(mode);
    const { camera, controls } = sceneRefs.current;
    if (!camera || !controls) return;

    if (mode === 'top') {
      camera.position.set(0, 18, 0.001);
      controls.target.set(0, 0, 0);
    } else {
      camera.position.set(11, 12, 14);
      controls.target.set(0, 1, 0);
    }
    controls.update();
  };

  const renderStars = (level) => {
    return '■'.repeat(level) + '□'.repeat(5 - level);
  };

  return (
    <div ref={hostRef} className="skills-chart-container" aria-label="3D Skills Visualizer">
      <header className="page-header">
        <div>
          <h4 className="chart-title">{t('about.coreStack') || 'Core Skills'}</h4>
          <p className="chart-subtitle">{activeView === 'category' ? 'Grouped by domain' : 'Sorted by proficiency'}</p>
        </div>
        <div className="view-switch" role="group" aria-label="Skill layout view">
          <button
            type="button"
            aria-pressed={activeView === 'category'}
            onClick={() => setActiveView('category')}
          >
            By Domain
          </button>
          <button
            type="button"
            aria-pressed={activeView === 'ranked'}
            onClick={() => setActiveView('ranked')}
          >
            Ranked
          </button>
        </div>
      </header>

      <div ref={canvasHostRef} className="chart-viewport" tabIndex={0} />

      <div
        ref={tooltipRef}
        className="tooltip"
        data-open={Boolean(hoveredSkill)}
        aria-hidden={!hoveredSkill}
      >
        {hoveredSkill && (
          <>
            <span className="tooltip-cat">{hoveredSkill.groupLabel}</span>
            <strong className="tooltip-name">{hoveredSkill.name}</strong>
            <span className="tooltip-level">
              <span className="tooltip-stars">{renderStars(hoveredSkill.level)}</span>
              <span>Level {hoveredSkill.level}/5</span>
            </span>
          </>
        )}
      </div>

      {!isReady && <p className="chart-notice">Initializing 3D…</p>}

      <footer className="chart-footer">
        <button
          type="button"
          aria-pressed={cameraMode === 'top'}
          onClick={() => handleCameraToggle('top')}
        >
          Top View
        </button>
        <button
          type="button"
          aria-pressed={cameraMode === '3d'}
          onClick={() => handleCameraToggle('3d')}
        >
          3D Orbit
        </button>
      </footer>
    </div>
  );
};

export default SkillsChart;
