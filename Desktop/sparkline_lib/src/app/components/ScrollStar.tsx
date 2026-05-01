import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  delay: number;
}

export function ScrollStar() {
  const { scrollY } = useScroll();
  const [particles, setParticles] = useState<Particle[]>([]);

  // Trajectoire organique avec courbe sinusoïdale
  const maxScroll = 3000;
  const starY = useTransform(scrollY, [0, maxScroll], [100, maxScroll]);

  // Mouvement horizontal sinusoïdal pour effet organique
  const starX = useTransform(
    scrollY,
    [0, maxScroll],
    [20, 200],
    {
      // Fonction d'interpolation personnalisée pour trajectoire sinusoïdale
      mixer: (from, to) => (p: number) => {
        const base = from + (to - from) * p;
        const wave = Math.sin(p * Math.PI * 3) * 80; // 3 vagues complètes
        return base + wave;
      }
    }
  );

  // Opacité: visible au scroll, disparaît à la fin
  const starOpacity = useTransform(
    scrollY,
    [0, 150, maxScroll - 300, maxScroll],
    [0, 1, 1, 0]
  );

  // Rotation douce
  const starRotate = useTransform(scrollY, [0, maxScroll], [0, 360]);

  // Scale pulsant
  const starScale = useTransform(
    scrollY,
    [0, maxScroll],
    [1, 1.3],
    {
      mixer: (from, to) => (p: number) => {
        const base = from + (to - from) * (p * 0.3);
        const pulse = Math.sin(p * Math.PI * 8) * 0.15; // Pulsations
        return base + pulse;
      }
    }
  );

  // Générer des particules de traînée basées sur le scroll
  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      if (latest < 50 || latest > maxScroll - 100) return;

      // Générer une nouvelle particule tous les ~20px de scroll
      if (Math.random() > 0.7) {
        // Calculer la position X avec la même courbe sinusoïdale
        const progress = latest / maxScroll;
        const baseX = 20 + (200 - 20) * progress;
        const wave = Math.sin(progress * Math.PI * 3) * 80;
        const particleX = baseX + wave;

        const newParticle: Particle = {
          id: Date.now() + Math.random(),
          x: particleX + (Math.random() - 0.5) * 30, // Variation aléatoire
          y: latest - 20 + (Math.random() - 0.5) * 20,
          size: 2 + Math.random() * 4,
          opacity: 0.4 + Math.random() * 0.4,
          delay: Math.random() * 0.3,
        };

        setParticles((prev) => {
          const updated = [...prev, newParticle];
          // Garder seulement les 30 dernières particules pour les performances
          return updated.slice(-30);
        });
      }
    });

    return () => unsubscribe();
  }, [scrollY]);

  return (
    <>
      {/* Étoile principale */}
      <motion.div
        className="fixed top-0 pointer-events-none z-40"
        style={{
          x: starX,
          y: starY,
          opacity: starOpacity,
          scale: starScale,
          rotate: starRotate,
        }}
      >
        <div className="relative">
          {/* Halo lumineux externe */}
          <motion.div
            className="absolute -inset-4 rounded-full blur-2xl"
            style={{
              background: "radial-gradient(circle, rgba(245,166,35,0.6), rgba(245,166,35,0.2), transparent)",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Glow moyen */}
          <div
            className="absolute -inset-2 rounded-full blur-lg"
            style={{
              background: "radial-gradient(circle, rgba(245,166,35,0.8), transparent)",
            }}
          />

          {/* Étoile centrale */}
          <div className="relative">
            <Sparkles size={24} style={{ color: "#FFD166" }} fill="#F5A623" strokeWidth={1.5} />
          </div>

          {/* Rayons rotatifs */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <div
                key={angle}
                className="absolute w-0.5 h-8 rounded-full"
                style={{
                  background: "linear-gradient(to bottom, #F5A623, transparent)",
                  transformOrigin: "center",
                  transform: `rotate(${angle}deg) translateY(-16px)`,
                  opacity: 0.3,
                }}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Traînée de particules */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed rounded-full pointer-events-none z-30"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: "radial-gradient(circle, rgba(245,166,35,0.9), rgba(255,209,102,0.6))",
            boxShadow: `0 0 ${particle.size * 2}px rgba(245,166,35,0.4)`,
          }}
          initial={{
            opacity: particle.opacity,
            scale: 1,
          }}
          animate={{
            opacity: 0,
            scale: 0.3,
            y: particle.y + 30 + Math.random() * 20,
            x: particle.x + (Math.random() - 0.5) * 40,
          }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: particle.delay,
            ease: "easeOut",
          }}
          onAnimationComplete={() => {
            setParticles((prev) => prev.filter((p) => p.id !== particle.id));
          }}
        />
      ))}
    </>
  );
}
