import { Link } from "react-router";
import { Instagram, Linkedin, Twitter, Facebook, Mail, ArrowRight } from "lucide-react";
import logoImg from "figma:asset/4b9ef9aef7e7881112516abea4c3f7e973986f38.png";

export function Footer() {
  return (
    <footer style={{ backgroundColor: "#060F1C" }}>
      {/* CTA Banner */}
      <div
        className="py-16 px-4"
        style={{ background: "linear-gradient(135deg, #0B1A2E 0%, #112240 50%, #0B1A2E 100%)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-4" style={{ fontSize: "2.25rem", fontWeight: 800 }}>
            Prêt à faire{" "}
            <span style={{ color: "#F5A623" }}>décoller votre marque ?</span>
          </h2>
          <p className="mb-8 text-base" style={{ color: "rgba(255,255,255,0.65)" }}>
            Discutons de votre projet et créons ensemble quelque chose d'exceptionnel.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #F5A623, #E8920A)",
              color: "#0B1A2E",
              boxShadow: "0 8px 24px rgba(245, 166, 35, 0.4)",
            }}
          >
            Commencer maintenant <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img src={logoImg} alt="Sparkline" className="h-9 w-9 object-contain" />
              <div>
                <span className="text-white font-black tracking-wider text-base leading-none">SPARKLINE</span>
                <p className="text-[9px] tracking-[0.2em] leading-none mt-0.5" style={{ color: "#F5A623" }}>
                  CREATIVE AGENCY
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.55)" }}>
              L'étincelle qui fait briller vos idées.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Facebook, href: "#", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.07)",
                    color: "rgba(255,255,255,0.6)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(245,166,35,0.2)";
                    (e.currentTarget as HTMLElement).style.color = "#F5A623";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Nos Entités</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Sparkline Academy", sub: "Formation & accompagnement", color: "#00C4CC" },
                { label: "Sparkline Consulting", sub: "Stratégie & positionnement", color: "#4DB8FF" },
                { label: "Sparkline Digital", sub: "Marketing digital & web", color: "#B44FFF" },
                { label: "Sparkline Production", sub: "Création visuelle & AV", color: "#FF6B35" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    to="/services"
                    className="flex items-start gap-2 group"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 transition-transform group-hover:scale-125"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <span
                        className="text-sm transition-colors duration-200 group-hover:text-white block"
                        style={{ color: "rgba(255,255,255,0.6)" }}
                      >
                        {item.label}
                      </span>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
                        {item.sub}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Navigation</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { label: "Accueil", path: "/" },
                { label: "Portfolio", path: "/portfolio" },
                { label: "À propos", path: "/about" },
                { label: "Contact", path: "/contact" },
              ].map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-sm transition-colors duration-200 hover:text-yellow-400"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Contact</h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: "rgba(245,166,35,0.15)" }}
                >
                  <Mail size={13} style={{ color: "#F5A623" }} />
                </div>
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.55)" }}>
                  contact@sparkline-creative-agency.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>
            © 2026 Sparkline Creative Agency. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            {["Mentions légales", "Politique de confidentialité"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors duration-200 hover:text-white"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}