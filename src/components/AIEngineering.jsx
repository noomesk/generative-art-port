import React from 'react';
import { useTranslation } from '../i18n/LanguageContext';
import { motion } from 'framer-motion';
import { Cpu, Database, Workflow, PlugZap } from 'lucide-react';
import { useTilt } from '../utils/useTilt';

const icons = [
  <Workflow size={18} />,
  <Database size={18} />,
  <PlugZap size={18} />,
  <Cpu size={18} />
];

// Tarjetas de IA: cada una usa su textura en hover (orden: agentes, RAG, MCP, IA aplicada)
const TEXTURE_CLASSES = ['ai-texture-3', 'ai-texture-4', 'ai-texture-5', 'ai-texture-6'];

// Tarjeta de interfaz con tilt 3D que sigue el cursor (efecto ENDModa)
const InterfaceCard = ({ icon, title, desc, texture }) => {
  const { ref, onMouseMove, onMouseLeave } = useTilt(8);
  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`tilt-card ${texture || ''} relative bg-temporal-bg p-8 group flex flex-col h-full`}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="text-temporal-accent">{icon}</div>
        <h4 className="text-temporal-text font-medium group-hover:text-temporal-accent transition-colors">
          {title}
        </h4>
      </div>
      <p className="text-temporal-muted text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
};


const AIEngineering = () => {
  const { t } = useTranslation();
  
  const itemsTranslation = t('ai.items');
  const items = Array.isArray(itemsTranslation) ? itemsTranslation : [];

  return (
    <section id="ai-engineering" className="py-32 border-b border-temporal-border bg-temporal-bg relative overflow-hidden">
      <div className="container mx-auto px-6 sm:border-l border-temporal-border relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
          <div className="max-w-xl lg:max-w-2xl">
            <h2 className="text-sm font-mono text-temporal-accent uppercase tracking-widest mb-4">
              {t('ai.title')}
            </h2>
            <h3 className="text-4xl md:text-5xl font-prata tracking-tight mb-6 uppercase" style={{ color: 'rgba(215, 212, 205, 0.76)' }}>
              {t('ai.heading')}
            </h3>
            <p className="text-lg md:text-xl text-temporal-muted max-w-xl leading-relaxed">
              {t('ai.desc')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-temporal-border border border-temporal-border overflow-hidden">
          {items.map((item, index) => (
            <motion.div
              key={item.title || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="h-full"
            >
              <InterfaceCard icon={icons[index % icons.length]} title={item.title} desc={item.desc} texture={TEXTURE_CLASSES[index % TEXTURE_CLASSES.length]} />
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <p className="font-mono text-xs text-temporal-muted uppercase tracking-widest">
            {t('ai.learning')}{' '}
            <span className="text-temporal-accent">
              {t('ai.learningStack')}
            </span>
          </p>
        </div>
      </div>

      {/* Imagen decorativa (pez) estilo collage analógico con cintas e inclinación a la izquierda */}
      <div className="absolute top-6 md:top-10 right-4 lg:right-10 w-[24vw] max-w-[280px] lg:max-w-[320px] hidden md:flex items-center justify-end pointer-events-none z-[1]">
        <div className="relative transform -rotate-[6.8deg] transition-transform duration-500 ease-out select-none">
          {/* Cinta adhesiva superior izquierda */}
          <div
            aria-hidden="true"
            className="absolute -top-3 -left-4 w-12 h-5 bg-[#e9e6df]/25 backdrop-blur-[1px] border border-[#e9e6df]/20 transform -rotate-[24deg] z-20 shadow-[0_2px_4px_rgba(0,0,0,0.4)] pointer-events-none"
          />

          {/* Cinta adhesiva inferior derecha */}
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-4 w-12 h-5 bg-[#e9e6df]/25 backdrop-blur-[1px] border border-[#e9e6df]/20 transform rotate-[16deg] z-20 shadow-[0_2px_4px_rgba(0,0,0,0.4)] pointer-events-none"
          />

          {/* Marco de la fotografía */}
          <div className="p-1.5 bg-[#0e0e11] border border-temporal-border/70 shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
            <picture>
              <source srcSet="/ref/pez.webp" type="image/webp" />
              <img
                src="/ref/pez.jpg"
                alt="pez generativo"
                loading="lazy"
                decoding="async"
                className="w-full h-auto opacity-85 select-none block"
              />
            </picture>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none opacity-5 z-0 flex justify-end">
        <div className="w-[60vw] h-[60vw] bg-gradient-to-tr from-temporal-accent/10 to-transparent blur-[140px] transform translate-x-1/4 -translate-y-1/3 rounded-full" />
      </div>
    </section>
  );
};

export default AIEngineering;
