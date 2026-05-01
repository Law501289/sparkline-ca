import { motion } from "motion/react";
import { Link } from "react-router";
import { GraduationCap, Lightbulb, Globe, Video, ArrowRight } from "lucide-react";
import logoImg from "figma:asset/4b9ef9aef7e7881112516abea4c3f7e973986f38.png";

export const entities = [
  {
    id: "academy",
    name: "SPARKLINE",
    subname: "ACADEMY",
    tagline: "Formation & accompagnement",
    color: "#00C4CC",
    colorLabel: "ACADEMY",
    icon: GraduationCap,
    description:
      "Des programmes de formation sur mesure et un accompagnement stratégique pour développer les compétences marketing de vos équipes et booster votre performance.",
    services: [
      "Formations marketing digital",
      "Ateliers créatifs & workshops",
      "Coaching individuel & équipe",
      "Programmes e-learning",
      "Certifications professionnelles",
    ],
    gradient: "linear-gradient(135deg, rgba(0,196,204,0.15), rgba(0,196,204,0.03))",
    borderColor: "rgba(0,196,204,0.25)",
    glowColor: "rgba(0,196,204,0.15)",
  },
  {
    id: "consulting",
    name: "SPARKLINE",
    subname: "CONSULTING",
    tagline: "Stratégie & positionnement",
    color: "#4DB8FF",
    colorLabel: "CONSULTING",
    icon: Lightbulb,
    description:
      "Expertise stratégique pour définir votre positionnement, affiner votre vision de marque et construire une feuille de route marketing performante à long terme.",
    services: [
      "Audit de marque complet",
      "Stratégie de positionnement",
      "Plan marketing 360°",
      "Analyse concurrentielle",
      "Accompagnement directionnel",
    ],
    gradient: "linear-gradient(135deg, rgba(77,184,255,0.15), rgba(77,184,255,0.03))",
    borderColor: "rgba(77,184,255,0.25)",
    glowColor: "rgba(77,184,255,0.15)",
  },
  {
    id: "digital",
    name: "SPARKLINE",
    subname: "DIGITAL",
    tagline: "Marketing digital & web",
    color: "#B44FFF",
    colorLabel: "DIGITAL",
    icon: Globe,
    description:
      "Déploiement de stratégies digitales complètes : SEO, social media, publicité payante, analytics et growth marketing pour maximiser votre présence en ligne.",
    services: [
      "SEO & référencement naturel",
      "Social media management",
      "Campagnes Google & Meta Ads",
      "Analytics & data marketing",
      "Growth hacking & acquisition",
    ],
    gradient: "linear-gradient(135deg, rgba(180,79,255,0.15), rgba(180,79,255,0.03))",
    borderColor: "rgba(180,79,255,0.25)",
    glowColor: "rgba(180,79,255,0.15)",
  },
  {
    id: "production",
    name: "SPARKLINE",
    subname: "PRODUCTION",
    tagline: "Création visuelle & audiovisuelle",
    color: "#FF6B35",
    colorLabel: "PRODUCTION",
    icon: Video,
    description:
      "Production créative haut de gamme : photo, vidéo, motion design et identité visuelle pour faire rayonner votre marque avec un impact visuel mémorable.",
    services: [
      "Production vidéo & reportage",
      "Motion design & animation",
      "Shooting photo produit & studio",
      "Identité visuelle & branding",
      "Contenus pour réseaux sociaux",
    ],
    gradient: "linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,107,53,0.03))",
    borderColor: "rgba(255,107,53,0.25)",
    glowColor: "rgba(255,107,53,0.15)",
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

interface EntitiesSectionProps {
  showCTA?: boolean;
  compact?: boolean;
}

export function EntitiesSection({ showCTA = true, compact = false }: EntitiesSectionProps) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #060F1C 0%, #0A1628 50%, #060F1C 100%)",
        padding: compact ? "5rem 1rem" : "7rem 1rem",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.3), transparent)" }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0,196,204,0.06) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(180,79,255,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div {...fadeUp()} className="text-center mb-14">
          <span
            className="text-xs font-semibold tracking-widest uppercase mb-3 block"
            style={{ color: "#F5A623" }}
          >
            Notre organisation
          </span>
          <h2
            className="text-white mb-4"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 900, lineHeight: 1.15 }}
          >
            4{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(135deg, #F5A623, #FFD166)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Entités Stratégiques
            </span>
          </h2>
          <p
            className="text-base max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            Sparkline est structurée autour de 4 pôles d'excellence complémentaires, chacun expert dans son domaine, tous animés par la même ambition : propulser votre marque.
          </p>
        </motion.div>

        {/* Entities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {entities.map((entity, i) => (
            <motion.div
              key={entity.id}
              {...fadeUp(i * 0.1)}
              className="group relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              style={{
                background: entity.gradient,
                border: `1px solid ${entity.borderColor}`,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 50px ${entity.glowColor}`;
                (e.currentTarget as HTMLElement).style.borderColor = entity.color + "50";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.borderColor = entity.borderColor;
              }}
            >
              {/* Entity Logo Badge */}
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl shrink-0"
                  style={{
                    backgroundColor: "#0B1A2E",
                    border: `1px solid ${entity.color}30`,
                    boxShadow: `0 4px 16px rgba(0,0,0,0.4)`,
                  }}
                >
                  <img src={logoImg} alt="" className="h-6 w-6 object-contain" />
                  <div className="leading-none">
                    <div
                      className="text-white tracking-widest"
                      style={{ fontSize: "8px", fontWeight: 900 }}
                    >
                      SPARKLINE
                    </div>
                    <div
                      className="tracking-widest"
                      style={{ fontSize: "7px", fontWeight: 700, color: entity.color }}
                    >
                      {entity.colorLabel}
                    </div>
                  </div>
                </div>

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${entity.color}20` }}
                >
                  <entity.icon size={20} style={{ color: entity.color }} />
                </div>
              </div>

              {/* Entity Name */}
              <h3
                className="text-white mb-1"
                style={{ fontSize: "1.2rem", fontWeight: 800, letterSpacing: "0.02em" }}
              >
                Sparkline{" "}
                <span style={{ color: entity.color }}>
                  {entity.subname.charAt(0) + entity.subname.slice(1).toLowerCase()}
                </span>
              </h3>
              <p
                className="text-sm italic mb-4"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                {entity.tagline}
              </p>

              {/* Description */}
              {!compact && (
                <p
                  className="text-sm leading-relaxed mb-5"
                  style={{ color: "rgba(255,255,255,0.65)" }}
                >
                  {entity.description}
                </p>
              )}

              {/* Services list */}
              {!compact && (
                <ul className="flex flex-col gap-1.5">
                  {entity.services.map((s) => (
                    <li
                      key={s}
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: entity.color }}
                      />
                      {s}
                    </li>
                  ))}
                </ul>
              )}

              {/* Hover arrow */}
              <div
                className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                style={{ color: entity.color }}
              >
                <ArrowRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        {showCTA && (
          <motion.div {...fadeUp(0.4)} className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #F5A623, #E8920A)",
                color: "#0B1A2E",
                boxShadow: "0 8px 24px rgba(245,166,35,0.35)",
              }}
            >
              Explorer nos services <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
