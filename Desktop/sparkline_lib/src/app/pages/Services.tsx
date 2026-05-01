import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Palette, Search, Share2, BarChart3, Megaphone, TrendingUp,
  Globe, Camera, FileText, ArrowRight, Check,
  GraduationCap, Lightbulb, Video, BookOpen, Users, Award
} from "lucide-react";
import logoImg from "figma:asset/4b9ef9aef7e7881112516abea4c3f7e973986f38.png";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  };
}

const entityServices = [
  {
    entity: {
      name: "SPARKLINE ACADEMY",
      subname: "ACADEMY",
      tagline: "Formation & accompagnement",
      color: "#00C4CC",
      icon: GraduationCap,
    },
    services: [
      {
        icon: BookOpen,
        title: "Formations marketing digital",
        description: "Des modules de formation complets pour maîtriser les outils et stratégies du marketing digital moderne.",
        features: ["Formation SEO & SEM", "Social media marketing", "Email marketing automation", "Analytics & data", "Certificats professionnels"],
      },
      {
        icon: Users,
        title: "Ateliers & workshops",
        description: "Des sessions pratiques en groupe pour développer rapidement vos compétences et celles de votre équipe.",
        features: ["Workshops stratégiques", "Design thinking", "Sessions créatives", "Formation terrain", "Retours d'expérience"],
      },
      {
        icon: Award,
        title: "Coaching & accompagnement",
        description: "Un suivi individuel ou d'équipe pour atteindre vos objectifs avec un expert dédié à vos côtés.",
        features: ["Coaching individuel", "Mentorat dirigeants", "Accompagnement projets", "Plans de développement", "Suivi de progression"],
      },
    ],
  },
  {
    entity: {
      name: "SPARKLINE CONSULTING",
      subname: "CONSULTING",
      tagline: "Stratégie & positionnement",
      color: "#4DB8FF",
      icon: Lightbulb,
    },
    services: [
      {
        icon: Palette,
        title: "Stratégie de marque",
        description: "Nous construisons une identité de marque complète et cohérente, des fondations solides pour votre croissance.",
        features: ["Audit de marque complet", "Création de charte graphique", "Définition du ton & voix", "Stratégie de positionnement", "Guide de marque complet"],
      },
      {
        icon: BarChart3,
        title: "Conseil stratégique",
        description: "Expertise directionnelle pour définir votre vision, vos priorités et vos leviers de croissance les plus efficaces.",
        features: ["Analyse concurrentielle", "Plan marketing 360°", "Stratégie omnicanale", "Étude de marché", "Feuille de route marketing"],
      },
      {
        icon: TrendingUp,
        title: "Growth & performance",
        description: "Stratégies de croissance accélérée pour startups et PME ambitieuses, axées sur la data et l'innovation.",
        features: ["Audit du funnel", "Stratégie d'acquisition", "Rétention & fidélisation", "CRO avancé", "OKR & KPIs"],
      },
    ],
  },
  {
    entity: {
      name: "SPARKLINE DIGITAL",
      subname: "DIGITAL",
      tagline: "Marketing digital & web",
      color: "#B44FFF",
      icon: Globe,
    },
    services: [
      {
        icon: Search,
        title: "SEO & Référencement",
        description: "Optimisez votre visibilité sur Google et attirez un trafic organique qualifié avec des résultats durables.",
        features: ["Audit SEO technique", "Recherche de mots-clés", "Optimisation on/off-page", "Création de contenu SEO", "Reporting mensuel"],
      },
      {
        icon: Share2,
        title: "Social media & communauté",
        description: "Stratégies social media sur-mesure pour Instagram, LinkedIn, TikTok et Facebook qui engagent votre audience.",
        features: ["Stratégie éditoriale", "Création de contenu", "Community management", "Gestion de crise", "Analyse performances"],
      },
      {
        icon: Megaphone,
        title: "Publicité & Ads",
        description: "Maximisez votre ROI avec des campagnes Google Ads, Meta Ads et Display parfaitement optimisées.",
        features: ["Stratégie d'acquisition", "Création des campagnes", "A/B testing continu", "Optimisation du budget", "Reporting ROI hebdo"],
      },
    ],
  },
  {
    entity: {
      name: "SPARKLINE PRODUCTION",
      subname: "PRODUCTION",
      tagline: "Création visuelle & audiovisuelle",
      color: "#FF6B35",
      icon: Video,
    },
    services: [
      {
        icon: Camera,
        title: "Production photo & vidéo",
        description: "Productions visuelles haut de gamme pour sublimer votre marque et marquer les esprits de votre audience.",
        features: ["Shooting photo produit", "Production vidéo corporate", "Reportages & documentaires", "Clips & teasers", "Identité sonore"],
      },
      {
        icon: FileText,
        title: "Motion design & animation",
        description: "Animations et motion design pour donner vie à votre marque avec des contenus visuels percutants.",
        features: ["Motion design 2D/3D", "Animations logo", "Vidéos explicatives", "Générique & habillage", "Contenus pour stories"],
      },
      {
        icon: Palette,
        title: "Identité visuelle & design",
        description: "Création d'identités visuelles fortes et cohérentes qui traduisent vos valeurs avec style et impact.",
        features: ["Logo & charte graphique", "Design print & digital", "Packaging & PLV", "Templates réseaux sociaux", "Supports de communication"],
      },
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Découverte",
    description: "Nous plongeons dans votre univers pour comprendre vos objectifs, votre audience et vos défis.",
  },
  {
    step: "02",
    title: "Stratégie",
    description: "Nous élaborons une feuille de route personnalisée avec des KPIs clairs et mesurables.",
  },
  {
    step: "03",
    title: "Exécution",
    description: "Notre équipe déploie les actions avec rigueur, créativité et un suivi en temps réel.",
  },
  {
    step: "04",
    title: "Optimisation",
    description: "Nous analysons les données et affinons constamment notre approche pour maximiser vos résultats.",
  },
];

export function Services() {
  return (
    <div style={{ backgroundColor: "#060F1C" }}>
      {/* Hero */}
      <section
        className="pt-36 pb-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #060F1C 0%, #0B1A2E 100%)" }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #F5A623, transparent)" }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "#F5A623" }}
          >
            Ce que nous faisons
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.15 }}
          >
            Des services organisés en{" "}
            <span style={{ color: "#F5A623" }}>4 pôles d'excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-2xl mx-auto"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Sparkline structure son expertise autour de 4 entités complémentaires — Academy, Consulting, Digital et Production — pour couvrir l'intégralité de vos besoins marketing.
          </motion.p>

          {/* Entity pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap items-center justify-center gap-3 mt-8"
          >
            {[
              { label: "Academy", color: "#00C4CC" },
              { label: "Consulting", color: "#4DB8FF" },
              { label: "Digital", color: "#B44FFF" },
              { label: "Production", color: "#FF6B35" },
            ].map((e) => (
              <a
                key={e.label}
                href={`#entity-${e.label.toLowerCase()}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: `${e.color}15`,
                  border: `1px solid ${e.color}40`,
                  color: e.color,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.color }} />
                Sparkline {e.label}
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services by Entity */}
      {entityServices.map((group, gi) => (
        <section
          key={group.entity.subname}
          id={`entity-${group.entity.subname.toLowerCase()}`}
          className="py-20 px-4"
          style={{ backgroundColor: gi % 2 === 0 ? "#060F1C" : "#0B1A2E" }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Entity Header */}
            <motion.div {...fadeUp()} className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-10">
              {/* Logo badge */}
              <div
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl shrink-0"
                style={{
                  backgroundColor: gi % 2 === 0 ? "#0B1A2E" : "#060F1C",
                  border: `1px solid ${group.entity.color}30`,
                  boxShadow: `0 4px 20px rgba(0,0,0,0.3)`,
                }}
              >
                <img src={logoImg} alt="" className="h-7 w-7 object-contain" />
                <div className="leading-none">
                  <div className="text-white tracking-widest" style={{ fontSize: "9px", fontWeight: 900 }}>
                    SPARKLINE
                  </div>
                  <div
                    className="tracking-widest"
                    style={{ fontSize: "8px", fontWeight: 700, color: group.entity.color }}
                  >
                    {group.entity.subname}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${group.entity.color}20` }}
                  >
                    <group.entity.icon size={16} style={{ color: group.entity.color }} />
                  </div>
                  <h2
                    className="text-white"
                    style={{ fontSize: "1.6rem", fontWeight: 800 }}
                  >
                    Sparkline{" "}
                    <span style={{ color: group.entity.color }}>
                      {group.entity.subname.charAt(0) + group.entity.subname.slice(1).toLowerCase()}
                    </span>
                  </h2>
                </div>
                <p className="text-sm italic" style={{ color: "rgba(255,255,255,0.5)" }}>
                  {group.entity.tagline}
                </p>
              </div>
            </motion.div>

            {/* Divider */}
            <div
              className="w-full h-px mb-10"
              style={{ background: `linear-gradient(90deg, ${group.entity.color}50, transparent)` }}
            />

            {/* Services grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {group.services.map((service, i) => (
                <motion.div
                  key={service.title}
                  {...fadeUp(i * 0.1)}
                  className="p-7 rounded-2xl flex flex-col group transition-all duration-300 hover:-translate-y-1"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${group.entity.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${group.entity.color}20` }}
                  >
                    <service.icon size={22} style={{ color: group.entity.color }} />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">{service.title}</h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {service.description}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                        <Check size={13} className="shrink-0 mt-0.5" style={{ color: group.entity.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="py-24 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: "#F5A623" }}>
              Notre méthode
            </span>
            <h2 className="text-white" style={{ fontSize: "2.25rem", fontWeight: 800 }}>
              Un processus{" "}
              <span style={{ color: "#F5A623" }}>éprouvé</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div
              className="absolute top-8 left-0 right-0 h-px hidden lg:block"
              style={{ background: "linear-gradient(90deg, transparent, rgba(245,166,35,0.3), transparent)" }}
            />
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                {...fadeUp(i * 0.1)}
                className="relative p-7 rounded-2xl text-center"
                style={{ backgroundColor: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 text-base font-black"
                  style={{
                    background: "linear-gradient(135deg, #F5A623, #E8920A)",
                    color: "#0B1A2E",
                    boxShadow: "0 8px 20px rgba(245,166,35,0.3)",
                  }}
                >
                  {p.step}
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{p.title}</h3>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.5)" }}>{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4" style={{ backgroundColor: "#060F1C" }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
              Quel service vous correspond ?
            </h2>
            <p className="mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              Parlons de votre projet. Notre équipe vous aidera à définir la meilleure stratégie pour atteindre vos objectifs.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #F5A623, #E8920A)",
                color: "#0B1A2E",
                boxShadow: "0 8px 24px rgba(245,166,35,0.4)",
              }}
            >
              Obtenir un devis gratuit <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}