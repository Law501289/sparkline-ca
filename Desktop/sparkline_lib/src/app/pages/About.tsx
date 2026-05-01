import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Lightbulb, Target, Heart, Zap } from "lucide-react";
import { EntitiesSection } from "../components/EntitiesSection";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  };
}

const teamImg = "https://images.unsplash.com/photo-1690192265491-7b11a6650169?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkaXZlcnNlJTIwdGVhbSUyMGJyYWluc3Rvcm1pbmclMjBtZWV0aW5nJTIwY29sbGFib3JhdGlvbiUyMHdoaXRlYm9hcmR8ZW58MXx8fHwxNzc3NjQzNjAzfDA&ixlib=rb-4.1.0&q=80&w=1080";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Nous repoussons constamment les limites créatives pour trouver des solutions inédites et différenciantes.",
    color: "#F5A623",
  },
  {
    icon: Target,
    title: "Performance",
    description: "Chaque action est mesurée, analysée et optimisée pour garantir des résultats concrets et durables.",
    color: "#4A90D9",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Nous mettons notre cœur dans chaque projet. Votre succès est notre plus grande fierté et motivation.",
    color: "#E74C3C",
  },
  {
    icon: Zap,
    title: "Agilité",
    description: "Réactifs, flexibles et adaptables. Nous évoluons avec les tendances pour que votre marque reste toujours en avance.",
    color: "#2ECC71",
  },
];

export function About() {
  return (
    <div style={{ backgroundColor: "#060F1C" }}>
      {/* Hero */}
      <section
        className="pt-36 pb-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #060F1C 0%, #0B1A2E 100%)" }}
      >
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #F5A623, transparent)" }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "#F5A623" }}
          >
            Notre histoire
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.15 }}
          >
            Une agence fondée sur{" "}
            <span style={{ color: "#F5A623" }}>la passion</span> du marketing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Depuis 2019, Sparkline accompagne les marques ambitieuses dans leur développement digital. Notre mission : allumer l'étincelle qui transforme votre potentiel en croissance réelle.
          </motion.p>
        </div>
      </section>

      {/* Story + Image */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp()} className="relative">
              <div className="rounded-3xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <img src={teamImg} alt="L'équipe Sparkline" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 60%, rgba(6,15,28,0.6) 100%)" }} />
              </div>
              {/* Awards badge */}
              <div
                className="absolute -bottom-5 -right-5 p-5 rounded-2xl text-center"
                style={{ backgroundColor: "#0B1A2E", border: "1px solid rgba(245,166,35,0.25)", boxShadow: "0 20px 40px rgba(0,0,0,0.4)" }}
              >
                <div className="text-xl font-black" style={{ color: "#F5A623" }}>7 ans</div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>D'expertise</div>
              </div>
            </motion.div>

            <motion.div {...fadeUp(0.2)}>
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
                Notre ADN
              </span>
              <h2 className="text-white mb-5" style={{ fontSize: "2.25rem", fontWeight: 800, lineHeight: 1.2 }}>
                Sparkline, c'est quoi ?
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
                Tout a commencé en 2019 avec une conviction simple mais puissante : les entreprises méritent une agence marketing qui combine vraiment créativité et performance, sans compromis.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.6)" }}>
                Sparkline – comme une étincelle qui trace sa ligne vers le sommet. Ce nom résume notre philosophie : chaque marque possède un potentiel extraordinaire, et notre rôle est d'allumer cette étincelle pour l'aider à briller.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
                Aujourd'hui, notre équipe de 25 passionnés accompagne +150 clients en Europe et en Afrique, des startups aux grands groupes, avec la même exigence et la même énergie.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: "25", label: "Experts" },
                  { value: "150+", label: "Clients" },
                  { value: "7 ans", label: "Expérience" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-xl" style={{ backgroundColor: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.15)" }}>
                    <div className="font-black text-xl mb-0.5" style={{ color: "#F5A623" }}>{stat.value}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
              Ce qui nous guide
            </span>
            <h2 className="text-white" style={{ fontSize: "2.25rem", fontWeight: 800 }}>
              Nos{" "}
              <span style={{ color: "#F5A623" }}>valeurs</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.1)}
                className="p-7 rounded-2xl text-center group hover:-translate-y-1 transition-transform duration-300"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${v.color}20` }}
                >
                  <v.icon size={24} style={{ color: v.color }} />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{v.title}</h3>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 ENTITIES */}
      <EntitiesSection showCTA={true} compact={false} />

      {/* CTA */}
      <section className="py-20 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
              Rejoignez l'aventure{" "}
              <span style={{ color: "#F5A623" }}>Sparkline</span>
            </h2>
            <p className="mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              Nous recrutons des talents passionnés. Rejoignez une équipe qui réinvente le marketing digital.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #F5A623, #E8920A)",
                  color: "#0B1A2E",
                  boxShadow: "0 8px 24px rgba(245,166,35,0.4)",
                }}
              >
                Travailler ensemble <ArrowRight size={16} />
              </Link>
              <a
                href="mailto:contact@sparkline-creative-agency.com"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.75)" }}
              >
                Nous rejoindre
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}