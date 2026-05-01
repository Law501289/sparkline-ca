import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import logoImg from "figma:asset/4b9ef9aef7e7881112516abea4c3f7e973986f38.png";

const navLinks = [
  { label: "Accueil", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "À propos", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "rgba(11, 26, 46, 0.97)" : "rgba(11, 26, 46, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: scrolled ? "1px solid rgba(245, 166, 35, 0.15)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 20px rgba(0,0,0,0.3)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18" style={{ height: "72px" }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logoImg} alt="Sparkline Creative Agency" className="h-10 w-10 object-contain" />
            <div>
              <span className="text-white font-black tracking-wider text-lg leading-none">SPARKLINE</span>
              <p className="text-[10px] tracking-[0.2em] text-yellow-400 leading-none mt-0.5">CREATIVE AGENCY</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="relative text-sm tracking-wide transition-colors duration-200 group"
                style={{
                  color: location.pathname === link.path ? "#F5A623" : "rgba(255,255,255,0.85)",
                  fontWeight: location.pathname === link.path ? "600" : "400",
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full transition-transform duration-300 origin-left"
                  style={{
                    backgroundColor: "#F5A623",
                    transform: location.pathname === link.path ? "scaleX(1)" : "scaleX(0)",
                  }}
                />
              </Link>
            ))}
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #F5A623, #E8920A)",
                color: "#0B1A2E",
                boxShadow: "0 4px 14px rgba(245, 166, 35, 0.4)",
              }}
            >
              Démarrer un projet
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 rounded-lg"
            style={{ backgroundColor: "rgba(255,255,255,0.08)" }}
            aria-label="Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: isOpen ? "400px" : "0",
          backgroundColor: "rgba(11, 26, 46, 0.98)",
        }}
      >
        <div className="px-4 py-4 flex flex-col gap-1 border-t" style={{ borderColor: "rgba(245,166,35,0.15)" }}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="py-3 px-4 rounded-xl text-sm transition-all duration-200"
              style={{
                color: location.pathname === link.path ? "#F5A623" : "rgba(255,255,255,0.85)",
                backgroundColor: location.pathname === link.path ? "rgba(245,166,35,0.1)" : "transparent",
                fontWeight: location.pathname === link.path ? "600" : "400",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-3 py-3 px-4 rounded-xl text-sm font-semibold text-center"
            style={{
              background: "linear-gradient(135deg, #F5A623, #E8920A)",
              color: "#0B1A2E",
            }}
          >
            Démarrer un projet
          </Link>
        </div>
      </div>
    </nav>
  );
}
