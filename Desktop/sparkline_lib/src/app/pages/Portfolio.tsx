import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ExternalLink } from "lucide-react";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, delay },
  };
}

const categories = ["Tous", "Branding", "Digital", "SEO", "Social Media", "Design"];

const projects = [
  {
    id: 1,
    title: "TechVision – Refonte de marque",
    category: "Branding",
    tags: ["Branding", "Design"],
    result: "+180% notoriété",
    description: "Refonte complète de l'identité visuelle d'une startup tech. Nouveau logo, charte graphique et positionnement.",
    img: "https://images.unsplash.com/photo-1760386129108-d17b9cdfc4fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGxvZ28lMjBkZXNpZ24lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NzM0NDMxODF8MA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#F5A623",
    featured: true,
  },
  {
    id: 2,
    title: "Urban Brand – Stratégie Social Media",
    category: "Social Media",
    tags: ["Social Media", "Digital"],
    result: "+280% engagement",
    description: "Stratégie éditoriale et création de contenu pour une marque de streetwear parisienne.",
    img: "https://images.unsplash.com/photo-1770368787728-73c60309cb42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMGNvbnRlbnQlMjBjcmVhdGlvbiUyMGxhcHRvcHxlbnwxfHx8fDE3NzM0Mzk1MTR8MA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#7B5EA7",
    featured: false,
  },
  {
    id: 3,
    title: "Novum – Campagne SEO globale",
    category: "SEO",
    tags: ["SEO", "Digital"],
    result: "+340% trafic organique",
    description: "Stratégie SEO complète pour une scale-up SaaS. De 0 à 50K visiteurs mensuels en 8 mois.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxTRU8lMjBhbmFseXRpY3MlMjBkYXNoYm9hcmQlMjBkYXRhfGVufDF8fHx8MTc3MzM4Mzk2OHww&ixlib=rb-4.1.0&q=80&w=600",
    color: "#4A90D9",
    featured: true,
  },
  {
    id: 4,
    title: "ÉpicurEat – Identité & Packaging",
    category: "Branding",
    tags: ["Branding", "Design"],
    result: "3 awards design",
    description: "Création de l'identité complète d'une épicerie fine parisienne, du logo au packaging produits.",
    img: "https://images.unsplash.com/photo-1616205255812-c07c8102cc02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcmVzdGF1cmFudCUyMGJyYW5kJTIwaWRlbnRpdHklMjBwYWNrYWdpbmd8ZW58MXx8fHwxNzczNDQzMzg2fDA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#2ECC71",
    featured: false,
  },
  {
    id: 5,
    title: "Luxora – Campagne Mode",
    category: "Digital",
    tags: ["Digital", "Social Media"],
    result: "4.2M impressions",
    description: "Campagne digitale 360° pour le lancement d'une collection capsule d'une maison de mode.",
    img: "https://images.unsplash.com/photo-1763069228076-c7e3995e1769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwbHV4dXJ5JTIwYnJhbmQlMjBjYW1wYWlnbiUyMGFkdmVydGlzaW5nfGVufDF8fHx8MTc3MzQ0MzM4Nnww&ixlib=rb-4.1.0&q=80&w=600",
    color: "#E74C3C",
    featured: true,
  },
  {
    id: 6,
    title: "FlowApp – Design & UX Mobile",
    category: "Design",
    tags: ["Design", "Digital"],
    result: "+95% satisfaction",
    description: "Refonte UX/UI complète d'une application mobile de productivité pour améliorer la rétention.",
    img: "https://images.unsplash.com/photo-1614020661596-366a1afbb319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY29tcGFueSUyMGFwcCUyMG1vYmlsZSUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzM0NDMzODl8MA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#4A90D9",
    featured: false,
  },
  {
    id: 7,
    title: "Résidence Prime – Lancement immobilier",
    category: "Digital",
    tags: ["Digital", "SEO"],
    result: "€2.4M leads générés",
    description: "Stratégie digitale complète pour le lancement d'une résidence de luxe en région parisienne.",
    img: "https://images.unsplash.com/photo-1763479169474-728a7de108c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwbHV4dXJ5JTIwcHJvcGVydHklMjBtYXJrZXRpbmd8ZW58MXx8fHwxNzczNDQzMzg5fDA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#F5A623",
    featured: false,
  },
  {
    id: 8,
    title: "SoundWave Festival – Communication",
    category: "Digital",
    tags: ["Digital", "Social Media"],
    result: "15K billets vendus",
    description: "Campagne de communication pour un festival de musique électronique. Vente out en 72h.",
    img: "https://images.unsplash.com/photo-1762352939776-da05be5784e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBldmVudCUyMHBvc3RlciUyMGRlc2lnbnxlbnwxfHx8fDE3NzM0NDMzODl8MA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#7B5EA7",
    featured: false,
  },
  {
    id: 9,
    title: "WebForge – E-commerce SEO",
    category: "SEO",
    tags: ["SEO", "Digital"],
    result: "x3.8 ROI SEO",
    description: "Stratégie SEO e-commerce pour une boutique en ligne dans le secteur tech. Tripler les conversions.",
    img: "https://images.unsplash.com/photo-1642052503083-9b9f61e75710?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFydHVwJTIwZS1jb21tZXJjZSUyMHdlYnNpdGUlMjByZWRlc2lnbnxlbnwxfHx8fDE3NzM0NDMzODZ8MA&ixlib=rb-4.1.0&q=80&w=600",
    color: "#2ECC71",
    featured: false,
  },
];

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered = activeFilter === "Tous"
    ? projects
    : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <div style={{ backgroundColor: "#060F1C" }}>
      {/* Hero */}
      <section
        className="pt-36 pb-20 px-4 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #060F1C 0%, #0B1A2E 100%)" }}
      >
        <div className="absolute top-0 left-1/2 w-96 h-96 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #F5A623, transparent)" }} />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold tracking-widest uppercase mb-4 block"
            style={{ color: "#F5A623" }}
          >
            Nos réalisations
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white mb-5"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, lineHeight: 1.15 }}
          >
            Des projets qui parlent{" "}
            <span style={{ color: "#F5A623" }}>d'eux-mêmes</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            Chaque projet est une histoire de collaboration, de créativité et de résultats concrets. Voici quelques-unes de nos réalisations les plus marquantes.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-10 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: activeFilter === cat ? "#F5A623" : "rgba(255,255,255,0.07)",
                  color: activeFilter === cat ? "#0B1A2E" : "rgba(255,255,255,0.65)",
                  border: activeFilter === cat ? "none" : "1px solid rgba(255,255,255,0.1)",
                  fontWeight: activeFilter === cat ? 600 : 400,
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(180deg, transparent 20%, rgba(6,15,28,0.95) 100%)" }}
                  />

                  {/* Featured badge */}
                  {project.featured && (
                    <div
                      className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: "#F5A623", color: "#0B1A2E" }}
                    >
                      À la une
                    </div>
                  )}

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span
                          className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium mb-2"
                          style={{ backgroundColor: `${project.color}25`, color: project.color }}
                        >
                          {project.category}
                        </span>
                        <h3 className="text-white font-semibold text-sm">{project.title}</h3>
                      </div>
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        style={{ backgroundColor: "#F5A623" }}
                      >
                        <ExternalLink size={14} style={{ color: "#0B1A2E" }} />
                      </div>
                    </div>
                    <p className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {project.description}
                    </p>
                    <span className="text-xs font-semibold" style={{ color: project.color }}>
                      {project.result}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20" style={{ color: "rgba(255,255,255,0.4)" }}>
              Aucun projet dans cette catégorie pour le moment.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4" style={{ backgroundColor: "#0B1A2E" }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-white mb-4" style={{ fontSize: "2rem", fontWeight: 800 }}>
              Votre projet pourrait être{" "}
              <span style={{ color: "#F5A623" }}>le prochain</span>
            </h2>
            <p className="mb-8" style={{ color: "rgba(255,255,255,0.6)" }}>
              Rejoignez nos clients qui ont transformé leur marque avec Sparkline.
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
              Démarrer mon projet <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
