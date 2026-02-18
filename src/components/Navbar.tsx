import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-full px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 flex items-center justify-center">
              <img src={logo} alt="Visual logo" className="w-7 h-7 object-contain" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">Visual</span>
          </a>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {["Work", "Services", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-label text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href="https://www.fiverr.com/s/akLkpzK"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-strong rounded-full px-5 py-2 text-sm font-medium text-foreground magnetic-hover hover:scale-105"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
