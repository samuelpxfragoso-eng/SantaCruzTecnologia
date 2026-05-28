import { motion } from "motion/react";
import { 
  Target, 
  Eye, 
  Heart, 
  Award,
  ArrowUpRight 
} from "lucide-react";

export function CompanyDirectives() {
  const items = [
    {
      icon: Target,
      title: "Missão",
      text: "Criar soluções de software inteligentes que simplifiquem a rotina, elevem a eficiência e impulsionem o crescimento sustentável de empresas com tecnologia robusta, segura e escalável.",
      accent: "from-blue-500 to-indigo-500",
      textColor: "text-blue-400"
    },
    {
      icon: Eye,
      title: "Visão",
      text: "Ser reconhecida nacionalmente como referência máxima em sistemas de ERP para distribuidores e revendas, entregando inovação ágil, estabilidade absoluta de sistema e suporte premium de excelência.",
      accent: "from-indigo-500 to-purple-500",
      textColor: "text-indigo-400"
    },
    {
      icon: Heart,
      title: "Valores",
      text: "Compromisso integral com o cliente, ética transparente, inovação tecnológica, altíssima qualidade de desenvolvimento de software e obsessão por gerar resultados reais e mensuráveis.",
      accent: "from-emerald-500 to-teal-500",
      textColor: "text-emerald-400"
    },
    {
      icon: Award,
      title: "Objetivo",
      text: "Expandir continuamente nossa presença nacional, simplificar fluxos operacionais de gestão fiscal e de logística no país e consolidar a liderança consolidada em ERP especializado.",
      accent: "from-cyan-500 to-sky-500",
      textColor: "text-cyan-400"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group glass card-glow p-6 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-5">
                {/* Visual elegant Icon Indicator */}
                <div className={`p-3 rounded-xl bg-white/5 border border-white/10 group-hover:bg-gradient-to-tr ${item.accent} group-hover:text-slate-950 transition-all text-slate-300`}>
                  <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                </div>
                <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-400">
                  INSTITUCIONAL 0{index + 1}
                </span>
              </div>

               <h4 className="text-lg font-bold text-white tracking-tight font-display mb-3">
                {item.title}
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed font-sans group-hover:text-slate-300 transition-colors">
                {item.text}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500 group-hover:text-slate-300">
              <span>Sólido & Seguro</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
