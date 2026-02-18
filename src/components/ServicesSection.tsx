import { motion } from "framer-motion";
import { Code2, Palette, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Clean, responsive websites and web apps built with HTML, CSS, JavaScript, and React. Pixel-perfect, fast, and maintainable.",
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Intuitive, beautiful interfaces designed with the user in mind. From wireframes to polished designs that convert.",
    tags: ["Figma", "Prototyping", "User Research", "Design Systems"],
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-label text-muted-foreground mb-4 block">What I Do</span>
          <h2 className="text-headline text-foreground">
            Expertise that drives
            <br />
            results.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass rounded-2xl p-8 float-lift group"
            >
              <div className="w-12 h-12 rounded-xl glass-strong flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span key={tag} className="glass-subtle rounded-full px-3 py-1 text-xs text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hire CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://www.fiverr.com/s/akLkpzK"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-foreground text-primary-foreground rounded-full px-8 py-4 text-sm font-medium magnetic-hover hover:scale-105 inline-flex items-center gap-2"
          >
            Hire me on Fiverr
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
