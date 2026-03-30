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
  ArrowDown
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'glass py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-sage-dark text-white flex items-center justify-center font-serif text-lg group-hover:scale-110 transition-transform duration-500">
            IN
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-serif font-bold tracking-tighter text-ink leading-none">Ilham Nejjari</span>
            <span className="text-[8px] uppercase tracking-[0.4em] text-ink/40 font-bold">Thérapeute Énergétique</span>
          </div>
        </a>
        
        <div className="hidden md:flex items-center space-x-12">
          {['Approche', 'Services', 'Avis'].map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink/60 hover:text-sage-dark transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-sage-dark transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          <a 
            href="https://wa.me/212600000000" 
            className="bg-sage-dark text-white px-8 py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-ink transition-all duration-500 shadow-xl shadow-sage/20"
          >
            Prendre RDV
          </a>
        </div>

        <button className="md:hidden p-2 text-ink" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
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
              {['Approche', 'Services', 'Avis'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)} 
                  className="text-2xl font-serif text-ink border-b border-beige pb-4"
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://wa.me/212600000000" 
                className="bg-sage-dark text-white py-5 rounded-full text-center font-bold uppercase tracking-[0.2em] text-xs"
              >
                WhatsApp Direct
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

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
              Sanctuaire de Guérison Énergétique
            </span>
            <div className="w-12 h-px bg-sage-dark/30" />
          </div>

          <h1 className="text-6xl md:text-[12vw] lg:text-[10vw] leading-[0.82] tracking-tighter mb-16 font-serif">
            Libérez votre <br />
            <span className="italic text-sage-dark">lumière</span> intérieure.
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/212600000000"
              className="w-full sm:w-auto px-12 py-6 bg-sage-dark text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-ink transition-all duration-500 shadow-2xl shadow-sage/30"
            >
              Réserver une séance
            </motion.a>
            <a 
              href="#approche"
              className="w-full sm:w-auto px-12 py-6 border border-ink/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-white transition-all duration-500"
            >
              Découvrir l'approche
            </a>
          </div>
        </motion.div>
      </div>

      {/* Vertical Rail Text */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="vertical-text text-[10px] font-bold uppercase tracking-[0.5em] text-ink/20 rotate-180">
          BIENVEILLANCE • ÉCOUTE • TRANSFORMATION
        </span>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-ink/30 font-bold">Découvrir</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-16 bg-gradient-to-b from-sage-dark/40 to-transparent" 
        />
      </motion.div>
    </section>
  );
};

