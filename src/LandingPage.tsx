import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  MessageCircle, 
  Award, 
  MapPin, 
  Instagram, 
  Facebook, 
  ArrowRight, 
  Menu, 
  X,
  Sparkles,
  Heart, 
  ShieldCheck,
  Quote,
  Clock,
  ChevronRight,
  ArrowDown,
  Globe,
  Play
} from 'lucide-react';
import { translations } from './translations';

// --- Helpers ---

const trackWhatsAppClick = () => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'Contact', {
      content_name: 'WhatsApp Click',
      content_category: 'Lead Generation'
    });
  }
};

// --- Components ---

const Navbar = ({ lang, setLang, t }: { lang: string, setLang: (l: string) => void, t: any }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLang = () => {
    setLang(lang === 'fr' ? 'ar' : 'fr');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'glass py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sage to-accent text-sage-dark flex items-center justify-center font-serif text-lg group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-sage/20">
            IN
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold tracking-tighter text-ink leading-none">{t.title}</span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-ink/40 font-bold">{t.subtitle}</span>
          </div>
        </a>
        
        <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
          {[
            { name: t.nav.approach, id: 'approche' },
            { name: t.nav.services, id: 'services' },
            { name: t.nav.reviews, id: 'avis' }
          ].map((item) => (
            <a 
              key={item.id}
              href={`#${item.id}`} 
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60 hover:text-sage-dark transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-sage-dark transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          
          <button 
            onClick={toggleLang}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60 hover:text-sage-dark transition-colors"
          >
            <Globe size={14} />
            {lang === 'fr' ? 'AR' : 'FR'}
          </button>

          <a 
            href="https://wa.me/212600000000" 
            onClick={trackWhatsAppClick}
            className="bg-sage-dark text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-ink transition-all duration-500 shadow-xl shadow-sage/20"
          >
            {t.nav.book}
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
           <button 
            onClick={toggleLang}
            className="p-2 text-ink/60"
          >
            <Globe size={20} />
          </button>
          <button className="p-2 text-ink" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-offwhite border-b border-beige shadow-2xl overflow-hidden md:hidden"
          >
            <div className="p-10 flex flex-col space-y-8">
              {[
                { name: t.nav.approach, id: 'approche' },
                { name: t.nav.services, id: 'services' },
                { name: t.nav.reviews, id: 'avis' }
              ].map((item) => (
                <a 
                  key={item.id}
                  href={`#${item.id}`} 
                  onClick={() => setIsMenuOpen(false)} 
                  className="text-2xl font-serif text-ink border-b border-beige pb-4"
                >
                  {item.name}
                </a>
              ))}
              <a 
                href="https://wa.me/212600000000" 
                onClick={() => {
                  setIsMenuOpen(false);
                  trackWhatsAppClick();
                }}
                className="bg-sage-dark text-white py-5 rounded-full text-center font-bold uppercase tracking-[0.2em] text-xs"
              >
                {t.nav.whatsapp}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ t }: { t: any }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const splitTitle = t.hero.title.split(t.hero.highlight);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-offwhite">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          style={{ y: y1, opacity }}
          className="absolute inset-0"
        >
          <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-sage/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[5%] w-[50vw] h-[50vw] bg-accent/10 rounded-full blur-[150px]" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-center gap-4 mb-12">
            <div className="w-12 h-px bg-sage-dark/30" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-sage-dark/60">
              {t.hero.tagline}
            </span>
            <div className="w-12 h-px bg-sage-dark/30" />
          </div>

          <h1 className="text-5xl md:text-[12vw] lg:text-[10vw] leading-[0.82] tracking-tighter mb-16 font-serif">
            {splitTitle[0]}
            <span className="italic text-sage-dark">{t.hero.highlight}</span>
            {splitTitle[1]}
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/212600000000"
              onClick={trackWhatsAppClick}
              className="w-full sm:w-auto px-12 py-6 bg-gradient-to-r from-sage-dark to-ink text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:shadow-sage/40 transition-all duration-500 shadow-2xl shadow-sage/30"
            >
              {t.hero.bookBtn}
            </motion.a>
            <a 
              href="#approche"
              className="w-full sm:w-auto px-12 py-6 border border-sage/30 bg-white/50 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-500"
            >
              {t.hero.discoverBtn}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Vertical Rail Text */}
      <div className="absolute ltr:left-10 rtl:right-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="vertical-text text-[10px] font-bold uppercase tracking-[0.5em] text-ink/20 rotate-180">
          {t.hero.railText}
        </span>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-ink/30 font-bold">{t.hero.scroll}</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-16 bg-gradient-to-b from-sage-dark/40 to-transparent" 
        />
      </motion.div>
    </section>
  );
};

const PainPoints = ({ t }: { t: any }) => {
  const splitTitle = t.painPoints.title.split(t.painPoints.highlight);

  return (
    <section className="py-32 bg-offwhite border-y border-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl md:text-8xl leading-[0.88] mb-10 font-serif tracking-tighter">
              {splitTitle[0]}
              <span className="italic text-sage-dark">{t.painPoints.highlight}</span>
              {splitTitle[1]}
            </h2>
            <p className="text-xl text-ink/50 max-w-md leading-relaxed">
              {t.painPoints.desc}
            </p>
          </motion.div>
          
          <div className="space-y-12">
            {t.painPoints.points.map((point: any, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                className="flex items-start gap-8 group"
              >
                <span className="font-serif text-4xl text-sage/30 group-hover:text-sage-dark transition-colors duration-500">
                  {point.id}
                </span>
                <p className="text-2xl md:text-3xl text-ink/80 pt-1 font-serif italic leading-tight group-hover:text-ink transition-colors duration-500">
                  {point.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = ({ t }: { t: any }) => {
  const splitTitle = t.about.title.split(t.about.highlight);

  return (
    <section id="approche" className="py-32 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="aspect-[3/4] rounded-[4rem] overflow-hidden border-[1px] border-beige p-4 bg-white shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                alt="Ilham Nejjari" 
                className="w-full h-full object-cover rounded-[3rem]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-10 ltr:-right-10 rtl:-left-10 glass p-10 rounded-[2.5rem] shadow-2xl max-w-[280px]"
            >
              <Quote size={32} className="text-sage-dark mb-6" />
              <p className="text-lg font-serif italic text-ink/80 leading-relaxed">
                {t.about.quote}
              </p>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-px bg-sage-dark" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-sage-dark">{t.about.tagline}</span>
            </div>
            <h2 className="text-5xl md:text-7xl mb-12 font-serif leading-[0.9] tracking-tighter">
              {splitTitle[0]}
              <span className="italic text-sage-dark">{t.about.highlight}</span>
              {splitTitle[1]}
            </h2>
            <div className="space-y-10 text-lg text-ink/60 leading-relaxed">
              <p>
                {t.about.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center text-sage-dark">
                    <Sparkles size={20} />
                  </div>
                  <h4 className="font-serif text-2xl text-ink">{t.about.energy.title}</h4>
                  <p className="text-sm">{t.about.energy.desc}</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Heart size={20} />
                  </div>
                  <h4 className="font-serif text-2xl text-ink">{t.about.emotion.title}</h4>
                  <p className="text-sm">{t.about.emotion.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = ({ t }: { t: any }) => {
  const splitTitle = t.services.title.split(t.services.highlight);

  return (
    <section id="services" className="py-32 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
          <div>
            <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85]">
              {splitTitle[0]}
              <span className="italic text-sage-dark">{t.services.highlight}</span>
              {splitTitle[1]}
            </h2>
          </div>
          <a href="https://wa.me/212600000000" className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage-dark border-b border-sage-dark pb-2 hover:opacity-60 transition-opacity">
            {t.services.rates}
          </a>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {t.services.items.map((service: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 relative bg-beige">
                <img 
                  src={[
                    "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80&w=800",
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
                    "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
                  ][idx]} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a 
                    href="https://wa.me/212600000000" 
                    onClick={trackWhatsAppClick}
                    className="w-full bg-white text-ink py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                  >
                    {t.services.book} <ArrowRight size={14} className="rtl:rotate-180" />
                  </a>
                </div>
              </div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-3xl font-serif text-ink">{service.title}</h3>
                <span className="text-sm font-mono text-sage-dark">{service.price}</span>
              </div>
              <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.2em] text-ink/40 mb-4">
                <Clock size={12} /> {service.duration}
              </div>
              <p className="text-ink/50 leading-relaxed text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = ({ t }: { t: any }) => {
  const splitTitle = t.process.title.split(t.process.highlight);

  return (
    <section className="py-32 bg-beige/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85] mb-8">
            {splitTitle[0]}
            <span className="italic">{t.process.highlight}</span>
            {splitTitle[1]}
          </h2>
          <p className="text-ink/40 max-w-xl mx-auto text-lg">{t.process.desc}</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-20">
          {t.process.steps.map((step: any, idx: number) => (
            <div key={idx} className="relative group">
              <div className="text-[12rem] font-serif text-sage/5 absolute -top-24 ltr:-left-8 rtl:-right-8 select-none group-hover:text-sage/10 transition-colors duration-700">
                0{idx + 1}
              </div>
              <div className="relative z-10 pt-12">
                <h3 className="text-3xl font-serif mb-6 text-ink">{step.title}</h3>
                <p className="text-ink/60 leading-relaxed">{step.desc}</p>
              </div>
              {idx < 2 && (
                <div className="hidden md:block absolute top-1/2 ltr:-right-10 rtl:-left-10 w-20 h-px bg-sage/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = ({ t }: { t: any }) => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const splitTitle = t.testimonials.title.split(t.testimonials.highlight);

  return (
    <section id="avis" className="py-32 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85]">
            {splitTitle[0]}
            <span className="italic text-sage-dark">{t.testimonials.highlight}</span>
            {splitTitle[1]}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 mb-32">
          {t.testimonials.reviews.map((review: any, idx: number) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-16 rounded-[4rem] bg-white border border-beige relative group hover:shadow-2xl transition-all duration-700"
            >
              <Quote size={48} className="text-sage/20 mb-10 group-hover:text-sage-dark/40 transition-colors duration-500" />
              <p className="text-2xl md:text-3xl font-serif mb-12 leading-relaxed italic text-ink/80">
                "{review.text}"
              </p>
              <div className="flex items-center gap-6">
                <div className="w-12 h-px bg-sage-dark/30" />
                <p className="font-bold text-[10px] uppercase tracking-[0.4em] text-sage-dark">
                  {review.name}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonials Section */}
        <div className="mt-32">
          <div className="flex items-center gap-6 mb-16">
            <h3 className="text-3xl md:text-5xl font-serif tracking-tighter">{t.testimonials.videoTitle}</h3>
            <div className="flex-1 h-px bg-beige" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-12">
            {t.testimonials.videos.map((video: any, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative aspect-video rounded-[3rem] overflow-hidden cursor-pointer shadow-xl"
                onClick={() => setActiveVideo(video.videoUrl)}
              >
                <img 
                  src={video.thumbnail} 
                  alt={video.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-ink/30 group-hover:bg-ink/10 transition-colors duration-500" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-500">
                    <Play size={32} fill="currentColor" />
                  </div>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <p className="text-xl font-serif mb-1">{video.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">{video.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-ink/95 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-[2rem] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setActiveVideo(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X size={24} />
              </button>
              <iframe
                src={`${activeVideo}?autoplay=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Credibility = ({ t }: { t: any }) => {
  const icons = [<Award size={32} />, <Sparkles size={32} />, <Heart size={32} />, <ShieldCheck size={32} />];

  return (
    <section className="py-24 bg-offwhite">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {t.credibility.map((title: string, idx: number) => (
            <div key={idx} className="p-10 rounded-[2.5rem] bg-white border border-beige flex flex-col items-center text-center group hover:bg-sage/5 transition-all duration-700">
              <div className="text-sage-dark mb-6 group-hover:scale-110 transition-transform duration-500">
                {icons[idx]}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-ink/40 leading-tight">
                {title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ t }: { t: any }) => {
  const splitTitle = t.cta.title.split(t.cta.highlight);

  return (
    <section className="py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto bg-sage-dark rounded-[4rem] p-16 md:p-32 text-center text-white relative overflow-hidden shadow-2xl">
        {/* Atmospheric Background */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[60%] aspect-square rounded-full border border-white/20" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[40%] aspect-square rounded-full border border-white/20" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative z-10"
        >
          <h2 className="text-5xl md:text-8xl font-serif mb-12 leading-[0.85] tracking-tighter">
            {splitTitle[0]}
            <span className="italic">{t.cta.highlight}</span>
            {splitTitle[1]}
          </h2>
          <p className="text-xl text-white/70 mb-16 max-w-2xl mx-auto leading-relaxed">
            {t.cta.desc}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/212600000000" 
              onClick={trackWhatsAppClick}
              className="bg-white text-sage-dark px-14 py-7 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-beige transition-all flex items-center justify-center gap-4 shadow-2xl"
            >
              <MessageCircle size={20} />
              {t.cta.btn}
            </motion.a>
          </div>
          <div className="mt-20 flex flex-wrap justify-center gap-12 text-[9px] font-bold uppercase tracking-[0.4em] text-white/40">
            <div className="flex items-center gap-3"><MapPin size={14} /> {t.cta.location}</div>
            <div className="flex items-center gap-3"><Clock size={14} /> {t.cta.hours}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = ({ t }: { t: any }) => {
  return (
    <footer className="bg-offwhite pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-20 mb-32">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-full bg-sage-dark text-white flex items-center justify-center font-serif text-lg">
                IN
              </div>
              <h3 className="text-2xl font-serif font-bold tracking-tighter text-ink">{t.title}</h3>
            </div>
            <p className="text-ink/40 max-w-sm mb-12 leading-relaxed text-sm">
              {t.footer.desc}
            </p>
            <div className="flex gap-8">
              {['Instagram', 'Facebook'].map((social) => (
                <a key={social} href="#" className="text-ink/30 hover:text-sage-dark transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20 mb-10">{t.footer.navTitle}</h4>
            <ul className="space-y-6 text-xs font-medium text-ink/60">
              {[
                { name: t.nav.home, id: '#' },
                { name: t.nav.approach, id: '#approche' },
                { name: t.nav.services, id: '#services' },
                { name: t.nav.reviews, id: '#avis' }
              ].map((item) => (
                <li key={item.name}><a href={item.id} className="hover:text-sage-dark transition-colors">{item.name}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20 mb-10">{t.footer.contactTitle}</h4>
            <ul className="space-y-8 text-xs text-ink/60">
              <li className="flex gap-4">
                <MapPin size={16} className="text-sage-dark shrink-0" />
                <span>{t.footer.address}</span>
              </li>
              <li className="flex gap-4">
                <MessageCircle size={16} className="text-sage-dark shrink-0" />
                <span>+212 6 00 00 00 00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-beige flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20">
          <p>{t.footer.copyright}</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-sage-dark transition-colors">{t.footer.legal}</a>
            <a href="#" className="hover:text-sage-dark transition-colors">{t.footer.privacy}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyWhatsApp = ({ t }: { t: any }) => {
  return (
    <motion.a 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, type: 'spring' }}
      href="https://wa.me/212600000000" 
      onClick={trackWhatsAppClick}
      className="fixed bottom-10 ltr:right-10 rtl:left-10 z-50 bg-gradient-to-r from-sage to-accent text-sage-dark p-5 rounded-full shadow-2xl hover:scale-110 transition-all duration-500 flex items-center gap-4 group"
    >
      <MessageCircle size={24} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-700 font-bold text-[10px] uppercase tracking-[0.2em] whitespace-nowrap">
        {t.help}
      </span>
    </motion.a>
  );
};

// --- Main App ---

export default function LandingPage() {
  const [lang, setLang] = useState('fr');
  const t = translations[lang as keyof typeof translations];

  return (
    <div 
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`selection:bg-sage/20 selection:text-sage-dark bg-offwhite ${lang === 'ar' ? 'font-arabic' : ''}`}
    >
      <Navbar lang={lang} setLang={setLang} t={t} />
      <main>
        <Hero t={t} />
        <PainPoints t={t} />
        <About t={t} />
        <Services t={t} />
        <Process t={t} />
        <Testimonials t={t} />
        <Credibility t={t} />
        <FinalCTA t={t} />
      </main>
      <Footer t={t} />
      <StickyWhatsApp t={t} />
    </div>
  );
}
