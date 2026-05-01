import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, MessageSquare, Briefcase, Zap, Check } from "lucide-react";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  };
}

const services = [
  "Stratégie de marque",
  "SEO & Référencement",
  "Réseaux sociaux",
  "Publicité payante",
  "Marketing de contenu",
  "Design & UX",
  "Analytics & Data",
  "Growth Marketing",
  "Autre",
];

const budgets = [
  "Moins de 2 000€/mois",
  "2 000€ – 5 000€/mois",
  "5 000€ – 10 000€/mois",
  "10 000€ – 20 000€/mois",
  "Plus de 20 000€/mois",
];

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "contact@sparkline-creative-agency.com",
    href: "mailto:contact@sparkline-creative-agency.com",
    color: "#F5A623",
  },
];

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleServiceSelect = (service: string) => {
    setFormData((prev) => ({ ...prev, service }));
  };

  const handleBudgetSelect = (budget: string) => {
    setFormData((prev) => ({ ...prev, budget }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const inputStyle = {
    backgroundColor: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "white",
    borderRadius: "0.75rem",
    padding: "0.75rem 1rem",
    width: "100%",
    outline: "none",
    fontSize: "0.875rem",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ backgroundColor: "#060F1C" }}>
      {/* Hero */}
      <section
        className="pt-36 pb-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #060F1C 0%, #0B1A2E 100%)" }}
      >
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #F5A623, transparent)" }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "#F5A623" }}
          >
            Parlons de votre projet
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.15 }}
          >
            Démarrons quelque chose{" "}
            <span style={{ color: "#F5A623" }}>d'exceptionnel</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Décrivez-nous votre projet, vos ambitions et votre budget. Nous vous répondrons sous 72h avec une proposition personnalisée.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <motion.div {...fadeUp()} className="flex flex-col gap-5">
              <div>
                <h2 className="text-white mb-2" style={{ fontSize: "1.5rem", fontWeight: 800 }}>
                  Nous contacter
                </h2>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  Notre équipe est disponible pour répondre à toutes vos questions.
                </p>
              </div>

              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start gap-4 p-5 rounded-2xl transition-all duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${info.color}20` }}
                  >
                    <info.icon size={18} style={{ color: info.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-medium mb-0.5" style={{ color: "rgba(255,255,255,0.4)" }}>
                      {info.label}
                    </p>
                    <p className="text-sm" style={{ color: "rgba(255,255,255,0.8)" }}>
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}

              {/* Why us */}
              <div
                className="p-5 rounded-2xl mt-2"
                style={{ backgroundColor: "rgba(245,166,35,0.07)", border: "1px solid rgba(245,166,35,0.2)" }}
              >
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <Zap size={15} style={{ color: "#F5A623" }} />
                  Pourquoi Sparkline ?
                </h4>
                <ul className="flex flex-col gap-2">
                  {[
                    "Réponse en moins de 72h",
                    "Audit gratuit offert",
                    "Équipe dédiée à votre projet",
                    "Résultats mesurables et garantis",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>
                      <Check size={12} style={{ color: "#F5A623", flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div {...fadeUp(0.15)} className="lg:col-span-2">
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center text-center py-16 px-8 rounded-3xl h-full"
                  style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(245,166,35,0.3)" }}
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ background: "linear-gradient(135deg, #F5A623, #E8920A)", boxShadow: "0 12px 30px rgba(245,166,35,0.4)" }}
                  >
                    <Check size={32} style={{ color: "#0B1A2E" }} />
                  </div>
                  <h3 className="text-white mb-3" style={{ fontSize: "1.75rem", fontWeight: 800 }}>
                    Message envoyé !
                  </h3>
                  <p className="text-base" style={{ color: "rgba(255,255,255,0.6)" }}>
                    Merci pour votre message. Notre équipe va analyser votre projet et vous recontactera sous 72h avec une proposition personnalisée.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-8 rounded-3xl"
                  style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <h3 className="text-white mb-6" style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                    Décrivez votre projet
                  </h3>

                  {/* Name + Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Marie Dupont"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#F5A623")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                        Entreprise
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Votre entreprise"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#F5A623")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="marie@entreprise.fr"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#F5A623")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+33 6 12 34 56 78"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderColor = "#F5A623")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div className="mb-5">
                    <label className="block text-xs font-medium mb-2" style={{ color: "rgba(255,255,255,0.55)" }}>
                      <MessageSquare size={12} className="inline mr-1" />
                      Service recherché
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => handleServiceSelect(s)}
                          className="px-3 py-1.5 rounded-full text-xs transition-all duration-200"
                          style={{
                            backgroundColor: formData.service === s ? "#F5A623" : "rgba(255,255,255,0.07)",
                            color: formData.service === s ? "#0B1A2E" : "rgba(255,255,255,0.6)",
                            border: formData.service === s ? "none" : "1px solid rgba(255,255,255,0.1)",
                            fontWeight: formData.service === s ? 600 : 400,
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="mb-5">
                    <label className="block text-xs font-medium mb-2" style={{ color: "rgba(255,255,255,0.55)" }}>
                      <Briefcase size={12} className="inline mr-1" />
                      Budget mensuel envisagé
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => handleBudgetSelect(b)}
                          className="px-3 py-1.5 rounded-full text-xs transition-all duration-200"
                          style={{
                            backgroundColor: formData.budget === b ? "#F5A623" : "rgba(255,255,255,0.07)",
                            color: formData.budget === b ? "#0B1A2E" : "rgba(255,255,255,0.6)",
                            border: formData.budget === b ? "none" : "1px solid rgba(255,255,255,0.1)",
                            fontWeight: formData.budget === b ? 600 : 400,
                          }}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label className="block text-xs font-medium mb-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                      Décrivez votre projet *
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Parlez-nous de votre marque, vos objectifs, vos défis actuels..."
                      style={{ ...inputStyle, resize: "vertical" }}
                      onFocus={(e) => (e.target.style.borderColor = "#F5A623")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01] disabled:opacity-70 disabled:cursor-not-allowed"
                    style={{
                      background: "linear-gradient(135deg, #F5A623, #E8920A)",
                      color: "#0B1A2E",
                      boxShadow: "0 8px 24px rgba(245,166,35,0.35)",
                    }}
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer ma demande <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs mt-3" style={{ color: "rgba(255,255,255,0.35)" }}>
                    Vos données sont protégées et ne seront jamais partagées.
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}