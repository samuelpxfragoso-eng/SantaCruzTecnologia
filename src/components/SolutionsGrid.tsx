import { motion } from "motion/react";
import { 
  TrendingUp, 
  Wallet, 
  Package, 
  Receipt, 
  Navigation,
  Bot
} from "lucide-react";

export function SolutionsGrid() {
  const solutions = [
    {
      icon: TrendingUp,
      title: "Comercial & Vendas",
      description: "Antecipe demandas com previsões inteligentes de pedidos e visualize oportunidades de faturamento com mapa de calor interativo por região.",
      color: "from-blue-500/10 to-brand-500/20",
      accent: "text-blue-400",
      border: "hover:border-blue-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929828/WhatsApp_Image_2026-05-27_at_9.46.17_PM_2_drxdka.jpg"
    },
    {
      icon: Wallet,
      title: "Financeiro Integrado",
      description: "Tenha controle total com fechamento diário, fluxo de caixa automatizado e relatórios DRE. Gerencie contas a pagar e a receber com máxima rastreabilidade.",
      color: "from-emerald-500/10 to-teal-500/20",
      accent: "text-emerald-400",
      border: "hover:border-emerald-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929715/WhatsApp_Image_2026-05-27_at_9.46.17_PM_3_z9upjw.jpg"
    },
    {
      icon: Package,
      title: "Gestão de Estoque",
      description: "Controle cirúrgico por movimentação de depósitos e giro de mercadorias. Administre compras e cargas em comodato com agilidade operacional.",
      color: "from-indigo-500/10 to-purple-500/20",
      accent: "text-indigo-400",
      border: "hover:border-indigo-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779930701/WhatsApp_Image_2026-05-27_at_10.11.03_PM_zpbr5k.jpg"
    },
    {
      icon: Receipt,
      title: "Gestão Fiscal",
      description: "Emita notas fiscais eletrônicas (NFC-e e NF-e) diretamente pelo smartphone do entregador, garantindo segurança jurídica e sincronia fiscal total.",
      color: "from-amber-500/10 to-orange-500/20",
      accent: "text-amber-400",
      border: "hover:border-amber-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929829/WhatsApp_Image_2026-05-27_at_9.46.17_PM_1_eeznke.jpg"
    },
    {
      icon: Navigation,
      title: "Logística Inteligente",
      description: "Roteirize entregas com economia e precisão técnica. Monitore os entregadores no mapa em tempo real e reduza drasticamente os tempos de espera.",
      color: "from-cyan-500/10 to-teal-500/20",
      accent: "text-cyan-400",
      border: "hover:border-cyan-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929829/WhatsApp_Image_2026-05-27_at_9.46.17_PM_vdz0gs.jpg"
    },
    {
      icon: Bot,
      title: "Atendente com Inteligência Artificial",
      description: "Automação total de conversas e recebimento de pedidos diretamente pelo WhatsApp. Responda clientes instantaneamente e registre pedidos 24 horas por dia sem precisar digitar manualmente.",
      color: "from-purple-500/10 to-fuchsia-500/20",
      accent: "text-purple-400",
      border: "hover:border-purple-500/45",
      image: "https://res.cloudinary.com/dd5y5e0q7/image/upload/v1779929829/WhatsApp_Image_2026-05-27_at_9.48.22_PM_vv1uj2.jpg"
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
      {solutions.map((sol, index) => {
        const IconComponent = sol.icon;

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group glass card-glow p-6 rounded-3xl relative overflow-hidden transition-all duration-300"
          >
            {/* Ambient Background Gradient Glow on Hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${sol.color} opacity-0 group-hover:opacity-40 transition-opacity duration-300`} />
            
            {/* Top decorative micro line */}
            <div className="absolute top-0 left-0 w-12 h-[2px] bg-brand-500 rounded-r group-hover:w-full transition-all duration-500" />

            <div className="relative z-10 flex flex-col justify-between h-full">
              {/* Icon slot with premium glassy backing */}
              <div className="mb-4 flex items-center justify-between">
                <div className={`p-3 rounded-xl bg-white/5 border border-white/15 ${sol.accent} group-hover:scale-110 group-hover:bg-white/10 transition-all duration-300 shadow-md`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                
                <span className="text-[10px] font-mono text-slate-500 tracking-wider font-bold">
                  MÓDULO ERP #{index + 1}
                </span>
              </div>

              {/* Module Screen Preview Image */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden mb-5 border border-white/5 bg-slate-950/40 group-hover:border-white/15 transition-all">
                <img 
                  src={sol.image} 
                  alt={sol.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-lg font-bold text-slate-100 tracking-tight font-display mb-2 group-hover:text-white transition-colors">
                  {sol.title}
                </h3>
                <p className="text-xs text-slate-450 font-sans leading-relaxed group-hover:text-slate-300 transition-colors">
                  {sol.description}
                </p>
              </div>

              {/* Action indicator link */}
              <div className="mt-5 flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-wider font-semibold text-slate-500 group-hover:text-white transition-all cursor-pointer">
                <span>Rastreabilidade e Controle</span>
                <span className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
