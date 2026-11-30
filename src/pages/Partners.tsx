import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Award, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '@/components/SEO';
import CTAButton from '@/components/CTAButton';
import { useLanguage } from '@/context/LanguageContext';

const Partners: React.FC = () => {
  const { t, language } = useLanguage();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Define slots including new partners
  const partnerSlots = [
    { type: "Svelux", image: "https://drive.google.com/thumbnail?id=1YWtgccMsUVmbhQwtq7R-9sPZs8fAcQ1j&sz=w1000", url: "https://svelux.pt/", scaleClass: "scale-75" },
    { type: "Signify", image: "https://drive.google.com/thumbnail?id=1nA3TaycESag22H2i6yHZWwiXZdQrocRu&sz=w1000", url: "https://www.signify.com/pt-pt", scaleClass: "scale-75" },
    { type: "Schréder", image: "https://drive.google.com/thumbnail?id=1biPaxNPG6UvOAi_mRwCSRWCHDVT7ROD6&sz=w1000", url: "https://pt.schreder.com/pt", scaleClass: "scale-125" },
    { type: "LTX", image: "https://drive.google.com/thumbnail?id=11UxCCFrwhbG3HLlCELz9N2bZAl1EGh7t&sz=w1000", url: "https://ltx.pt/", scaleClass: "scale-125" },
    { type: "PluraLuz", image: "https://drive.google.com/thumbnail?id=1S7vI_w9u3nisrikfI1S6MGMEKOPRwArf&sz=w1000", url: "", scaleClass: "scale-125" },
    { type: "Philips", image: "https://drive.google.com/thumbnail?id=1Dqpjjc_nzbyKAINwRPvIvxCUCZ4o4fAD&sz=w1000", url: "https://www.philips.pt/" },
    { type: "Schneider Electric", image: "https://drive.google.com/thumbnail?id=1dbgZWvOZCDqKhheNhfOiBHlOqwP0DxHe&sz=w1000", url: "https://www.se.com/pt/pt/", scaleClass: "scale-75" },
    { type: "OBO Bettermann", image: "https://drive.google.com/thumbnail?id=1XdM8m5-kAKe-RE74bY-fclHSKD4Yql7k&sz=w1000", url: "https://www.obo.pt/", scaleClass: "scale-125" },
    { type: "Cabelte", image: "https://drive.google.com/thumbnail?id=1-CeBT03xZhaDgN2QhjQK8BoDXPY-NBU9&sz=w1000", url: "https://www.cabelte.pt/", scaleClass: "scale-75" },
    { type: "Bosch", image: "https://drive.google.com/thumbnail?id=1MB83AcEQTQKM7_AtND5pn8xp4YHWi1H7&sz=w1000", url: "https://www.bosch.pt/", scaleClass: "scale-75" },
    { type: "Efapel", image: "https://drive.google.com/thumbnail?id=1K44hESgxmLh_hfqtGnI4bbOehA0MSW1m&sz=w1000", url: "https://www.efapel.pt/", scaleClass: "scale-125" },
    { type: "Wago", image: "https://drive.google.com/thumbnail?id=1K0RQav-UmOsOKr6PaBBm265rdUbIbyYm&sz=w1000", url: "https://www.wago.com/global/", scaleClass: "scale-75" },
    { type: "Siemens", image: "https://drive.google.com/thumbnail?id=1h_qFikyA8Grx19TsBGjpakyW5R0ygyAp&sz=w1000", url: "https://www.siemens.com/pt-pt/", scaleClass: "scale-75" },
    { type: "AL", image: "https://drive.google.com/thumbnail?id=1KWoodbR8w7L36rG1G7lC6ztq7LMkdONg&sz=w1000", url: "https://www.al.pt/pt-pt/", scaleClass: "scale-75" },
    { type: "Legrand", image: "https://drive.google.com/thumbnail?id=1LyLgXFcClPV_ZmR2RIoS_tgDCsmC4_P8&sz=w1000", url: "https://www.legrand.pt/", scaleClass: "scale-125" },
    { type: "Hager", image: "https://drive.google.com/thumbnail?id=1y1vF_oKBLqz5SB0ocWyZJhYg3tutmgJA&sz=w1000", url: "https://www.hager.pt/", scaleClass: "scale-75" },
    { type: "Profor", image: "https://drive.google.com/thumbnail?id=1BhUoqK2Fo09IMiF4Kkd5_JNoNmXF36TW&sz=w1000", url: "https://www.profor.pt/", scaleClass: "scale-[2.25]" },
    { type: "Transfopor", image: "https://drive.google.com/thumbnail?id=1vQR3zIybcQ9W9nxDdAFeSfNt72mO9oeu&sz=w1000", url: "https://transfopor.pt/", scaleClass: "scale-[2.25]" },
    { type: "Ormazabal", image: "https://drive.google.com/thumbnail?id=1L9IVWS1eLHFYdXRDkSAQ9FSYZvBZ7dwI&sz=w1000", url: "https://www.ormazabal.com/pt-pt/", scaleClass: "scale-75" },
    { type: "Greenlab", image: "https://drive.google.com/thumbnail?id=176LmOA50qoAz0lQMSnUVRa6bNA4buF3f&sz=w1000", url: "https://www.greenlab.pt/", scaleClass: "scale-150 mix-blend-multiply" },
    { type: "Sonepar", image: "https://drive.google.com/thumbnail?id=1qxKuRhXLlWgKShq2uZO72AJQSJLn2D-t&sz=w1000", url: "https://www.sonepar.pt/", scaleClass: "scale-75" },
    { type: "Würth", image: "https://drive.google.com/thumbnail?id=1Tz6jc7fKDdGmD3Jvk2Wv8Hp2jt6e1xBg&sz=w1000", url: "https://eshop.wurth.pt/pt/PT/EUR/", scaleClass: "scale-[2.25]" },
    { type: "Jobasi", image: "https://drive.google.com/thumbnail?id=119FF0aBhjvbInRS9O3W_yp8f9xEJVVVN&sz=w1000", url: "https://jobasi-sa.com/", scaleClass: "scale-150" },
    { type: "Sicame", image: "https://drive.google.com/thumbnail?id=1Sqx9Rpe_Qvv1n7qMUn-Hbj1vI2CX5DXK&sz=w1000", url: "https://sicame-group.com/en", scaleClass: "scale-150" },
    { type: "Sofamel", image: "https://drive.google.com/thumbnail?id=1sbxYv2nu_vFuA9-PHpUx_E4ZknxqBHzX&sz=w1000", url: "https://sofamel.com/pt/", scaleClass: "scale-150" },
    { type: "Ledvance", image: "https://drive.google.com/thumbnail?id=1lV9r7mXrBVgUWEmb18nI9_u67DLhxam0&sz=w1000", url: "https://www.ledvance.com/pt-pt", scaleClass: "scale-75" },
    { type: "Quitérios", image: "https://drive.google.com/thumbnail?id=1R9UHdoPUDlf9IE2tzgrzzEsAaHqfpOwB&sz=w1000", url: "https://quiterios.pt/pt/inicio", scaleClass: "scale-75" },
    { type: "Miguelez", image: "https://drive.google.com/thumbnail?id=17MpsrXWxMTnHRH0P9EU9detWsqEsQhSc&sz=w1000", url: "https://www.miguelez.com/pt", scaleClass: "scale-[2.25]" },
    { type: "Circutor", image: "https://drive.google.com/thumbnail?id=18cwmEaBjEXKvGWvQApxWFkJF1nr8DWsk&sz=w1000", url: "https://circutor.com/pt/", scaleClass: "scale-75" },
    { type: "Eaton", image: "https://drive.google.com/thumbnail?id=1T5J8NNzPwoZNYw9Av19o2buGsNTTZM__&sz=w1000", url: "https://www.eaton.com/pt/pt-pt.html", scaleClass: "scale-75" },
    { type: "JSL", image: "https://drive.google.com/thumbnail?id=1JMw3WQBSWaBGzsQXZGyYtxX3FB8cmYye&sz=w1000", url: "https://jsl-online.com/", scaleClass: "scale-150" },
  ];

  const updateScrollState = useCallback(() => {
    const el = carouselRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);

    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < maxScroll - 4);

    if (maxScroll > 0) {
      const ratio = Math.min(1, Math.max(0, scrollLeft / maxScroll));
      setActiveIndex(Math.round(ratio * (partnerSlots.length - 1)));
      const visibleRatio = ((scrollLeft + clientWidth) / scrollWidth) * 100;
      setScrollProgress(Math.min(100, Math.max(0, visibleRatio)));
    } else {
      setActiveIndex(0);
      setScrollProgress(100);
    }
  }, [partnerSlots.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;

    const firstCard = el.firstElementChild as HTMLElement | null;
    const gap = window.innerWidth >= 768 ? 24 : 16;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.8;

    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    el.scrollTo({
      left: clickRatio * maxScroll,
      behavior: 'smooth',
    });
  };

  const prevLabel =
    language === 'en' ? 'Previous partner' :
    language === 'es' ? 'Socio anterior' :
    language === 'fr' ? 'Partenaire précédent' :
    'Parceiro anterior';

  const nextLabel =
    language === 'en' ? 'Next partner' :
    language === 'es' ? 'Siguiente socio' :
    language === 'fr' ? 'Partenaire suivant' :
    'Próximo parceiro';

  if (!t || !t.partners) {
    return null;
  }

  return (
    <div className="pt-24 pb-0 bg-white overflow-x-hidden">
      <SEO 
        title={t.seo.partners.title} 
        description={t.seo.partners.description} 
        url="/parceiros"
      />

      {/* 1. Hero Section - Mais Sóbrio */}
      <div className="bg-corporate py-20 text-center text-white relative">
        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold uppercase font-heading mb-6 tracking-tight">{t.partners.heroTitle}</h1>
          <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg leading-relaxed border-l-2 border-brand-light pl-6 text-left md:text-center md:border-l-0 md:pl-0">
            {t.partners.heroDesc}
          </p>
        </div>
        {/* Background subtil */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent opacity-30"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-16 md:py-24">
        
        {/* 3. FORNECEDORES: 6 Cartões Brancos (Layout Grid em PC / Carrossel Horizontal em Mobile & Tablet) */}
        <section className="mb-24">
          <div className="mb-12 border-b border-gray-200 pb-4 flex flex-col md:flex-row justify-between items-end">
             <div>
                <h2 className="text-2xl font-bold text-corporate font-heading uppercase tracking-wide">
                  {t.partners.suppliersTitle}
                </h2>
                <p className="text-gray-500 text-sm mt-2 max-w-xl">
                  {t.partners.suppliersDesc}
                </p>
             </div>
             <div className="hidden md:flex gap-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-1"><Award size={14} className="text-accent" /> Materiais Homologados</span>
                <span className="flex items-center gap-1"><Check size={14} className="text-accent" /> ISO 9001</span>
             </div>
          </div>

          {/* MOBILE & TABLET (< lg): Carrossel Horizontal Navegável */}
          <div className="lg:hidden relative">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              disabled={!canScrollLeft}
              aria-label={prevLabel}
              className={`absolute -left-3 md:-left-5 top-[calc(50%-18px)] -translate-y-1/2 z-20 p-2.5 bg-white/95 border border-gray-200 rounded-full shadow-lg text-corporate transition-all duration-200 flex items-center justify-center ${
                canScrollLeft
                  ? 'hover:bg-brand-light hover:text-white hover:border-brand-light opacity-100 cursor-pointer'
                  : 'opacity-35 cursor-not-allowed'
              }`}
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              disabled={!canScrollRight}
              aria-label={nextLabel}
              className={`absolute -right-3 md:-right-5 top-[calc(50%-18px)] -translate-y-1/2 z-20 p-2.5 bg-white/95 border border-gray-200 rounded-full shadow-lg text-corporate transition-all duration-200 flex items-center justify-center ${
                canScrollRight
                  ? 'hover:bg-brand-light hover:text-white hover:border-brand-light opacity-100 cursor-pointer'
                  : 'opacity-35 cursor-not-allowed'
              }`}
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={carouselRef}
              onScroll={updateScrollState}
              className="flex items-stretch overflow-x-auto snap-x snap-mandatory gap-4 md:gap-6 pb-4 scroll-smooth [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {partnerSlots.map((slot, index) => {
                const CardContent = (
                  <>
                    {/* Main Area: Logo */}
                    <div className="flex-grow flex items-center justify-center p-4 md:p-6 relative min-h-[120px] md:min-h-0">
                      {slot.image ? (
                        <img
                          src={slot.image}
                          alt={slot.type}
                          className={`w-full h-full max-h-[60px] md:max-h-[100px] object-contain transition-all duration-300 ${slot.scaleClass || ''}`}
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
                          <ShieldCheck size={24} />
                        </div>
                      )}
                    </div>

                    {/* Bottom Label Area */}
                    <div className="bg-detail py-3 px-2 text-center border-t border-gray-100 group-hover:bg-brand-light transition-colors duration-300">
                      <span className="text-[10px] md:text-xs font-bold text-gray-500 group-hover:text-white uppercase tracking-widest transition-colors block truncate">
                        {slot.type}
                      </span>
                    </div>
                  </>
                );

                return (
                  <div
                    key={index}
                    className="flex-none w-[76%] sm:w-[46%] md:w-[38%] snap-start h-48 md:h-56"
                  >
                    {slot.url ? (
                      <a
                        href={slot.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group bg-white border border-gray-200 rounded-sm hover:shadow-xl hover:border-brand-light/30 transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer"
                      >
                        {CardContent}
                      </a>
                    ) : (
                      <div className="group bg-white border border-gray-200 rounded-sm hover:shadow-xl hover:border-brand-light/30 transition-all duration-300 flex flex-col h-full overflow-hidden">
                        {CardContent}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress Bar & Counter */}
            <div className="mt-4 flex items-center gap-4">
              <div
                onClick={handleProgressBarClick}
                className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden cursor-pointer"
                role="presentation"
              >
                <div
                  className="h-full bg-brand-light rounded-full transition-all duration-200"
                  style={{ width: `${scrollProgress}%` }}
                />
              </div>
              <span className="text-xs font-bold text-gray-400 tabular-nums tracking-wider">
                {activeIndex + 1} / {partnerSlots.length}
              </span>
            </div>
          </div>

          {/* DESKTOP (PC >= 1024px): Layout Grid Original sem alterações */}
          <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8">
             {partnerSlots.map((slot, index) => {
               const CardContent = (
                 <>
                   {/* Main Area: Logo */}
                   <div className="flex-grow flex items-center justify-center p-6 relative min-h-0">
                      {slot.image ? (
                          <img 
                              src={slot.image} 
                              alt={slot.type} 
                              className={`w-full h-full max-h-[100px] object-contain transition-all duration-300 ${slot.scaleClass || ''}`} 
                              referrerPolicy="no-referrer"
                          />
                      ) : (
                          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
                              <ShieldCheck size={24} />
                          </div>
                      )}
                   </div>

                   {/* Bottom Label Area */}
                   <div className="bg-detail py-3 px-2 text-center border-t border-gray-100 group-hover:bg-brand-light transition-colors duration-300">
                      <span className="text-xs font-bold text-gray-500 group-hover:text-white uppercase tracking-widest transition-colors block truncate">
                         {slot.type}
                      </span>
                   </div>
                 </>
               );

               return (
                 <motion.div
                   key={index}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.3 }}
                   viewport={{ once: true }}
                   className="h-56"
                 >
                   {slot.url ? (
                     <a 
                       href={slot.url} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="group bg-white border border-gray-200 rounded-sm hover:shadow-xl hover:border-brand-light/30 transition-all duration-300 flex flex-col h-full overflow-hidden cursor-pointer"
                     >
                       {CardContent}
                     </a>
                   ) : (
                     <div className="group bg-white border border-gray-200 rounded-sm hover:shadow-xl hover:border-brand-light/30 transition-all duration-300 flex flex-col h-full overflow-hidden">
                       {CardContent}
                     </div>
                   )}
                 </motion.div>
               );
             })}
          </div>
        </section>

        {/* 2.5 A QUEM NOS ASSOCIAMOS */}
        <section className="mb-24 py-16 bg-corporate rounded-sm text-white px-8 md:px-16 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
           
           <div className="text-center mb-12 relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold uppercase font-heading tracking-wider mb-4 border-b-2 border-brand-light pb-4 inline-block">
                 {t.partners.exclusiveTitle}
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto mt-4">
                 {t.partners.exclusiveDesc}
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 max-w-6xl mx-auto relative z-10">
              {t.partners.exclusivePartners?.map((partner: any, idx: number) => (
                 <motion.a 
                   key={idx}
                   href={partner.link} 
                   target="_blank" 
                   rel="noopener noreferrer"
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: idx * 0.2 }}
                   className="flex flex-col items-center group bg-white/5 p-8 rounded-sm border border-white/10 hover:border-brand-light/50 transition-all duration-300"
                 >
                    <div className="bg-white p-6 rounded-sm mb-8 w-full h-40 flex items-center justify-center transition-transform group-hover:scale-105 shadow-xl">
                       <img 
                          src={partner.logo} 
                          alt={partner.name} 
                          className="max-h-24 w-auto object-contain" 
                          referrerPolicy="no-referrer"
                       />
                    </div>
                    <h3 className="text-xl font-bold mb-3 uppercase tracking-widest text-white group-hover:text-brand-light transition-colors">{partner.name}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed text-center">{partner.desc}</p>
                    <div className="mt-6 text-brand-light text-xs font-bold uppercase tracking-widest border-b border-brand-light/30 pb-1 group-hover:border-brand-light">Visitar Website</div>
                 </motion.a>
              ))}
           </div>
        </section>

      </div>
      
      {/* 5. Minimal CTA */}
      <div className="w-full py-12 md:py-16 bg-[linear-gradient(105deg,#3B455B_60%,#252B3B_60.1%)] text-center relative z-10 border-t-4 border-brand-light overflow-hidden">
         {/* Abstract Decoration */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none"></div>

         <div className="container mx-auto px-6 md:px-12 relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 font-heading uppercase tracking-wide">
              {t.partners.ctaTitle}
            </h2>
            <div className="flex justify-center">
               <CTAButton 
                  to="/contacto?subject=parceria" 
                  text={t.partners.ctaButton}
                  variant="white"
               />
            </div>
         </div>
      </div>

    </div>
  );
};

export default Partners;