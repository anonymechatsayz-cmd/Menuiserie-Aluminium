import { useState } from 'react';
import { 
  Phone, Star, ShieldCheck, Wrench, BadgeEuro, MapPin, Clock, Facebook, Instagram, ChevronDown, ArrowRight, Menu,
  MoveUpRight, Quote, Frame, Blinds, Sun, Home, CheckCircle2, Mail, LayoutTemplate, X
} from 'lucide-react';

const LogoIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Cadre principal - Solidité et structure */}
    <path d="M5 10C5 7.23858 7.23858 5 10 5H30C32.7614 5 35 7.23858 35 10V30C35 32.7614 32.7614 35 30 35H10C7.23858 35 5 32.7614 5 30V10Z" stroke="currentColor" strokeWidth="2.5"/>
    
    {/* Sectionnement asymétrique - Rappel des profilés et baies coulissantes */}
    <path d="M16 5V35" stroke="currentColor" strokeWidth="2.5" />
    <path d="M16 19H35" stroke="currentColor" strokeWidth="2.5" />
    
    {/* Détail finition / Poignée ou reflet - La touche Premium */}
    <rect x="22" y="25" width="8" height="4" fill="currentColor" rx="1" />
  </svg>
);

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-bg-neutral font-sans selection:bg-primary selection:text-white">
      {/* Header (TopBar + Main Nav) */}
      <header className="absolute top-0 w-full z-50 drop-shadow-md">
        
        {/* Top bar info */}
        <div className="bg-primary text-white text-xs py-2 px-6 lg:px-12 flex justify-between items-center hidden lg:flex">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>196 Av. de l'Armée Leclerc, 91600 Savigny-sur-Orge</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Ouvert jusqu'à 20h00 - 7j/7</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-medium mr-2">Suivez-nous :</span>
            <a href="#" className="hover:text-accent transition-colors aria-label='Facebook'"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-accent transition-colors aria-label='Instagram'"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Main Nav */}
        <div className="bg-white text-dark px-4 md:px-6 lg:px-12 py-3 md:py-4 flex justify-between items-center shadow-sm">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-[44px] h-[44px] md:w-[50px] md:h-[50px] bg-gradient-to-br from-primary to-primary-hover text-white rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 shrink-0 transform transition-transform hover:scale-105">
              <LogoIcon className="w-7 h-7 md:w-8 md:h-8" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-lg sm:text-xl md:text-2xl font-serif font-black text-dark leading-none flex items-center gap-1.5 mt-0.5">
                <span className="tracking-tighter">P.J.G.T</span>
                <span className="text-primary font-medium text-[0.8em]">Services</span>
              </div>
              <span className="text-[9px] md:text-[10px] text-slate-400 font-bold uppercase tracking-[0.15em] hidden sm:block mt-1">
                Menuiserie Aluminium
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-8 font-semibold text-sm">
            <a href="#" className="text-primary transition-colors">Accueil</a>
            <div className="relative group cursor-pointer">
              <a href="#services" className="hover:text-primary transition-colors flex items-center gap-1 pb-1">
                Services <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
              </a>
            </div>
            <a href="#realisations" className="hover:text-primary transition-colors">Réalisations</a>
            <a href="#about" className="hover:text-primary transition-colors">À propos</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>

          {/* CTA & Phone */}
          <div className="flex items-center gap-6">
            <a href="tel:0618235515" className="hidden lg:flex items-center justify-center gap-2 text-dark hover:text-primary transition-colors font-bold text-sm tracking-wide">
              <Phone className="w-4 h-4 text-primary" />
              06 18 23 55 15
            </a>
            <a href="#devis" className="hidden sm:flex bg-accent hover:bg-accent-hover text-dark font-bold text-xs md:text-sm px-5 py-3 rounded-lg items-center gap-2 transition-transform transform hover:-translate-y-0.5">
              DEVIS GRATUIT <ArrowRight className="w-4 h-4" />
            </a>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="xl:hidden p-2 text-dark hover:bg-slate-100 rounded-md transition-colors" 
              aria-label="Menu principal"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>


      </header>

      {/* Hero Section */}
      <main id="main-content">
        <section className="relative pt-32 pb-40 md:pt-40 md:pb-52 lg:pt-48 lg:pb-56 px-4 md:px-6 lg:px-12 flex items-center justify-center min-h-[90vh] md:min-h-screen">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=75&fm=webp" 
              alt="Maison moderne avec de larges baies vitrées en aluminium et piscine" 
              className="w-full h-full object-cover"
              width="1920"
              height="1080"
            />
            {/* Dark overlay ensuring WCAG AA contrast for text */}
            <div className="absolute inset-0 bg-dark/75 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
            
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full mb-6 sm:mb-8 shadow-lg">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                ))}
              </div>
              <span className="text-white text-xs sm:text-sm font-medium hidden sm:inline">
                5.0/5 sur Google Maps · 6 avis certifiés
              </span>
            </div>

            {/* Main Headlines */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-black text-white mb-5 md:mb-6 leading-tight drop-shadow-lg px-2 text-balance">
              Solutions Premium en Menuiserie Aluminium
            </h1>
            
            <div className="text-base sm:text-lg md:text-xl text-slate-200 mb-8 md:mb-10 max-w-[65ch] px-4 space-y-2 sm:space-y-3 drop-shadow-md">
              <p className="leading-relaxed text-balance">
                Sublimez et protégez votre habitat avec des installations durables et <span className="whitespace-nowrap">sur-mesure.</span>
              </p>
              <p className="hidden sm:block text-lg md:text-xl font-medium text-white transition-colors text-balance">
                Expertise reconnue à Savigny-sur-Orge et dans toute l'Essonne.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a 
                href="#devis" 
                className="w-full sm:w-auto inline-flex justify-center items-center h-14 px-8 bg-accent hover:bg-accent-hover text-dark font-semibold text-lg rounded-lg shadow-[0_8px_40px_rgba(250,204,21,0.25)] transition-all transform hover:-translate-y-1"
              >
                Demander un devis gratuit
              </a>
              <a 
                href="tel:0618235515" 
                className="w-full sm:w-auto inline-flex justify-center items-center h-14 px-8 bg-primary hover:bg-primary-hover text-white font-medium text-lg rounded-lg shadow-lg border border-primary-hover transition-all transform hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 mr-2" />
                Appeler maintenant
              </a>
            </div>
          </div>

          {/* Wave Decorator bottom of hero */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
            <svg className="relative block w-full h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.06,130.83,116.8,193.32,106.68Z" fill="#f8fafc"></path>
            </svg>
          </div>
        </section>

        {/* Feature Cards (Overlapping Hero) */}
        <section className="relative z-20 px-4 md:px-6 lg:px-12 -mt-16 md:-mt-24 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white rounded-xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">Qualité Premium</h3>
              <p className="text-slate-600 text-sm">Des matériaux durables et élégants conçus pour résister au temps et aux intempéries.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <BadgeEuro className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">Devis Gratuit</h3>
              <p className="text-slate-600 text-sm">Une étude personnalisée de votre projet directement chez vous, sans engagement.</p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-[0_8px_40px_rgba(0,0,0,0.08)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <Wrench className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif font-bold text-dark mb-3">Expertise Locale</h3>
              <p className="text-slate-600 text-sm">Intervention rapide et soignée sur Savigny-sur-Orge et dans le département de l'Essonne.</p>
            </div>

          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 lg:py-24 px-4 md:px-6 lg:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
            <div className="w-full lg:w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=75&fm=webp" 
                alt="Installation de véranda en aluminium par notre équipe" 
                className="rounded-2xl shadow-xl w-full object-cover h-[350px] sm:h-[400px] lg:h-[500px]"
                width="800" height="500"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl hidden md:flex items-center gap-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center font-bold text-dark text-2xl">
                  15+
                </div>
                <div>
                  <div className="font-bold text-dark font-serif text-lg">Années</div>
                  <div className="text-slate-600 text-sm">d'expérience</div>
                </div>
              </div>
            </div>
            
            <div className="w-full lg:w-1/2">
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">À Propos de Nous</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark mb-6 leading-tight">
                Votre Partenaire de Confiance pour la Menuiserie Aluminium
              </h2>
              <p className="text-slate-600 mb-6 text-lg max-w-[65ch]">
                Implantée à Savigny-sur-Orge, P.J.G.T Services vous accompagne dans tous vos projets d'aménagement extérieur et d'ouvertures. Nous allions savoir-faire artisanal et matériaux haute performance.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Installation sur-mesure de pergolas et vérandas",
                  "Remplacement de fenêtres et baies vitrées",
                  "Pose de volets roulants et battants",
                  "Portails et clôtures sécurisés"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#services" className="inline-flex items-center justify-center px-6 py-3 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition-colors">
                Découvrir nos services <ArrowRight className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 lg:py-24 px-4 md:px-6 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Ce Que Nous Proposons</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark">
                Nos Meilleurs Services Pour Vous
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: LayoutTemplate, title: "Fenêtres Aluminium", desc: "Excellente isolation thermique et phonique avec des profilés fins et élégants pour maximiser la lumière." },
                { icon: Frame, title: "Baies Coulissantes", desc: "Ouvrez votre intérieur sur l'extérieur avec nos baies vitrées sur-mesure, fluides et sécurisées." },
                { icon: Sun, title: "Pergolas Bioclimatiques", desc: "Profitez de votre terrasse toute l'année avec nos pergolas à lames orientables motorisées." },
                { icon: Home, title: "Vérandas", desc: "Créez une véritable pièce de vie supplémentaire, lumineuse et confortable en toute saison." },
                { icon: Blinds, title: "Volets & Stores", desc: "Protection solaire et sécurité optimale avec notre gamme de volets roulants et battants motorisés." },
                { icon: ShieldCheck, title: "Portails & Clôtures", desc: "Sécurisez votre propriété avec des portails motorisés en aluminium, robustes et sans entretien." },
              ].map((service, idx) => (
                <div key={idx} className="bg-bg-neutral p-8 rounded-xl border border-slate-100 hover:border-primary/30 hover:shadow-[0_8px_40px_rgba(2,108,182,0.1)] transition-all group flex flex-col h-full">
                  <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center text-primary mb-6 shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-dark mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-8 flex-grow">{service.desc}</p>
                  <a href="#devis" className="inline-flex items-center text-primary font-bold text-sm hover:text-primary-hover group/link">
                    En savoir plus <MoveUpRight className="w-4 h-4 ml-1 transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section id="devis" className="bg-primary text-white">
          <div className="flex flex-col lg:flex-row">
            {/* Form side */}
            <div className="w-full lg:w-1/2 p-6 sm:p-10 md:p-12 lg:p-16 xl:p-24 flex justify-center lg:justify-end">
              <div className="w-full max-w-lg">
                <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Estimation Rapide</span>
                <h2 className="text-3xl md:text-4xl font-serif font-black mb-6 md:mb-8">
                  Demandez un Devis
                </h2>
                <p className="text-blue-100 mb-8 sm:text-lg">
                  Obtenez un chiffrage précis pour votre projet. Remplissez le formulaire ci-dessous et notre équipe vous recontactera sous 24h.
                </p>
                
                <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
                  {/* TODO: Lier Web3Forms - remplacez par votre clé d'accès */}
                  <input type="hidden" name="access_key" value="VOTRE_CLE_WEB3FORMS_ICI" />
                  <input type="hidden" name="subject" value="Nouvelle demande de devis - P.J.G.T Services" />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="sr-only">Nom complet *</label>
                      <input type="text" id="name" name="nom" placeholder="Nom complet *" required className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-blue-200 focus:outline-none focus:border-accent focus:bg-white/20 transition-colors" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="sr-only">Téléphone *</label>
                      <input type="tel" id="phone" name="telephone" placeholder="Téléphone *" required className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-blue-200 focus:outline-none focus:border-accent focus:bg-white/20 transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">Adresse email</label>
                    <input type="email" id="email" name="email" placeholder="Adresse email" className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-blue-200 focus:outline-none focus:border-accent focus:bg-white/20 transition-colors" />
                  </div>
                  <div className="relative">
                    <label htmlFor="service" className="sr-only">Service souhaité</label>
                    <select id="service" name="service" defaultValue="" required className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-lg text-white appearance-none focus:outline-none focus:border-accent focus:bg-white/20 transition-colors [&>option]:text-dark">
                      <option value="" disabled className="text-blue-200">Sélectionnez un service... *</option>
                      <option value="fenetres">Fenêtres / Baies Vitrées</option>
                      <option value="pergolas">Pergolas Bioclimatiques</option>
                      <option value="verandas">Vérandas</option>
                      <option value="portails">Portails / Clôtures</option>
                      <option value="volets">Volets / Stores</option>
                      <option value="autre">Autre projet</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 pointer-events-none" />
                  </div>
                  <div>
                    <label htmlFor="message" className="sr-only">Détails de votre projet</label>
                    <textarea id="message" name="message" rows={4} placeholder="Détails de votre projet..." className="w-full px-5 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-blue-200 focus:outline-none focus:border-accent focus:bg-white/20 transition-colors resize-none"></textarea>
                  </div>

                  {/* Honeypot Spam Protection Web3Forms */}
                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                  
                  <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-accent hover:bg-accent-hover text-dark font-bold rounded-lg transition-transform transform hover:-translate-y-1 mt-2 flex items-center justify-center gap-2">
                    Envoyer ma demande <ArrowRight className="w-4 h-4 ml-1" />
                  </button>
                </form>
              </div>
            </div>
            
            {/* Image side */}
            <div className="w-full lg:w-1/2 min-h-[350px] lg:min-h-full relative bg-primary/20">
              <img 
                src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=75&fm=webp" 
                alt="Véranda moderne en aluminium et baies coulissantes vue de l'extérieur" 
                className="absolute inset-0 w-full h-full object-cover"
                width="1000" height="800"
              />
              <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-accent rounded-full border-8 border-white hidden lg:flex items-center justify-center shadow-xl z-10">
                <CheckCircle2 className="w-8 h-8 text-dark" />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 lg:py-24 px-4 md:px-6 lg:px-12 bg-bg-neutral">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Avis Clients</span>
            <h2 className="text-3xl md:text-4xl font-serif font-black text-dark mb-12 sm:mb-16">
              Ce Que Disent Nos Clients
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {[
                {
                  name: "Jean Dupont",
                  text: "Travail irréprochable de la part de P.J.G.T Services pour le remplacement de nos baies vitrées. Délais respectés, chantier propre et finitions parfaites. Je recommande les yeux fermés.",
                  role: "Client certifié Google"
                },
                {
                  name: "Marie L.",
                  text: "Nous avons fait installer une pergola bioclimatique cet été. L'équipe a été de très bon conseil et l'installation est solide et magnifique. Un vrai plus pour notre maison !",
                  role: "Cliente certifiée Google"
                }
              ].map((review, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col relative transform transition-transform hover:-translate-y-1">
                  <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/10" />
                  <div className="flex text-accent mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6 italic flex-grow">"{review.text}"</p>
                  <div>
                    <div className="font-bold text-dark">{review.name}</div>
                    <div className="text-sm text-slate-500">{review.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="realisations" className="py-16 lg:py-24 px-4 md:px-6 lg:px-12 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">Projets Récents</span>
              <h2 className="text-3xl md:text-4xl font-serif font-black text-dark">
                Explorez Notre Galerie Photo
              </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp", alt: "Baie vitrée aluminium noire" },
                { src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp", alt: "Grandes baies vitrées aluminium face à la piscine" },
                { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp", alt: "Fenêtres aluminium intérieur chic" },
                { src: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=75&fm=webp", alt: "Menuiserie aluminium vue sur piscine extérieure" },
              ].map((img, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl aspect-square">
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    width="400" height="400"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/40 transition-colors duration-300 pointer-events-none"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-white pt-16 md:pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
            
            {/* Column 1: Info */}
            <div>
              <div className="flex items-center gap-3 mb-6 w-full justify-start text-white group cursor-default">
                <div className="w-[50px] h-[50px] bg-white text-primary rounded-xl flex items-center justify-center shadow-lg shrink-0 transform transition-transform group-hover:scale-105">
                  <LogoIcon className="w-8 h-8" />
                </div>
                <div className="flex flex-col text-left justify-center">
                  <div className="text-xl font-serif font-black leading-none flex items-center gap-1.5 mt-0.5">
                    <span className="tracking-tighter text-white">P.J.G.T</span>
                    <span className="text-blue-200 font-medium text-[0.8em]">Services</span>
                  </div>
                  <span className="text-[10px] text-blue-200/80 font-bold uppercase tracking-[0.2em] mt-1">
                    Menuiserie Aluminium
                  </span>
                </div>
              </div>
              <ul className="space-y-4 text-blue-100">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>196 Av. de l'Armée Leclerc<br/>91600 Savigny-sur-Orge</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <a href="tel:0618235515" className="hover:text-white transition-colors">06 18 23 55 15</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <a href="mailto:contact@pjgtservices.fr" className="hover:text-white transition-colors">contact@pjgtservices.fr</a>
                </li>
              </ul>
            </div>
            
            {/* Column 2: Links */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-6">Liens Utiles</h4>
              <ul className="space-y-3 text-blue-100">
                <li><a href="#" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Accueil</a></li>
                <li><a href="#about" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> À Propos</a></li>
                <li><a href="#realisations" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Galerie Photo</a></li>
                <li><a href="#devis" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Demander un Devis</a></li>
                <li><a href="#contact" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Contact</a></li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-6">Nos Services</h4>
              <ul className="space-y-3 text-blue-100">
                <li><a href="#services" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Fenêtres / Baies</a></li>
                <li><a href="#services" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Vérandas</a></li>
                <li><a href="#services" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Pergolas</a></li>
                <li><a href="#services" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Portails / Clôtures</a></li>
                <li><a href="#services" className="flex items-center gap-2 hover:text-accent transition-colors"><ArrowRight className="w-4 h-4" /> Volets Roulants</a></li>
              </ul>
            </div>

            {/* Column 4: Social / Opening */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-6">Informations</h4>
              <p className="text-blue-100 mb-4">
                Intervention rapide en Essonne et ses alentours.
              </p>
              <div className="bg-white/10 p-4 rounded-lg border border-white/10 mb-6">
                <div className="flex items-center gap-2 font-bold mb-1"><Clock className="w-4 h-4 text-accent" /> Horaires</div>
                <div className="text-sm text-blue-100">Lundi - Dimanche<br/>Ouvert jusqu'à 20h00</div>
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-dark transition-colors border border-white/20" aria-label="Facebook">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-dark transition-colors border border-white/20" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>
          
          <div className="pt-8 border-t border-white/20 text-center text-sm text-blue-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>Copyright © {new Date().getFullYear()} P.J.G.T Services. Tous droits réservés.</p>
            <div className="flex gap-4">
               <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
               <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Nav Overlay */}
      <div 
        className={`fixed inset-0 bg-dark/80 backdrop-blur-sm z-[200] transition-all duration-300 xl:hidden ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {/* Drawer */}
        <div 
          className={`absolute top-0 right-0 w-[85%] sm:w-[380px] h-[100dvh] bg-white shadow-2xl transition-transform duration-300 flex flex-col ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-bg-neutral/50">
            <div className="flex items-center gap-3">
              <div className="w-[40px] h-[40px] bg-primary text-white rounded-lg flex items-center justify-center shadow-sm shrink-0">
                <LogoIcon className="w-6 h-6" />
              </div>
              <span className="font-serif font-black text-xl text-dark tracking-tighter">P.J.G.T</span>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 -mr-2 text-slate-500 hover:text-dark hover:bg-slate-100 rounded-md transition-colors"
              aria-label="Fermer le menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="flex-1 flex flex-col py-6 px-6 gap-1 overflow-y-auto min-h-0">
            {[
              { name: 'Accueil', href: '#' },
              { name: 'Services', href: '#services' },
              { name: 'Réalisations', href: '#realisations' },
              { name: 'À propos', href: '#about' },
              { name: 'Contact', href: '#contact' },
            ].map((item, idx) => (
              <a 
                key={idx} 
                href={item.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-3.5 text-lg font-medium text-slate-700 border-b border-slate-100 hover:text-primary transition-colors flex justify-between items-center group"
              >
                {item.name}
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
              </a>
            ))}
            
            <div className="mt-auto pt-8 flex flex-col gap-4">
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Nous contacter</span>
                <a href="mailto:contact@pjgtservices.fr" className="text-sm font-medium text-slate-600 flex items-center gap-2.5 mb-3 hover:text-primary transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                  contact@pjgtservices.fr
                </a>
                <div className="text-sm font-medium text-slate-600 flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-primary" />
                  Ouvert jusqu'à 20h00
                </div>
              </div>

              <a 
                href="tel:0618235515" 
                className="flex items-center justify-center gap-2 text-primary bg-primary/10 hover:bg-primary/20 font-bold py-4 rounded-lg transition-colors border border-primary/10"
              >
                <Phone className="w-5 h-5" />
                06 18 23 55 15
              </a>
              <a 
                href="#devis" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex justify-center items-center gap-2 bg-accent hover:bg-accent-hover text-dark font-bold py-4 rounded-lg transition-transform transform hover:-translate-y-0.5 shadow-md"
              >
                 DEVIS GRATUIT <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