const PainPoints = () => {
  const points = [
    { id: "01", text: "Le stress quotidien qui étouffe votre vitalité." },
    { id: "02", text: "Des blocages émotionnels qui freinent votre envol." },
    { id: "03", text: "Une fatigue profonde que le repos ne guérit plus." },
    { id: "04", text: "Le besoin vital de retrouver votre équilibre sacré." }
  ];

  return (
    <section className="py-32 bg-white border-y border-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl md:text-8xl leading-[0.88] mb-10 font-serif tracking-tighter">
              Écoutez ce que <br />
              votre <span className="italic text-sage-dark">âme</span> <br />
              murmure.
            </h2>
            <p className="text-xl text-ink/50 max-w-md leading-relaxed">
              Votre corps est un temple. Les tensions que vous ressentez sont des messages qui attendent d'être libérés.
            </p>
          </motion.div>
          
          <div className="space-y-12">
            {points.map((point, idx) => (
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

const About = () => {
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
              className="absolute -bottom-10 -right-10 glass p-10 rounded-[2.5rem] shadow-2xl max-w-[280px]"
            >
              <Quote size={32} className="text-sage-dark mb-6" />
              <p className="text-lg font-serif italic text-ink/80 leading-relaxed">
                "Ma mission est de vous aider à retrouver votre souveraineté émotionnelle."
              </p>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-px bg-sage-dark" />
              <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-sage-dark">L'Essence de l'Approche</span>
            </div>
            <h2 className="text-5xl md:text-7xl mb-12 font-serif leading-[0.9] tracking-tighter">
              Une renaissance <br />
              <span className="italic text-sage-dark">holistique</span>.
            </h2>
            <div className="space-y-10 text-lg text-ink/60 leading-relaxed">
              <p>
                Installée à Casablanca, j'accompagne les femmes dans un voyage profond de libération des mémoires cellulaires. Mon approche fusionne sagesse ancestrale et techniques modernes.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center text-sage-dark">
                    <Sparkles size={20} />
                  </div>
                  <h4 className="font-serif text-2xl text-ink">Énergie</h4>
                  <p className="text-sm">Réalignement des centres énergétiques pour une clarté mentale absolue.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                    <Heart size={20} />
                  </div>
                  <h4 className="font-serif text-2xl text-ink">Émotion</h4>
                  <p className="text-sm">Dissolution des traumatismes enfouis pour un cœur en paix.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Soin Signature",
      price: "600 DH",
      desc: "Un protocole exclusif alliant Reiki, EFT et PNL pour une libération totale.",
      duration: "90 min",
      image: "https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Cercle Sacré",
      price: "300 DH",
      desc: "La puissance de la sororité pour se reconnecter à sa puissance féminine.",
      duration: "120 min",
      image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Accompagnement",
      price: "Sur Devis",
      desc: "Un parcours transformateur de 3 mois pour réécrire votre histoire.",
      duration: "12 sessions",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
          <div>
            <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85]">
              Mes <span className="italic text-sage-dark">Accompagnements</span>
            </h2>
          </div>
          <a href="https://wa.me/212600000000" className="text-[10px] font-bold uppercase tracking-[0.3em] text-sage-dark border-b border-sage-dark pb-2 hover:opacity-60 transition-opacity">
            Consulter les tarifs détaillés
          </a>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden mb-8 relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-8 left-8 right-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <a href="https://wa.me/212600000000" className="w-full bg-white text-ink py-4 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                    Réserver <ArrowRight size={14} />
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

const Process = () => {
  const steps = [
    { title: "L'Éveil", desc: "Un premier échange pour identifier vos blocages profonds." },
    { title: "L'Alchimie", desc: "Des séances personnalisées pour transmuter vos énergies." },
    { title: "La Clarté", desc: "Une intégration durable pour rayonner au quotidien." }
  ];

  return (
    <section className="py-32 bg-beige/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85] mb-8">
            Votre <span className="italic">Cheminement</span>
          </h2>
          <p className="text-ink/40 max-w-xl mx-auto text-lg">Un parcours structuré pour une transformation en douceur.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-20">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="text-[12rem] font-serif text-sage/5 absolute -top-24 -left-8 select-none group-hover:text-sage/10 transition-colors duration-700">
                0{idx + 1}
              </div>
              <div className="relative z-10 pt-12">
                <h3 className="text-3xl font-serif mb-6 text-ink">{step.title}</h3>
                <p className="text-ink/60 leading-relaxed">{step.desc}</p>
              </div>
              {idx < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-10 w-20 h-px bg-sage/20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Sanaa B.",
      text: "Ilham a une présence qui apaise instantanément. Après seulement trois séances, j'ai retrouvé une joie de vivre que je croyais perdue."
    },
    {
      name: "Meriem K.",
      text: "Le cercle de femmes est une expérience mystique. Un espace de sécurité absolue pour se libérer et grandir ensemble."
    }
  ];

  return (
    <section id="avis" className="py-32 bg-offwhite overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-[0.85]">
            Échos de <br />
            <span className="italic text-sage-dark">Transformation</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {reviews.map((review, idx) => (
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
      </div>
    </section>
  );
};

const Credibility = () => {
  const certs = [
    { title: "Coach Certifiée ICF", icon: <Award size={32} /> },
    { title: "Maître Reiki Usui", icon: <Sparkles size={32} /> },
    { title: "Thérapeute EFT", icon: <Heart size={32} /> },
    { title: "Praticienne PNL", icon: <ShieldCheck size={32} /> }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {certs.map((cert, idx) => (
            <div key={idx} className="p-10 rounded-[2.5rem] bg-offwhite border border-beige flex flex-col items-center text-center group hover:bg-sage/5 transition-all duration-700">
              <div className="text-sage-dark mb-6 group-hover:scale-110 transition-transform duration-500">
                {cert.icon}
              </div>
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-ink/40 leading-tight">
                {cert.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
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
            Prête à retrouver <br />
            votre <span className="italic">sérénité</span> ?
          </h2>
          <p className="text-xl text-white/70 mb-16 max-w-2xl mx-auto leading-relaxed">
            Chaque séance est un pas vers vous-même. Les places sont limitées pour garantir une écoute absolue.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/212600000000" 
              className="bg-white text-sage-dark px-14 py-7 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-beige transition-all flex items-center justify-center gap-4 shadow-2xl"
            >
              <MessageCircle size={20} />
              Prendre RDV sur WhatsApp
            </motion.a>
          </div>
          <div className="mt-20 flex flex-wrap justify-center gap-12 text-[9px] font-bold uppercase tracking-[0.4em] text-white/40">
            <div className="flex items-center gap-3"><MapPin size={14} /> Casablanca, Anfa</div>
            <div className="flex items-center gap-3"><Clock size={14} /> Lun - Sam : 9h - 19h</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-offwhite pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-12 gap-20 mb-32">
          <div className="md:col-span-6">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-full bg-sage-dark text-white flex items-center justify-center font-serif text-lg">
                IN
              </div>
              <h3 className="text-2xl font-serif font-bold tracking-tighter text-ink">Ilham Nejjari</h3>
            </div>
            <p className="text-ink/40 max-w-sm mb-12 leading-relaxed text-sm">
              Accompagnement holistique pour femmes à Casablanca. Libérez vos blocages et rayonnez à nouveau.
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
            <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20 mb-10">Navigation</h4>
            <ul className="space-y-6 text-xs font-medium text-ink/60">
              {['Accueil', 'Approche', 'Services', 'Avis'].map((item) => (
                <li key={item}><a href="#" className="hover:text-sage-dark transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20 mb-10">Contact</h4>
            <ul className="space-y-8 text-xs text-ink/60">
              <li className="flex gap-4">
                <MapPin size={16} className="text-sage-dark shrink-0" />
                <span>15 Boulevard Anfa,<br />Casablanca</span>
              </li>
              <li className="flex gap-4">
                <MessageCircle size={16} className="text-sage-dark shrink-0" />
                <span>+212 6 00 00 00 00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-16 border-t border-beige flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-bold uppercase tracking-[0.4em] text-ink/20">
          <p>© 2026 Ilham Nejjari • Casablanca</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-sage-dark transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-sage-dark transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const StickyWhatsApp = () => {
  return (
    <motion.a 
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, type: 'spring' }}
      href="https://wa.me/212600000000" 
      className="fixed bottom-10 right-10 z-50 bg-sage-dark text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-all duration-500 flex items-center gap-4 group"
    >
      <MessageCircle size={24} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-700 font-bold text-[10px] uppercase tracking-[0.2em] whitespace-nowrap">
        Besoin d'aide ?
      </span>
    </motion.a>
  );
};

// --- Main App ---

export default function LandingPage() {
  return (
    <div className="selection:bg-sage/20 selection:text-sage-dark">
      <Navbar />
      <main>
        <Hero />
        <PainPoints />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Credibility />
        <FinalCTA />
      </main>
      <Footer />
      <StickyWhatsApp />
    </div>
  );
}
