import { Link } from "react-router";
import { ArrowRight, TrendingUp, Palette, Search, Share2, BarChart3, Megaphone, Star, Quote, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { EntitiesSection } from "../components/EntitiesSection";
import { ScrollStar } from "../components/ScrollStar";

const heroImg = "https://images.unsplash.com/photo-1758873268631-fa944fc5cad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjcmVhdGl2ZSUyMGFnZW5jeSUyMHRlYW0lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzczMzgwNzU2fDA&ixlib=rb-4.1.0&q=80&w=1080";
const aboutImg = "https://images.unsplash.com/photo-1770876577940-297a5b6f31b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwc3RyYXRlZ3klMjBtZWV0aW5nfGVufDF8fHx8MTc3MzQ0MTExNHww&ixlib=rb-4.1.0&q=80&w=1080";

const services = [
  {
    icon: Palette,
    title: "Stratégie de marque",
    description: "Nous construisons une identité de marque cohérente et mémorable qui résonne avec votre audience cible.",
    color: "#F5A623",
  },
  {
    icon: Search,
    title: "SEO & Référencement",
    description: "Optimisez votre visibilité sur les moteurs de recherche et attirez un trafic qualifié naturellement.",
    color: "#4A90D9",
  },
  {
    icon: Share2,
    title: "Réseaux sociaux",
    description: "Des stratégies social media percutantes qui engagent votre communauté et renforcent votre présence.",
    color: "#7B5EA7",
  },
  {
    icon: BarChart3,
    title: "Analytics & Data",
    description: "Transformez vos données en insights actionnables pour piloter votre croissance avec précision.",
    color: "#2ECC71",
  },
  {
    icon: Megaphone,
    title: "Publicité payante",
    description: "Campagnes Google Ads et Meta Ads optimisées pour maximiser votre ROI à chaque euro investi.",
    color: "#E74C3C",
  },
  {
    icon: TrendingUp,
    title: "Growth Marketing",
    description: "Stratégies de croissance data-driven pour accélérer l'acquisition et la rétention de vos clients.",
    color: "#F5A623",
  },
];

const stats = [
  { value: "150+", label: "Clients satisfaits" },
  { value: "7 ans", label: "D'expérience" },
  { value: "92%", label: "Taux de rétention" },
  { value: "3.8x", label: "ROI moyen" },
];

const portfolioPreviews = [
  {
    title: "TechVision – Refonte de marque",
    category: "Branding",
    img: "https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGxvZ28lMjBkZXNpZ24lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzM0NDMxODF8MA&ixlib=rb-4.1.0&q=80&w=600",
    tag: "#1 Branding",
  },
  {
    title: "Urban Brand – Social Media",
    category: "Marketing Digital",
    img: "https://images.unsplash.com/photo-1770368787728-73c60309cb42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnQlMjBjcmVhdGlvbiUyMGxhcHRvcHxlbnwxfHx8fDE3NzM0Mzk1MTR8MA&ixlib=rb-4.1.0&q=80&w=600",
    tag: "+280% engagement",
  },
  {
    title: "Novum – Campagne SEO",
    category: "SEO & Growth",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTRU8lMjBhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkYXRhfGVufDF8fHx8MTc3MzM4Mzk2OHww&ixlib=rb-4.1.0&q=80&w=600",
    tag: "+340% trafic",
  },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  };
}

