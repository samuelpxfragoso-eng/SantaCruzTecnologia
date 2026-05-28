import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  Flame, 
  PhoneCall, 
  ArrowRight,
  ShieldCheck,
  Building2,
  Settings,
  HelpCircle
} from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor screen scrolling to apply glassy shadows dynamically
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Soluções", href: "#solucoes" },
    { label: "Sistema Águia", href: "#aguia" },
    { label: "Contato", href: "#contato" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openWhatsApp = () => {
    // Elegant URL to WhatsApp consultor API
    window.open("https://wa.me/5573999999999?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20um%20consultor%20da%20Santa%20Cruz%20Tecnologia%20sobre%20o%20Sistema%20%C3%81guia.", "_blank");
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? "glass shadow-2xl" 
            : "bg-transparent"
        }`}
      >
        {/* Dynamic Informational Ribbon Bar / Faixa Informativa */}
        <div className="w-full bg-[#1e40af] text-white py-1.5 overflow-hidden border-b border-white/5 relative z-10 select-none">
          <div className="marquee-container w-full">
            <div className="animate-marquee text-[10px] sm:text-xs font-mono tracking-wider flex gap-12 items-center">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                <strong>SISTEMA ÁGUIA ERP:</strong> Tecnologia de ponta premium homologada para distribuidoras com suporte 24h
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                <strong>ILHÉUS PARA O BRASIL:</strong> Soluções Corporativas Inteligentes com automatização e controle absoluto
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400 inline-block" />
                <strong>NOVIDADE ATENDENTE IA:</strong> Inteligência artificial de ponta integrada para automação de pedidos no WhatsApp
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                <strong>SISTEMA ÁGUIA ERP:</strong> Tecnologia de ponta premium homologada para distribuidoras com suporte 24h
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
                <strong>ILHÉUS PARA O BRASIL:</strong> Soluções Corporativas Inteligentes com automatização e controle absoluto
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-400 inline-block" />
                <strong>NOVIDADE ATENDENTE IA:</strong> Inteligência artificial de ponta integrada para automação de pedidos no WhatsApp
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Brand Logo with requested Cloudinary image */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, "#home")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative w-11 h-11 rounded-full overflow-hidden bg-slate-950/90 flex items-center justify-center p-1 border border-blue-500/35 group-hover:scale-105 group-hover:border-blue-400 transition-all shadow-lg animate-logo-aura animate-pulse-subtle">
              <img 
                src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779931956/WhatsApp_Image_2026-05-27_at_10.30.55_PM_fx7rxo.jpg" 
                alt="Santa Cruz Logo" 
                className="w-full h-full object-cover rounded-full relative z-10"
                referrerPolicy="no-referrer"
              />
              {/* Elegant metallic glass reflection sweep effect */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent animate-logo-sweep pointer-events-none z-20 rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-white font-display">
                SANTA CRUZ <span className="text-blue-500 font-light">TECNOLOGIA</span>
              </span>
            </div>
          </a>

          {/* Large Screen Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 bg-white/[0.03] px-6 py-2 rounded-full border border-white/5 hover:bg-white/[0.05] transition-colors">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-xs font-semibold uppercase tracking-wider transition-colors relative ${
                  link.label === "Sistema Águia" ? "text-blue-400 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Call to action button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={openWhatsApp}
              className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 font-bold px-4 py-2 rounded-full transition-all text-xs tracking-wider uppercase cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              Consultoria
            </button>
          </div>

          {/* Mobile Hamburguer button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Slide Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[#050505] pt-24 px-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest border-b border-white/5 pb-2 mb-4">
                MENU DE NAVEGAÇÃO
              </div>
              
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block py-3 text-lg font-bold text-slate-200 hover:text-white border-b border-white/[0.02] tracking-tight font-display"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            {/* Bottom Actions of Drawer */}
            <div className="py-8 space-y-4">
              <button
                onClick={openWhatsApp}
                className="w-full flex items-center justify-center gap-2.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 py-4 rounded-full shadow-lg text-sm tracking-wider uppercase font-sans"
              >
                <PhoneCall className="w-4 h-4" />
                Falar com um Consultor
              </button>

              <div className="grid grid-cols-2 gap-3 text-[10px] text-slate-500 font-mono text-center">
                <span>📍 Ilhéus - BA</span>
                <span>🛡️ 100% Homologado</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
