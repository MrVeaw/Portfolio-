import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Portfolio Redesign",
    category: "Web Development",
    description: "Modern portfolio built with React and CSS animations",
    span: "md:col-span-2 md:row-span-2",
    gradient: "from-neutral-200 to-neutral-100",
  },
  {
    title: "Dashboard UI",
    category: "UI/UX Design",
    description: "Clean analytics dashboard interface",
    span: "md:col-span-1 md:row-span-1",
    gradient: "from-neutral-100 to-neutral-50",
  },
  {
    title: "E-commerce Store",
    category: "React Development",
    description: "Responsive storefront with smooth interactions",
    span: "md:col-span-1 md:row-span-1",
    gradient: "from-neutral-300 to-neutral-200",
  },
  {
    title: "Landing Page",
    category: "HTML / CSS / JS",
    description: "High-converting landing page with micro-animations",
    span: "md:col-span-2 md:row-span-1",
    gradient: "from-neutral-50 to-neutral-100",
  },
];

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const BentoGrid = () => {
  return (
    <section id="work" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-label text-muted-foreground mb-4 block">Selected Work</span>
          <h2 className="text-headline text-foreground">
            Projects that define
            <br />
            my craft.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className={`group relative glass rounded-2xl overflow-hidden float-lift cursor-pointer ${project.span}`}
            >
              <div className={`w-full h-full min-h-[240px] md:min-h-[280px] bg-gradient-to-br ${project.gradient} p-8 flex flex-col justify-between`}>
                <div className="flex justify-between items-start">
                  <span className="text-label text-muted-foreground">{project.category}</span>
                  <div className="w-8 h-8 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-3.5 h-3.5 text-foreground" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-foreground mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BentoGrid;
