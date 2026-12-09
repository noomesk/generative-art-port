import React, { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from '../i18n/LanguageContext';

const GROUP_KEYS = ['visual', 'dev', 'ai', 'science', 'other'];

// Pestanas de habilidades. Un indicador fino se desliza hasta la pestana
// elegida (solo transform, sin rebote) y el panel muestra sus skills.
const SkillsFan = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const [ind, setInd] = useState({ x: 0, w: 0 });

  const measure = () => {
    const el = tabRefs.current[active];
    if (el) setInd({ x: el.offsetLeft, w: el.offsetWidth });
  };

  useLayoutEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const tags = t(`about.tags.${GROUP_KEYS[active]}`);
  const tagList = Array.isArray(tags) ? tags : [];

  return (
    <div className="font-mono">
      <div role="tablist" aria-label={t('about.coreStack')} className="relative flex flex-wrap gap-x-6 gap-y-2 border-b border-temporal-border">
        {GROUP_KEYS.map((key, index) => (
          <button
            key={key}
            ref={(el) => (tabRefs.current[index] = el)}
            type="button"
            role="tab"
            id={`skills-tab-${key}`}
            aria-selected={active === index}
            aria-controls="skills-panel"
            onClick={() => setActive(index)}
            className={`pb-3 text-sm uppercase tracking-widest transition-colors ${
              active === index ? 'text-temporal-text' : 'text-temporal-muted hover:text-temporal-text'
            }`}
          >
            {t(`about.groups.${key}`)}
          </button>
        ))}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px bg-temporal-accent transition-transform duration-300 ease-out"
          style={{ width: ind.w, transform: `translateX(${ind.x}px)` }}
        />
      </div>

      <div
        id="skills-panel"
        role="tabpanel"
        aria-labelledby={`skills-tab-${GROUP_KEYS[active]}`}
        className="pt-6 flex flex-wrap gap-2 min-h-[120px] content-start"
      >
        {tagList.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 border border-temporal-border text-sm text-temporal-muted hover:text-temporal-accent hover:border-temporal-accent transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default SkillsFan;
