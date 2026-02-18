import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass rounded-3xl p-10 md:p-16 text-center"
        >
          <span className="text-label text-muted-foreground mb-6 block">Ready to Start?</span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight mb-6">
            Let's create something
            <br />
            extraordinary.
          </h2>
          <p className="text-body-lg text-muted-foreground max-w-lg mx-auto mb-10">
            Have a project in mind? Let's discuss how we can bring your vision to life.
          </p>
          <a
            href="https://www.fiverr.com/s/akLkpzK"
            className="inline-flex items-center gap-2 bg-foreground text-primary-foreground rounded-full px-10 py-4 text-sm font-medium magnetic-hover hover:scale-105"
          >
            Start a Project
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-12 gap-4">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5">
              <path d="M4 6L16 26L28 6" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="text-foreground" />
            </svg>
            <span className="text-sm font-semibold text-foreground">Visual</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Visual. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "Dribbble", "GitHub"].map((link) => (
              <a key={link} href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-300">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
