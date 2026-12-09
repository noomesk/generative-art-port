import React from 'react';
import { motion } from 'framer-motion';
import HollowMetaballs from './HollowMetaballs';
import SkillsChart from './skills/SkillsChart';
import { useTranslation } from '../i18n/LanguageContext';

// Resalta solo la palabra clave ("lógica" / "logic") con el tono vino tinto
const HIGHLIGHT_RE = /(lógica|logica|logic)/i;

const renderHeading = (text) => {
  if (typeof text !== 'string') return text;
  const parts = text.split(HIGHLIGHT_RE);
  return parts.map((part, i) =>
    HIGHLIGHT_RE.test(part) && part.length ? (
      <span key={i} className="about-highlight">{part}</span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
};

const About = () => {
  const { t } = useTranslation();

  return (
    <section id="about" className="py-32 border-b border-temporal-border bg-temporal-bg relative overflow-hidden">
      <div className="container mx-auto px-6 sm:border-x border-temporal-border h-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4 relative min-h-[300px] flex">
            <div className="w-full flex-grow relative">
              <HollowMetaballs />
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-8 font-sans flex flex-col justify-center"
          >
            <h2 className="text-sm font-mono text-temporal-accent uppercase tracking-widest mb-6">
              {t('about.title')}
            </h2>
            <h3 className="text-3xl md:text-4xl font-prata mb-8 leading-tight tracking-tight uppercase" style={{ color: 'rgba(215, 212, 205, 0.76)' }}>
              {renderHeading(t('about.heading'))}
            </h3>
            
            <div className="space-y-6 text-temporal-muted text-lg leading-relaxed max-w-3xl">
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
              {t('about.focus') && <p>{t('about.focus')}</p>}
            </div>
            
            <div className="mt-16 pt-12 border-t border-temporal-border">
              <SkillsChart />
            </div>
          </motion.div>
          
        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div className="absolute top-0 bottom-0 left-[33%] w-px bg-temporal-border hidden md:block"></div>
    </section>
  );
};

export default About;
