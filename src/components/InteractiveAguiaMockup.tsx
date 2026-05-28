import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Map, 
  TrendingUp, 
  Gauge, 
  Smartphone, 
  Flame, 
  Route, 
  Truck, 
  DollarSign, 
  Users, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Percent
} from "lucide-react";

export function InteractiveAguiaMockup() {
  const [activeTab, setActiveTab] = useState<"delivery" | "stock" | "sales">("delivery");
  const [liveOrders, setLiveOrders] = useState([
    { id: 1045, client: "Ana Silveira (Centro)", status: "Entregando", route: "Rota Norte", time: "5 min" },
    { id: 1046, client: "César Albuquerque (Boa Vista)", status: "Novo Pedido", route: "Rota Leste", time: "Pendente" },
    { id: 1047, client: "Supermercado Ilhéus", status: "Concluído", route: "Rota Sul", time: "Entregue" },
  ]);

  // Simulate real-time updates for feeling of active system
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveOrders(prev => {
        return prev.map((order, idx) => {
          if (idx === 1 && order.status === "Novo Pedido") {
            return { ...order, status: "Roteirizado", time: "18 min" };
          }
          if (idx === 0 && order.status === "Entregando") {
            return { ...order, status: "Concluído", time: "Entregue" };
          }
          return order;
        });
      });
    }, 8000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-brand-950/40 rounded-3xl border border-white/10 overflow-hidden shadow-2xl relative">
      {/* Decorative Blur Ambient light behind */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Ribbon Bar Mockup Header - Apple Style mac window */}
      <div className="bg-slate-900/40 border-b border-white/5 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* MacOS Style Buttons */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex gap-1.5 mr-4">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/5 text-[11px] font-mono text-brand-100 tracking-wider">
            <Flame className="w-3.5 h-3.5 text-brand-500 animate-pulse" />
            SISTEMA_AGUIA_V3.8.LIVE
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 w-full sm:w-auto overflow-x-auto">
          <button
            onClick={() => setActiveTab("delivery")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "delivery"
                ? "bg-brand-500 text-white shadow-lg"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Route className="w-3.5 h-3.5" />
            Monitor de Rotas & Entregadores
          </button>
          
          <button
            onClick={() => setActiveTab("stock")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "stock"
                ? "bg-brand-500 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            Estoque Inteligente (GLP)
          </button>

          <button
            onClick={() => setActiveTab("sales")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "sales"
                ? "bg-brand-500 text-white shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Visão Comercial
          </button>
        </div>
      </div>

      {/* Workspace Display Area */}
      <div className="p-4 sm:p-8 min-h-[380px] bg-slate-950/25">
        <AnimatePresence mode="wait">
          {activeTab === "delivery" && (
            <motion.div
              key="delivery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Virtual Delivery Map Simulation (Left - 7 cols) */}
              <div className="lg:col-span-7 bg-slate-900/50 rounded-2xl border border-white/5 p-4 flex flex-col relative overflow-hidden h-72">
                <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center justify-between">
                  <span>🗺️ LOGÍSTICA DE DEPÓSITO (ILHÉUS/BA)</span>
                  <span className="text-[10px] text-brand-500 flex items-center gap-1.5 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    ATUALIZANDO ROTAS
                  </span>
                </div>

                {/* Cyberpunk Map Blueprint */}
                <div className="flex-1 relative bg-[#020718] rounded-xl border border-white/5 flex items-center justify-center p-2">
                  <svg className="absolute inset-0 w-full h-full opacity-35" xmlns="http://www.w3.org/2000/svg">
                    {/* Grid Pattern */}
                    <defs>
                      <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(10, 70, 228, 0.12)" strokeWidth="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    {/* Simulated Map Road Networks */}
                    <path d="M 20 40 Q 150 180 320 60 T 500 240" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
                    <path d="M 80 10 L 150 250 L 410 40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                    <path d="M 120 220 Q 300 120 480 80" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
                    
                    {/* Optimized Route Line (highlighted blue) */}
                    <path d="M 20 40 Q 150 180 320 60" fill="none" stroke="#0a46e4" strokeWidth="3" className="dash-animation" />
                  </svg>

                  {/* Icon representations / dynamic pins of agents */}
                  <motion.div 
                    animate={{ x: [0, 80, 150, 120, 0], y: [0, 50, 40, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    className="absolute top-20 left-12 flex flex-col items-center cursor-pointer"
                  >
                    <div className="bg-brand-500 text-white rounded-full p-1.5 shadow-lg border border-white/20">
                      <Truck className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[9px] bg-slate-950/80 text-brand-100 px-1.5 py-0.5 rounded border border-white/15 mt-1 font-mono">
                      Carlos (MOTO)
                    </span>
                  </motion.div>

                  <motion.div 
                    animate={{ x: [120, 200, 180, 120], y: [60, -20, 20, 60] }}
                    transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                    className="absolute bottom-24 right-40 flex flex-col items-center cursor-pointer"
                  >
                    <div className="bg-cyan-500 text-slate-950 rounded-full p-1.5 shadow-lg border border-white/20">
                      <Truck className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[9px] bg-slate-950/80 text-cyan-200 px-1.5 py-0.5 rounded border border-white/15 mt-1 font-mono">
                      Marcos (CAMINHÃO)
                    </span>
                  </motion.div>

                  {/* Deposit Icon PIN */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                    <div className="bg-white/95 text-brand-950 rounded-xl p-2.5 shadow-2xl border-2 border-brand-500 animate-pulse">
                      <Flame className="w-5 h-5 text-brand-500" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-white bg-brand-500 px-2 py-0.5 rounded-full mt-1.5 shadow-md">
                      DEPÓSITO SEDE
                    </span>
                  </div>

                  {/* Route details banner */}
                  <div className="absolute bottom-3 left-3 bg-slate-950/90 border border-white/10 rounded-lg p-2 flex items-center gap-3">
                    <div className="p-1 px-2 rounded bg-brand-500/20 text-brand-400 text-[10px] font-mono font-bold">
                      ROTA_OTIMIZADA
                    </div>
                    <span className="text-[10px] text-slate-300 font-medium">Economia estimada: -18% Km</span>
                  </div>
                </div>
              </div>

              {/* Delivery Orders list & telemetry (Right - 5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="bg-slate-900/40 rounded-2xl border border-white/5 p-4 flex-1">
                  <h4 className="text-xs font-semibold text-slate-300 mb-3 flex items-center justify-between">
                    <span>📑 PEDIDOS EM TEMPO REAL</span>
                    <span className="text-[10px] font-mono text-slate-500">PAINEL MÓVEL AUTORIZADO</span>
                  </h4>

                  <div className="space-y-2.5">
                    {liveOrders.map(order => (
                      <div key={order.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            order.status === "Concluído" ? "bg-emerald-500/10 text-emerald-400" : 
                            order.status === "Entregando" ? "bg-brand-500/10 text-brand-400" : "bg-amber-500/10 text-amber-400"
                          }`}>
                            <Smartphone className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-200">{order.client}</p>
                            <p className="text-[10px] text-slate-400 font-mono">GLP P13 • Pedido #{order.id}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-mono font-medium ${
                            order.status === "Concluído" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : 
                            order.status === "Entregando" ? "bg-brand-500/10 text-brand-400 border border-brand-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                          }`}>
                            {order.status}
                          </span>
                          <p className="text-[9px] text-slate-500 mt-1">{order.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Smartphone integration CTA */}
                <div className="p-4 bg-white/[0.02] rounded-2xl border border-white/5 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/25 flex items-center justify-center text-brand-300">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">NFC-e Móvel via Smartphone</h5>
                    <p className="text-[10px] text-slate-400 mt-0.5">O entregador emite a nota direto do celular no ato do recebimento.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "stock" && (
            <motion.div
              key="stock"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {/* Depletion cylinder visualizers */}
              <div className="bg-slate-900/40 rounded-2xl border border-white/5 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-sm font-semibold text-slate-200">Gás Doméstico P-13</h4>
                    <span className="text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2 py-0.5 rounded-full">Giro Alto</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-6 font-sans">Ideal para condomínios e residências. Alta demanda no início do mês.</p>
                </div>

                {/* Cylinder Graphic */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-28 border border-white/10 rounded-2xl relative bg-slate-950 overflow-hidden flex items-end">
                    <motion.div 
                      initial={{ height: 0 }} 
                      animate={{ height: "68%" }} 
                      className="w-full bg-gradient-to-t from-brand-700 to-brand-500 rounded-b-xl relative"
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                      <motion.div 
                        animate={{ opacity: [0.3, 0.7, 0.3], scaleY: [1, 1.2, 1] }} 
                        transition={{ repeat: Infinity, duration: 4 }}
                        className="absolute inset-x-0 top-0 h-3 bg-brand-100/30 blur-sm"
                      />
                    </motion.div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">ESTOQUE ATUAL</span>
                    <span className="text-2xl font-bold font-mono text-slate-100">68%</span>
                    <span className="text-[10px] text-emerald-400 block mt-1">✓ Suficiente para +12 dias</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/40 rounded-2xl border border-white/5 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-sm font-semibold text-slate-200">Gás Comercial P-45</h4>
                    <span className="text-[10px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">Corporativo</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-6 font-sans">Ideal para restaurantes, padarias, lavanderias e indústrias de Ilhéus.</p>
                </div>

                {/* Cylinder Graphic */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-28 border border-white/10 rounded-2xl relative bg-slate-950 overflow-hidden flex items-end">
                    <motion.div 
                      initial={{ height: 0 }} 
                      animate={{ height: "35%" }} 
                      className="w-full bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-b-xl relative"
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                      <div className="absolute inset-x-0 top-0 h-3 bg-cyan-200/40 blur-sm" />
                    </motion.div>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">ESTOQUE ATUAL</span>
                    <span className="text-2xl font-bold font-mono text-red-400">35%</span>
                    <span className="text-[10px] text-red-400 block mt-1">⚠️ Reposição sugerida</span>
                  </div>
                </div>
              </div>

              {/* Prediction module */}
              <div className="bg-slate-900/50 rounded-2xl border border-brand-500/20 p-5 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 bg-slate-900 border-l border-b border-brand-500/10 text-brand-400 rounded-bl-xl font-mono text-[9px] font-semibold">
                  MÓDULO IA ÁGUIA PREVÊ
                </div>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-1 font-mono">Previsão Inteligente</h4>
                  <h3 className="text-sm font-bold text-slate-100">Tendência de Demanda</h3>
                  <p className="text-xs text-slate-400 mt-2">Cruzando dados de frio corporativo, frentes frias, e sazonalidade de restaurantes.</p>
                </div>

                <div className="space-y-3 bg-brand-950/60 p-3 rounded-lg border border-brand-500/10">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Pico de Demanda Próximo:</span>
                    <span className="text-xs font-bold text-brand-300 font-mono">+14% (Feriado)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Data de Reposição Ótima:</span>
                    <span className="text-xs font-semibold text-emerald-400 font-mono">03 de Junho</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-300">Volume Recomendado:</span>
                    <span className="text-xs font-semibold text-cyan-400 font-mono">150 unid. P-45</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "sales" && (
            <motion.div
              key="sales"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              {/* Financial chart representation */}
              <div className="md:col-span-8 bg-slate-900/40 rounded-2xl border border-white/5 p-5">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">RELATÓRIO DRE CONSOLIDADO</h4>
                    <span className="text-sm font-bold text-slate-100 mt-1 block">Margem e Giro Integrado</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/5 rounded text-[10px] font-medium text-slate-300">Estadual</span>
                    <span className="px-2 py-1 bg-brand-500/20 text-brand-300 rounded text-[10px] font-bold">Multifilial</span>
                  </div>
                </div>

                {/* Vector Bar Chart representing 6 months of metrics */}
                <div className="h-44 flex items-end justify-between gap-3 px-2 pt-4 relative">
                  {/* Grid horizon guidelines */}
                  <div className="absolute inset-x-0 top-1/4 border-t border-white/5" />
                  <div className="absolute inset-x-0 top-2/4 border-t border-white/5" />
                  <div className="absolute inset-x-0 top-3/4 border-t border-white/5" />

                  {/* Month 1 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer z-10">
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white transition-colors">R$45k</span>
                    <div className="w-full bg-[#0d1c44] group-hover:bg-[#1a3375] rounded-t-md h-16 transition-all relative">
                      <div className="absolute bottom-0 inset-x-0 bg-brand-500 h-[65%] rounded-t-md" />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">Jan</span>
                  </div>

                  {/* Month 2 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer z-10">
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white transition-colors">R$52k</span>
                    <div className="w-full bg-[#0d1c44] group-hover:bg-[#1a3375] rounded-t-md h-20 transition-all relative">
                      <div className="absolute bottom-0 inset-x-0 bg-brand-500 h-[70%] rounded-t-md" />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">Fev</span>
                  </div>

                  {/* Month 3 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer z-10">
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white transition-colors">R$61k</span>
                    <div className="w-full bg-[#0d1c44] group-hover:bg-[#1a3375] rounded-t-md h-24 transition-all relative">
                      <div className="absolute bottom-0 inset-x-0 bg-brand-500 h-[80%] rounded-t-md" />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">Mar</span>
                  </div>

                  {/* Month 4 */}
                  <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer z-10">
                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-white transition-colors">R$59k</span>
                    <div className="w-full bg-[#0d1c44] group-hover:bg-[#1a3375] rounded-t-md h-22 transition-all relative">
                      <div className="absolute bottom-0 inset-x-0 bg-brand-500 h-[75%] rounded-t-md" />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500">Abr</span>
                  </div>

                  {/* Month 5 (Current active mockup month) */}
                  <div className="flex-1 flex flex-col items-center gap-2 group cursor-pointer z-10">
                    <span className="text-[10px] font-mono text-brand-300 font-bold">R$73k</span>
                    <div className="w-full bg-brand-900/50 rounded-t-md h-32 transition-all relative border-t-2 border-cyan-400">
                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-700 to-cyan-500 h-[85%] rounded-t-sm" />
                    </div>
                    <span className="text-[11px] font-bold text-brand-300">Maio</span>
                  </div>
                </div>
              </div>

              {/* Instant performance indicators */}
              <div className="md:col-span-4 flex flex-col justify-between gap-4">
                <div className="bg-gradient-to-br from-brand-900/40 to-slate-900/50 rounded-2xl border border-white/5 p-5 flex-1 relative overflow-hidden">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">FECHAMENTO CONSOLIDADO</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  </div>
                  
                  <div className="text-3xl font-bold font-mono text-white mb-2">R$ 73.140,50</div>
                  <p className="text-xs text-slate-300 flex items-center gap-1">
                    <span className="text-xs font-bold text-emerald-400">▲ +12.4%</span>
                    <span>este mês vs. abril</span>
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Inadimplência</span>
                      <span className="font-mono text-emerald-400">0.9% (Controlada)</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>Ticket Médio GLP</span>
                      <span className="font-mono text-slate-200">R$ 114,80</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mockup footer interactive indicators */}
      <div className="bg-slate-900/25 border-t border-white/5 px-6 py-4 flex flex-col md:flex-row gap-4 justify-between items-center text-xs text-slate-400">
        <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Criptografia Segura</span>
          <span className="flex items-center gap-1.5"><Percent className="w-4 h-4 text-brand-400" /> Homologado SEFAZ</span>
          <span className="flex items-center gap-1.5 font-mono text-slate-500">PING: 14ms</span>
        </div>
        <div className="text-brand-300 font-semibold cursor-pointer hover:underline flex items-center gap-1" onClick={() => {
          const el = document.getElementById("lead-form");
          el?.scrollIntoView({ behavior: 'smooth' });
        }}>
          Solicitar Demonstração Rápida <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