export function Home() {
  return (
    <div className="relative">
      {/* Étoile animée avec traînée */}
      <ScrollStar />
      {/* HERO */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #060F1C 0%, #0B1A2E 50%, #0D2240 100%)" }}
      >
        {/* Background image */}
        <div className="absolute inset-0">
          <img src={heroImg} alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(6,15,28,0.95) 0%, rgba(11,26,46,0.8) 100%)" }} />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #F5A623, transparent)" }} />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #4A90D9, transparent)" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6 tracking-wider uppercase"
              style={{ backgroundColor: "rgba(245,166,35,0.15)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: "#F5A623" }} />
              AGENCE DIGITAL 360°
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-white mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 900, lineHeight: 1.1 }}
            >
              L'Étincelle qui fait{" "}
              <span
                style={{
                  backgroundImage: "linear-gradient(135deg, #F5A623, #FFD166)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                briller
              </span>{" "}
              vos idées.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg mb-10 max-w-xl leading-relaxed"
              style={{ color: "rgba(255,255,255,0.7)" }}
            >
              Nous accompagnons marques, talents et entreprises vers une présence en ligne d'exception.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, #F5A623, #E8920A)",
                  color: "#0B1A2E",
                  boxShadow: "0 8px 24px rgba(245,166,35,0.45)",
                }}
              >
                Démarrer mon projet <ArrowRight size={18} />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:bg-white/10"
                style={{
                  border: "1px solid rgba(255,255,255,0.25)",
                  color: "rgba(255,255,255,0.85)",
                }}
              >
                Voir nos réalisations <ChevronRight size={18} />
              </Link>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-12"
            >
              <div className="flex -space-x-2">
                {["#F5A623", "#4A90D9", "#7B5EA7", "#2ECC71"].map((color, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 flex items-center justify-center text-xs font-bold text-white"
                    style={{ backgroundColor: color, borderColor: "#0B1A2E" }}
                  >
                    {["S", "T", "M", "R"][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#F5A623" style={{ color: "#F5A623" }} />
                  ))}
                </div>
                <p className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>
                  +150 clients nous font confiance
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-0.5 h-12 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.2)" }}>
            <div
              className="w-full h-1/2 rounded-full animate-bounce"
              style={{ backgroundColor: "#F5A623" }}
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                {...fadeUp(i * 0.1)}
                className="text-center p-6 rounded-2xl"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <div className="text-3xl font-black mb-1" style={{ color: "#F5A623" }}>
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 ENTITIES */}
      <EntitiesSection showCTA={true} compact={false} />

      {/* SERVICES */}
      <section className="py-24 px-4" style={{ backgroundColor: "#060F1C" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="text-center mb-16">
            <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
              Nos expertises
            </span>
            <h2 className="text-white mb-4" style={{ fontSize: "2.25rem", fontWeight: 800 }}>
              Des services qui font la{" "}
              <span style={{ color: "#F5A623" }}>différence</span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.55)" }}>
              Une suite complète de services marketing pour propulser votre marque vers de nouveaux sommets.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                {...fadeUp(i * 0.08)}
                className="group p-7 rounded-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
                style={{
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = `${service.color}40`;
                  (e.currentTarget as HTMLElement).style.backgroundColor = `rgba(255,255,255,0.06)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.04)";
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${service.color}20` }}
                >
                  <service.icon size={22} style={{ color: service.color }} />
                </div>
                <h3 className="text-white mb-2 text-base font-semibold">{service.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp(0.3)} className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
              style={{
                border: "1px solid rgba(245,166,35,0.4)",
                color: "#F5A623",
                backgroundColor: "rgba(245,166,35,0.08)",
              }}
            >
              Voir tous nos services <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()}>
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
                Qui sommes-nous
              </span>
              <h2 className="text-white mb-5" style={{ fontSize: "2.25rem", fontWeight: 800, lineHeight: 1.2 }}>
                L'agence qui transforme vos{" "}
                <span style={{ color: "#F5A623" }}>ambitions</span> en résultats
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: "rgba(255,255,255,0.6)" }}>
                SPARKLINE est une agence digital 360° fondée en 2019 avec une ambition claire : démocratiser la créativité, la stratégie et la performance digitale en Afrique et au-delà.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
                Nous croyons que le marketing doit raconter une histoire authentique. Chaque projet est une opportunité d'allumer une étincelle qui enflamme votre croissance.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 font-semibold text-sm transition-all duration-200 hover:gap-3"
                style={{ color: "#F5A623" }}
              >
                Découvrir notre histoire <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div {...fadeUp(0.2)} className="relative">
              <div className="relative rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src={aboutImg} alt="Notre équipe" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 50%, rgba(6,15,28,0.7) 100%)" }} />
              </div>
              {/* Stats overlay */}
              <div
                className="absolute -bottom-6 -left-6 p-5 rounded-2xl"
                style={{ backgroundColor: "#060F1C", border: "1px solid rgba(245,166,35,0.2)", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
              >
                <div className="text-2xl font-black mb-0.5" style={{ color: "#F5A623" }}>+150</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>Projets réalisés</div>
              </div>
              <div
                className="absolute -top-5 -right-5 p-5 rounded-2xl"
                style={{ backgroundColor: "#060F1C", border: "1px solid rgba(245,166,35,0.2)", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
              >
                <div className="text-2xl font-black mb-0.5" style={{ color: "#F5A623" }}>7 ans</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.55)" }}>D'expertise</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24 px-4" style={{ backgroundColor: "#060F1C" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
                Nos réalisations
              </span>
              <h2 className="text-white" style={{ fontSize: "2.25rem", fontWeight: 800 }}>
                Projets en{" "}
                <span style={{ color: "#F5A623" }}>vedette</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold shrink-0 transition-all duration-200 hover:gap-3"
              style={{ color: "#F5A623" }}
            >
              Tout voir <ArrowRight size={16} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioPreviews.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.1)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
                style={{ aspectRatio: "4/3" }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 transition-opacity duration-300"
                  style={{ background: "linear-gradient(180deg, transparent 30%, rgba(6,15,28,0.9) 100%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2"
                    style={{ backgroundColor: "rgba(245,166,35,0.2)", color: "#F5A623", border: "1px solid rgba(245,166,35,0.3)" }}
                  >
                    {item.tag}
                  </span>
                  <h3 className="text-white text-base font-semibold">{item.title}</h3>
                  <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.55)" }}>{item.category}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}