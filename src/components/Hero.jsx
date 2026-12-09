import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PerlinWarpGL from './PerlinWarpGL';
import MusicPlayer from './MusicPlayer';
import { useTranslation } from '../i18n/LanguageContext';

const Hero = () => {
  const { t } = useTranslation();
  const [expandedCreative, setExpandedCreative] = useState(false);

  return (
    <section id="hero" className="relative flex flex-col justify-center min-h-[85vh] overflow-hidden border-b border-temporal-border pt-16">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 sm:border-x border-temporal-border flex-grow flex flex-col md:flex-row items-center relative z-10 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 z-20"
        >
          <div className="relative mb-8">
            <div className="font-mono text-temporal-accent tracking-wide text-sm md:text-base uppercase relative z-20">
              {t('hero.tag').split(/(\s+)/).map((part, i) =>
                /\s+/.test(part) ? (
                  <React.Fragment key={i}>{part}</React.Fragment>
                ) : (
                  <span key={i} className="hero-word">{part}</span>
                )
              )}
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-[5.25rem] font-prata mb-8 leading-[1.05] tracking-tight uppercase">
            <span className="block text-temporal-text">{t('hero.line1')}</span>
            <span className="block text-temporal-muted">{t('hero.line2')}</span>
          </h1>
          <p className="text-base md:text-lg text-temporal-muted max-w-xl leading-relaxed mb-12">
            {t('hero.desc')}
          </p>

          {/* Expandable creative process section */}
          <div className="mb-12 pt-8 border-t border-temporal-border">
            <button
              onClick={() => setExpandedCreative(!expandedCreative)}
              className="group cursor-pointer inline-flex items-baseline gap-1 mb-4 hover:text-temporal-text transition-colors"
            >
              <span className="text-sm font-mono text-temporal-muted uppercase tracking-widest group-hover:text-temporal-text transition-colors">
                {expandedCreative ? '[−]' : '[+]'} {t('about.creativeLens')}?
              </span>
            </button>

            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: expandedCreative ? 1 : 0,
                height: expandedCreative ? 'auto' : 0,
                marginTop: expandedCreative ? 12 : 0
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="text-base text-temporal-muted leading-relaxed max-w-2xl text-left pointer-events-none">
                {t('about.p3')}<br />
                <span className="opacity-70 text-sm font-mono uppercase tracking-widest">{t('about.p3Meta')}</span>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#projects" className="px-8 py-4 bg-temporal-text text-temporal-bg font-mono font-bold text-sm hover:opacity-85 transition-opacity text-center inline-block">
              {t('hero.ctaProjects')}
            </a>
            <a href="#contact" className="px-8 py-4 border border-temporal-border text-temporal-text font-mono text-sm hover:border-temporal-muted transition-colors text-center inline-block">
              {t('hero.ctaContact')}
            </a>
          </div>
        </motion.div>

        {/* Generative Art Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-1/2 flex flex-col justify-center items-center z-10 md:pl-6 md:pr-6 lg:pr-12 relative"
        >
          <PerlinWarpGL imgSrc="/ref/semilla.webp" />

          <div className="mt-8 md:mt-12 text-xs md:text-sm uppercase tracking-[0.2em] text-temporal-muted font-mono text-center max-w-[300px] md:max-w-md pointer-events-none">
            {t('hero.caption')}<br />
            <span className="opacity-70">{t('hero.captionMeta')}</span>
          </div>

          <div className="w-full max-w-md mt-8">
            <MusicPlayer />
          </div>
        </motion.div>
      </div>

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
    </section>
  );
};

export default Hero;
