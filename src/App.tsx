/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  Flame, 
  CheckCircle2, 
  Rocket, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Building2, 
  Award, 
  Clock, 
  Sparkles,
  PhoneCall,
  CheckCircle,
  Database,
  BarChart3
} from "lucide-react";
import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MeshBackground } from "./components/MeshBackground";
import { SolutionsGrid } from "./components/SolutionsGrid";
import { InteractiveAguiaMockup } from "./components/InteractiveAguiaMockup";
import { CompanyDirectives } from "./components/CompanyDirectives";
import { LeadForm } from "./components/LeadForm";
import { AnimatedCounter } from "./components/AnimatedCounter";

export default function App() {
  const [activeAguiaView, setActiveAguiaView] = useState<"screenshot" | "simulator">("simulator");
  
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const socialProofStats = [
    { target: 30, prefix: "+", suffix: "", label: "Anos no Mercado" },
    { target: 57, prefix: "+", suffix: "k", label: "Distribuições Realizadas" },
    { target: 567, prefix: "", suffix: "", label: "Usuários Ativos ERP" },
    { target: 92, prefix: "", suffix: "%", label: "Clientes Satisfeitos" },
  ];

  const benefitsChecklist = [
    "Aumente suas vendas com gestão inteligente e fidelize clientes com atendimento ágil.",
    "Domínio total da área de atendimento e redução drástica no tempo de entrega.",
    "Otimização de rotas com economia real de combustível no dia a dia.",
    "Rastreamento de entregadores em tempo real e emissão de notas fiscais de qualquer lugar.",
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen relative font-sans selection:bg-brand-500 selection:text-white antialiased">
      <Navbar />

      {/* 1. SECTION: HERO (With Interactive Cybernetic Mesh Background) */}
      <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
        {/* Animated canvas mesh background inside the container */}
        <MeshBackground />

        {/* Diagonal high-tech mesh laser line decor */}
        <div className="absolute inset-0 bg-tech-grid opacity-35 pointer-events-none" />
        
        {/* Absolute ambient lights for premium contrast decoration */}
        <div className="absolute top-[20%] left-[10%] w-[35rem] h-[35rem] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[10%] w-[25rem] h-[25rem] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero text information (Left - 7 cols on large screens) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Premium top pill indicator */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.03] border border-white/10 rounded-full text-xs font-mono tracking-wider text-brand-100"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-500 animate-pulse" />
                ECOSSISTEMA ERP PREMIUM
              </motion.div>

              {/* H1 Main Title - Elegant text gradient display layout */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tighter leading-[0.95]"
              >
                <span className="text-gradient">
                  Simplifique a gestão.<br />
                  Amplifique resultados.
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-400 font-sans max-w-xl leading-relaxed"
              >
                Tecnologia que elimina o peso da rotina e entrega poder real aos seus números. Há 30 anos transformando dados operacionais em alta performance estratégica.
              </motion.p>

              {/* Call-to-actions buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4"
              >
                <button
                  onClick={() => handleScrollToSection("aguia")}
                  className="bg-white hover:scale-105 hover:bg-slate-100 text-black font-extrabold px-8 py-4 rounded-full shadow-lg transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Conhecer o Sistema</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleScrollToSection("contato")}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-bold px-8 py-4 rounded-full transition-all text-xs tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Solicitar Demonstração</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>

            {/* Subtle Right decorative image or mock representation (Right - 5 cols) */}
            <div className="lg:col-span-5 hidden lg:flex justify-center relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full max-w-sm h-72 rounded-3xl bg-gradient-to-tr from-brand-500/10 to-[#38bdf8]/15 border border-white/15 relative flex items-center justify-center backdrop-blur-sm p-8 group shadow-2xl"
              >
                <div className="absolute inset-0 bg-tech-grid opacity-10 rounded-3xl" />
                
                {/* Visual digital target animation representation */}
                <div className="absolute w-44 h-44 rounded-full border border-brand-500/30 animate-pulse flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full border border-cyan-500/20 flex items-center justify-center">
                    <div className="w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center text-white font-black shadow-lg">
                      <Flame className="w-7 h-7 text-cyan-300" />
                    </div>
                  </div>
                </div>

                {/* Micro tech indicators around grid */}
                <span className="absolute top-4 left-6 text-[10px] font-mono text-cyan-400">LATENCY: OK</span>
                <span className="absolute bottom-4 right-6 text-[10px] font-mono text-slate-500">SYSTEM V3.8</span>
                <span className="absolute bottom-4 left-6 text-[10px] font-mono text-slate-500">HOMOLOGADO</span>
                
                {/* Floater widgets */}
                <div className="absolute -top-6 -right-6 p-3 bg-slate-900 border border-white/10 rounded-2xl flex items-center gap-2 shadow-xl">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span className="text-[10px] font-semibold text-slate-200">100% cloud</span>
                </div>

                <div className="absolute -bottom-4 -left-6 p-3 bg-slate-900 border border-white/10 rounded-2xl flex items-center gap-2 shadow-xl">
                  <BarChart3 className="w-4 h-4 text-brand-400" />
                  <span className="text-[10px] font-semibold text-slate-200">Previsão Ativa</span>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* SHOWCASE HERO BANNER (Image below Hero Section with premium glow) */}
      <section className="relative z-25 w-full px-6 max-w-7xl mx-auto -mt-6 sm:-mt-10 pb-16">
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_80px_-15px_rgba(37,99,235,0.3)] bg-gradient-to-tr from-brand-950 to-slate-900 group"
        >
          {/* Animated colorful backing glare */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-[2rem] blur-[30px] opacity-15 group-hover:opacity-35 transition-opacity duration-1000 animate-pulse pointer-events-none" />
          
          <div className="relative rounded-[2rem] overflow-hidden bg-black/40">
            <img 
              src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929830/WhatsApp_Image_2026-05-27_at_9.46.16_PM_im5ufq.jpg" 
              alt="Santa Cruz ERP Premium Operational Flow" 
              className="w-full h-auto object-cover transform scale-100 group-hover:scale-[1.015] transition-transform duration-[2000ms] ease-out min-h-[180px] sm:min-h-auto"
              referrerPolicy="no-referrer"
            />
            {/* Elegant light overlays and vignette controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/5 pointer-events-none" />
            <div className="absolute inset-0 ring-1 ring-white/10 rounded-[2rem] pointer-events-none" />
          </div>
        </motion.div>
      </section>

      {/* 2. SECTION: SOCIAL PROOF METRIC RIBBON */}
      <section className="relative z-20 border-y border-white/5 bg-[#020718]/90 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center justify-between text-center divide-y md:divide-y-0 md:divide-x divide-white/5">
            {socialProofStats.map((stat, idx) => (
              <div key={stat.label} className={`pt-4 md:pt-0 ${idx === 0 ? "" : ""}`}>
                <span className="block text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-mono tracking-tight leading-none bg-gradient-to-r from-white via-slate-100 to-brand-300 bg-clip-text text-transparent mb-1.5">
                  <AnimatedCounter 
                    target={stat.target} 
                    prefix={stat.prefix} 
                    suffix={stat.suffix} 
                  />
                </span>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SECTION: ABOUT THE COMPANY (A Autoridade) */}
      <section id="sobre" className="py-24 relative overflow-hidden bg-tech-grid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Block (Left - 5 cols) */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-500 to-indigo-600 rounded-3xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
              <div className="bg-brand-950/40 p-1.5 rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950/80 flex flex-col items-center justify-center text-center">
                  <img 
                    src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929831/Captura_de_tela_2026-05-27_215535_myiaer.png" 
                    alt="Santa Cruz Tecnologia - Ilhéus para o Brasil" 
                    className="w-full h-full object-cover rounded-2xl hover:scale-105 transition-transform duration-500 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Digital tracking code overlays */}
                  <span className="absolute bottom-3 left-3 bg-black/85 px-3 py-1 text-[9px] font-mono text-slate-300 rounded-lg uppercase tracking-widest border border-white/10 backdrop-blur-sm">Ilhéus para o Brasil</span>
                  <span className="absolute top-3 right-3 bg-blue-600/90 px-3 py-1 text-[9px] font-mono text-white rounded-lg uppercase tracking-widest font-bold shadow-md">PROVEDOR HOMOLOGADO</span>
                </div>
              </div>
            </div>

            {/* Authoritative Text Block (Right - 7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-extrabold tracking-widest text-brand-400 uppercase">
                  A AUTORIDADE
                </span>
                <h2 className="text-3xl sm:text-4xl font-black font-display text-white tracking-tight leading-none">
                  SANTA CRUZ TECNOLOGIA — O Software que Move Resultados
                </h2>
              </div>

              {/* Impactful Quote styling */}
              <blockquote className="border-l-4 border-brand-500 pl-6 py-1 text-slate-400 italic font-sans leading-relaxed text-base">
                "Nascemos para elevar empresas a um novo patamar de eficiência, controle e lucro. Hoje, somos referência em ERP para negócios que não podem parar. Presente em mais de 10 estados do Brasil, desenvolvemos sistemas robustos, rápidos e inteligentes para quem exige precisão e segurança real. De Ilhéus para o país, não entregamos apenas software: entregamos poder de decisão e produtividade extrema."
              </blockquote>

              <div className="flex flex-wrap gap-4 items-center text-xs font-bold uppercase tracking-wider text-slate-300">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> +10 Estados</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Segurança Integrada</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Suporte Ágil</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SECTION: CORPORATE ERP SOLUTIONS GRID */}
      <section id="solucoes" className="py-24 relative overflow-hidden bg-[#020718]">
        {/* Decorative Light background blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40%] bg-brand-500/5 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header of solutions */}
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#38bdf8] uppercase">
              ECOSSISTEMA INTEGRADO
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Soluções Corporativas Inteligentes
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed font-sans">
              O ecossistema ERP completo desenvolvido especificamente para automatizar tarefas cotidianas, simplificar o controle financeiro e garantir estabilidade fiscal.
            </p>
          </div>

          {/* Render the solutions grid component */}
          <SolutionsGrid />

        </div>
      </section>

      {/* 5. SECTION: FLAGSHIP HIGHLIGHT: SISTEMA ÁGUIA */}
      <section id="aguia" className="py-24 relative overflow-hidden bg-tech-grid">
        {/* Lights backgorund */}
        <div className="absolute top-[20%] right-[5%] w-96 h-96 bg-brand-500/10 rounded-full blur-[110px] pointer-events-none" />
        <div className="absolute bottom-[20%] left-[5%] w-96 h-96 bg-indigo-500/5 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Double Column Flagship Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-14">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono font-extrabold tracking-widest text-brand-400 uppercase flex items-center gap-2">
                <Rocket className="w-4 h-4 text-brand-300 animate-bounce" /> SISTEMA DE ELITE (GLP)
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-display text-white tracking-tight leading-tight">
                Sistema Águia – Inteligência que Eleva a Gestão da sua Revenda de GLP
              </h2>
              <p className="text-base font-medium text-slate-300">
                A solução ideal para quem precisa de controle total, agilidade e previsibilidade dentro e fora do depósito.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white/[0.02] border border-white/5 p-6 rounded-2xl">
              <p className="text-sm text-slate-400 leading-relaxed font-sans">
                "Enquanto muitos sistemas apenas registram informações brutas, o Águia analisa, prevê e orienta cada etapa crítica da gestão. Ele une todas as ferramentas administrativas em um único ambiente prático e inteligente, feito sob medida para uma ou múltiplas revendedoras de gás que necessitam de estabilidade extrema."
              </p>
            </div>
          </div>

          {/* Interactive Checklists and live simulator Widget Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Benefits list (Left - 5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                {benefitsChecklist.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-3.5 items-start p-4 bg-slate-900/30 border border-white/5 rounded-2xl hover:bg-slate-900/50 transition-colors"
                  >
                    <div className="p-2 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-300 shrink-0">
                      <Rocket className="w-4 h-4 text-cyan-400" />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                      {benefit}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Mini CTA element linking form */}
              <div className="p-5 bg-gradient-to-br from-indigo-950/40 to-slate-950/40 border border-brand-500/10 rounded-2xl">
                <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-1.5">Gargalo de rota ou logística?</h5>
                <p className="text-[11px] text-slate-400 mb-4">Veja seu tempo de atendimento cair drasticamente e reduza consumo de combustível em até 22%.</p>
                <button
                  onClick={() => handleScrollToSection("contato")}
                  className="inline-flex items-center gap-1.5 text-xs text-brand-300 hover:text-white font-bold tracking-wider transition-colors uppercase cursor-pointer"
                >
                  Agendar Teste Piloto Grátis <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Powerful Simulated Interactive Dashboard (Right - 7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <span className="text-[10px] font-mono text-slate-450 tracking-wider uppercase font-bold text-slate-400">Visualização do Ecossistema Águia</span>
                
                {/* Visual Premium Glass Tabs */}
                <div className="inline-flex p-1 bg-white/[0.02] border border-white/5 rounded-full backdrop-blur-sm">
                  <button 
                    onClick={() => setActiveAguiaView("screenshot")}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-mono tracking-wider transition-all uppercase cursor-pointer ${
                      activeAguiaView === "screenshot" 
                        ? "bg-blue-600 text-white font-bold shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Tela do Sistema
                  </button>
                  <button 
                    onClick={() => setActiveAguiaView("simulator")}
                    className={`px-4 py-1.5 rounded-full text-[10px] font-mono tracking-wider transition-all uppercase cursor-pointer ${
                      activeAguiaView === "simulator" 
                        ? "bg-blue-600 text-white font-bold shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Simulador ERP
                  </button>
                </div>
              </div>

              {activeAguiaView === "screenshot" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/60 group p-1.5 animate-pulse-subtle"
                >
                  {/* Glowing background aura */}
                  <div className="absolute -inset-1 bg-blue-500/10 rounded-3xl blur-[15px] opacity-25 group-hover:opacity-45 transition-opacity duration-700 pointer-events-none" />
                  
                  <div className="relative rounded-2xl overflow-hidden bg-slate-950/80">
                    <img 
                      src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929828/WhatsApp_Image_2026-05-27_at_9.46.18_PM_ctih3u.jpg" 
                      alt="Sistema Águia - Inteligência que Eleva a Gestão da sua Revenda de GLP" 
                      className="w-full h-auto object-cover rounded-2xl hover:scale-102 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {/* Visual metadata overlay */}
                    <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping inline-block" />
                      <span className="text-[9px] font-mono text-slate-300 font-bold uppercase tracking-wider">MÓDULO DE DISTRIBUIÇÃO GLP ATIVO</span>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <InteractiveAguiaMockup />
                </motion.div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* 6. SECTION: DIRECTIVES, CULTURE, MISSION, VISION, VALUES (Cultura e Diretrizes) */}
      <section className="py-24 relative overflow-hidden bg-[#020718]">
        {/* Lights */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#0028a0]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-extrabold tracking-widest text-[#38bdf8] uppercase">
              GOVERNANÇA & PILARES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Cultura e Diretrizes Corporativas
            </h2>
            <p className="text-sm text-slate-400 font-sans leading-relaxed">
              Três décadas de solidez, compromisso ético e evolução técnica contínua focada no sucesso corporativo dos nossos clientes.
            </p>
          </div>

          {/* Corporate banners - Cultura e Diretrizes */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-14 rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.15)] relative group bg-black/50 p-1"
          >
            <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96">
              <img 
                src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929829/WhatsApp_Image_2026-05-27_at_9.49.49_PM_apfd3e.jpg" 
                alt="Equipe Santa Cruz - Cultura e Diretrizes Corporativas" 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-102 transition-all duration-[2000ms] ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              
              {/* Highlight tag */}
              <div className="absolute bottom-5 left-5 right-5 sm:left-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <span className="text-[10px] sm:text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">Sede Central - Santa Cruz</span>
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display mt-0.5">Sólida Estrutura Corporativa a Nível Nacional</h3>
                </div>
                <div className="self-start sm:self-auto bg-blue-600/95 text-white text-[10px] font-mono font-bold tracking-widest uppercase px-4 py-2 rounded-full border border-white/10 shadow-lg">
                  CONFIDENCIALIDAdE & ÉTICA
                </div>
              </div>
            </div>
          </motion.div>

          <CompanyDirectives />

        </div>
      </section>

      {/* 7. SECTION: LEAD CAPTURE & CONVERSION (Formulário) */}
      <section id="contato" className="py-24 relative overflow-hidden bg-tech-grid border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Information Pillar (Left - 5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs font-mono font-extrabold tracking-widest text-brand-400 uppercase block">
                  CANAIS INSTITUCIONAIS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
                  Pronto para transformar sua gestão?
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed font-sans">
                  Preencha o formulário ao lado de demonstração experimental ou fale diretamente com um especialista e entenda mais detalhes das ferramentas de automação móvel do Águia.
                </p>
              </div>

              {/* Direct channels */}
              <div className="space-y-4">
                <div className="flex gap-4 items-start p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                  <div className="bg-brand-500/15 p-2.5 rounded-xl text-brand-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">Escritório Central</span>
                    <span className="text-xs sm:text-sm text-slate-200 block mt-1">Av. Osvaldo Cruz, 74, sala 913 – Boa Vista, Ed. Premier Center – Ilhéus – BA.</span>
                  </div>
                </div>

                <div className="flex gap-4 items-start p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                  <div className="bg-emerald-500/15 p-2.5 rounded-xl text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase font-mono tracking-wider font-semibold text-slate-400">Telefonia & Atendimento</span>
                    <span className="text-xs sm:text-sm text-slate-200 block mt-1">(73) 3234-9999 • contato@santacruztec.com.br</span>
                  </div>
                </div>
              </div>

              {/* Sede Corporativa Map Block / Mapa de Localização */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl relative group h-48 bg-slate-900">
                <iframe 
                  title="Localização Santa Cruz Tecnologia"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.424683054593!2d-39.0306161851214!3d-14.795123589679652!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x739ab42618db757%3A0xe54fb1d3fc13b4fd!2sEd.%20Premier%20Center!5e0!3m2!1spt-BR!2sbr!4v1716382900000!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                {/* Float tag */}
                <div className="absolute top-2 left-2 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10 text-[9px] font-mono font-bold tracking-wider text-brand-300 pointer-events-none">
                  ILHÉUS / BA – SEDE CORPORATIVA
                </div>
              </div>

              {/* Extra visual certification proof */}
              <div className="text-[10px] font-mono text-slate-500 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>LGPD COMPLIANT SECURITY PROTOCOL DETECTED</span>
              </div>
            </div>

            {/* Converting capturing form (Right - 7 cols) */}
            <div className="lg:col-span-7">
              <LeadForm />
            </div>

          </div>
        </div>
      </section>

      {/* 8. SECTION: FOOTER (Rodapé) */}
      <footer className="border-t border-white/5 bg-[#010515] py-12 relative z-10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-8 justify-between items-center bg-transparent">
            
            {/* Left metadata */}
            <div className="space-y-2 text-center md:text-left">
              <div className="flex items-center gap-3.5 justify-center md:justify-start">
                <div className="relative w-11 h-11 rounded-full overflow-hidden bg-slate-950/90 flex items-center justify-center p-1 border border-blue-500/35 shadow-lg animate-logo-aura">
                  <img 
                    src="https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779931956/WhatsApp_Image_2026-05-27_at_10.30.55_PM_fx7rxo.jpg" 
                    alt="Santa Cruz Logo" 
                    className="w-full h-full object-cover rounded-full relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  {/* Elegant metallic glass reflection sweep effect */}
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/35 to-transparent animate-logo-sweep pointer-events-none z-20 rounded-full" />
                </div>
                <span className="font-extrabold text-white tracking-widest font-display text-sm">
                  SANTA CRUZ TECNOLOGIA
                </span>
              </div>
              <p className="max-w-md font-sans leading-relaxed">
                Av. Osvaldo Cruz, 74, sala 913 – Boa Vista, Ed. Premier Center – Ilhéus – BA.
              </p>
            </div>

            {/* Right copyright notice */}
            <div className="text-center md:text-right space-y-1 bg-transparent">
              <p className="font-sans">
                &copy; 2025-2026 Santa Cruz Tecnologia. Todos os direitos reservados.
              </p>
              <p className="opacity-70 font-sans">
                Desenvolvido por <span className="text-slate-300 font-semibold">Conect Studios</span>.
              </p>
            </div>

          </div>
        </div>
      </footer>

      {/* Floating bright green pulsing WhatsApp demonstration button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-50 group pointer-events-auto"
      >
        <button
          onClick={() => window.open("https://wa.me/5573999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20uma%20demonstra%C3%A7%C3%A3o%2520experimental%20do%20Sistema%20%C3%81guia%20ERP.", "_blank")}
          title="Fale conosco no WhatsApp"
          className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-emerald-400/20 cursor-pointer animate-green-pulse text-xs tracking-wider uppercase font-sans"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.008c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span className="hidden sm:inline">Demonstração Águia</span>
          <span className="inline sm:hidden">Demonstração</span>
        </button>
      </motion.div>
    </div>
  );
}
