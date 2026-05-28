import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Check, 
  HelpCircle, 
  AlertCircle, 
  User, 
  Mail, 
  Phone, 
  MessageSquare, 
  Sparkles,
  CalendarCheck
} from "lucide-react";

export function LeadForm() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
    captchaInput: "",
  });

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Form sanitization / validation
    if (!formData.nome.trim() || !formData.email.trim() || !formData.telefone.trim()) {
      setErrorMsg("Por favor, preencha todos os campos obrigatórios (*).");
      return;
    }

    // Basic anti-spam validation (26 + 14 = 40)
    const normalizedCaptcha = formData.captchaInput.trim();
    if (normalizedCaptcha !== "40") {
      setErrorMsg("O resultado da validação anti-spam está incorreto. Tente novamente.");
      return;
    }

    // Simulate submission loading
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      // Reset form
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        mensagem: "",
        captchaInput: "",
      });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div id="lead-form" className="w-full max-w-2xl mx-auto glass rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
      {/* Visual background lights */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-2xl sm:text-3xl font-bold text-white text-center tracking-tight font-display mb-2">
        Solicitar uma Demonstração Gratuita
      </h3>
      <p className="text-sm text-slate-400 text-center max-w-md mx-auto mb-8 font-sans">
        Fale com um especialista e veja o Sistema Águia e nosso ecossistema ERP funcionando ao vivo.
      </p>

      <AnimatePresence mode="wait">
        {!success ? (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onSubmit={handleSubmit}
            className="space-y-5 relative z-10"
          >
            {/* Field: Name */}
            <div>
              <label htmlFor="nome" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Nome Completo <span className="text-brand-400">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="nome"
                  id="nome"
                  required
                  value={formData.nome}
                  onChange={handleInputChange}
                  placeholder="Seu nome ou nome da empresa"
                  className="w-full pl-10 pr-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] text-slate-200 placeholder-slate-500 rounded-xl border border-white/10 focus:border-brand-500 outline-none transition-all text-sm font-sans"
                />
              </div>
            </div>

            {/* Grid for Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  E-mail Corporativo <span className="text-brand-400">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-4 h-4 text-slate-500" />
                  </span>
                  <input
                     type="email"
                     name="email"
                     id="email"
                     required
                     value={formData.email}
                     onChange={handleInputChange}
                     placeholder="exemplo@suaempresa.com"
                     className="w-full pl-10 pr-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] text-slate-200 placeholder-slate-500 rounded-xl border border-white/10 focus:border-brand-500 outline-none transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="telefone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  WhatsApp / Celular <span className="text-brand-400">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Phone className="w-4 h-4 text-slate-500" />
                  </span>
                  <input
                    type="tel"
                    name="telefone"
                    id="telefone"
                    required
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="(73) 99999-9999"
                    className="w-full pl-10 pr-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] text-slate-200 placeholder-slate-500 rounded-xl border border-white/10 focus:border-brand-500 outline-none transition-all text-sm font-sans"
                  />
                </div>
              </div>
            </div>

            {/* Field: Message */}
            <div>
              <label htmlFor="mensagem" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Conte-nos sobre sua necessidade (Opcional)
              </label>
              <div className="relative">
                <span className="absolute top-3.5 left-3.5 text-slate-500">
                  <MessageSquare className="w-4 h-4" />
                </span>
                <textarea
                  name="mensagem"
                  id="mensagem"
                  rows={3}
                  value={formData.mensagem}
                  onChange={handleInputChange}
                  placeholder="Quantas filiais? Qual seu maior desafio operacional hoje?"
                  className="w-full pl-10 pr-4 py-3 bg-white/[0.02] hover:bg-white/[0.04] focus:bg-white/[0.06] text-slate-200 placeholder-slate-500 rounded-xl border border-white/10 focus:border-brand-500 outline-none transition-all text-sm font-sans resize-none"
                />
              </div>
            </div>

            {/* Anti-Spam Validation */}
            <div className="p-4 bg-white/[0.01] rounded-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-5 h-5 text-brand-500 shrink-0" />
                <div>
                  <span className="block text-xs font-bold text-slate-300 uppercase tracking-wider">Verificação Humana</span>
                  <span className="text-[11px] text-slate-400">Resolva a equação de segurança: <span className="text-brand-500 font-bold font-mono text-xs">26 + 14 = ?</span></span>
                </div>
              </div>
              
              <input
                type="text"
                name="captchaInput"
                required
                value={formData.captchaInput}
                onChange={handleInputChange}
                placeholder="Resposta"
                className="w-24 px-3 py-2 text-center bg-black/60 border border-white/10 focus:border-brand-500 outline-none text-slate-100 font-mono font-bold rounded-lg text-sm"
              />
            </div>

            {/* Error alerts */}
            {errorMsg && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-xl flex items-center gap-2.5 text-rose-400 text-xs"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            {/* Submit button - High contrast premium pill button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full relative py-4 bg-white hover:scale-102 hover:bg-slate-100 text-black font-extrabold rounded-full shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer text-xs tracking-wider uppercase disabled:opacity-50"
            >
              {loading ? (
                <>
                  <span className="w-5 h-5 rounded-full border-2 border-black/30 border-t-black animate-spin" />
                  <span>PROCESSANDO...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-600 animate-pulse" />
                  <span>Solicitar Demonstração</span>
                  <Send className="w-4 h-4 ml-1" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8 space-y-6 relative z-10"
          >
            <div className="w-16 h-16 bg-emerald-500/10 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
              <Check className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-xl font-bold text-white tracking-tight">Obrigado! Solicitação enviada.</h4>
              <p className="text-sm text-slate-400 mt-2 max-w-sm mx-auto">
                Registramos seu interesse em nosso sistema de alta performance. Um engenheiro de soluções da Santa Cruz entrará em contato em menos de 24 horas úteis.
              </p>
            </div>

            <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl max-w-sm mx-auto text-left flex gap-3.5">
              <CalendarCheck className="w-6 h-6 text-brand-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-xs font-bold text-slate-300 uppercase tracking-widest">Atendimento Dedicado</span>
                <span className="text-[11px] text-slate-400 mt-0.5 block">Separamos um horário experimental de teste gratuito para sua revendedora ou distribuidora de GLP.</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSuccess(false)}
              className="text-xs text-brand-400 hover:text-brand-300 underline uppercase tracking-wider transition-colors font-semibold"
            >
              Enviar outra solicitação
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
