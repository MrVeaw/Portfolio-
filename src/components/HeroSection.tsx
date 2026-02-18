import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const GlassOrb = () => {
  const orbRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
      orbRef.current.style.transform = `translate(${x}px, ${y}px) scale(1)`;
    };

    const container = containerRef.current;
    container?.addEventListener("mousemove", handleMouseMove);
    return () => container?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full flex items-center justify-center py-12 md:py-20">
      {/* Background grid dots for distortion effect */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.08]">
        <div className="w-full h-full" style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }} />
      </div>

      {/* Orb */}
      <div
        ref={orbRef}
        className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full animate-orb-pulse transition-transform duration-300 ease-out"
        style={{
          background: "radial-gradient(circle at 30% 30%, hsla(0,0%,100%,0.8), hsla(0,0%,100%,0.2) 50%, hsla(0,0%,90%,0.1))",
          backdropFilter: "blur(40px)",
          WebkitBackdropFilter: "blur(40px)",
          border: "1px solid hsla(0,0%,100%,0.5)",
          boxShadow: "0 32px 80px hsla(0,0%,0%,0.06), inset 0 0 80px hsla(0,0%,100%,0.3)",
        }}
      >
        {/* Inner highlight */}
        <div className="absolute top-6 left-8 w-20 h-12 rounded-full bg-card/60 blur-xl" />
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 overflow-hidden">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-strong rounded-full px-4 py-2 flex items-center gap-2 mb-8"
      >
        <Star className="w-3.5 h-3.5 fill-foreground text-foreground" />
        <span className="text-label text-foreground">Fiverr Top Rated Seller</span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-display text-center max-w-5xl text-foreground"
      >
        Engineering the Future
        <br />
        <span className="text-muted-foreground">of Web Experiences.</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="text-body-lg text-muted-foreground text-center max-w-xl mt-6 mb-10"
      >
        We design & build premium digital products that push creative boundaries.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="flex gap-4"
      >
        <a
          href="#work"
          className="bg-foreground text-primary-foreground rounded-full px-8 py-3.5 text-sm font-medium magnetic-hover hover:scale-105"
        >
          View Work
        </a>
        <a
          href="#contact"
          className="glass-strong rounded-full px-8 py-3.5 text-sm font-medium text-foreground magnetic-hover hover:scale-105"
        >
          Get in Touch
        </a>
      </motion.div>

      {/* Glass Orb */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5 }}
        className="w-full max-w-4xl"
      >
        <GlassOrb />
      </motion.div>
    </section>
  );
};

export default HeroSection;
