import { motion } from "framer-motion";

const skills = ["HTML", "CSS", "JavaScript", "React", "UI/UX Design"];

const AboutSection = () => {
  return (
    <section id="about" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-label text-muted-foreground mb-4 block">About</span>
          <h2 className="text-headline text-foreground">
            Hey, I'm Rayan.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a front-end developer and UI/UX designer who loves turning ideas into clean, interactive web experiences. I focus on writing simple, efficient code and designing interfaces that feel intuitive.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether it's a landing page, a full React app, or a design from scratch — I bring the same attention to detail and care for craft to every project.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-label text-muted-foreground mb-4 block">Skills</span>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="glass rounded-full px-5 py-2.5 text-sm font-medium text-foreground"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
