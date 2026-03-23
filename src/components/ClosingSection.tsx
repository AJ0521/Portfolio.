import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const links = [
  { icon: Github, label: "GitHub", href: "https://github.com/AJ0521" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/abrar-junaid-mohammed-aa0064381/" },
  { icon: Mail, label: "Contact", href: "mailto:Junaid157269@gmil.com" },
];

export default function ClosingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-container min-h-screen" ref={ref}>
      <div className="relative z-10 max-w-3xl mx-auto w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">
            What's Next
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-6">
            THE HORIZON
          </h2>
          <div className="glow-line w-24 mx-auto mb-10" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg text-muted-foreground font-body leading-relaxed mb-6"
        >
          The future is a canvas waiting to be painted with code, creativity, and courage. 
          I'm always looking for the next challenge — the project that pushes boundaries 
          and creates meaningful impact.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-muted-foreground/60 font-body italic mb-12"
        >
          "The best way to predict the future is to create it."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="w-12 h-12 rounded-xl glass card-glow flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              aria-label={link.label}
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-primary/40 hover:text-primary transition-colors flex flex-col items-center gap-1 mx-auto"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="text-xs font-body tracking-widest uppercase">Back to top</span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.3 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-16 text-xs text-muted-foreground/40 font-body"
        >
          Designed & Built with passion · © 2026
        </motion.p>
      </div>
    </section>
  );
}
