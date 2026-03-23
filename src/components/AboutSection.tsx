import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Lightbulb, Code, Rocket } from 'lucide-react';

const cards = [
  {
    icon: User,
    title: "Who I Am",
    text: "A passionate technologist with 5+ years of experience building digital products that push boundaries. I believe in creating technology that serves humanity.",
  },
  {
    icon: Lightbulb,
    title: "Philosophy",
    text: "Great software is born at the intersection of empathy and engineering. I approach every project with curiosity, rigor, and a relentless pursuit of elegance.",
  },
  {
    icon: Code,
    title: "Craft",
    text: "From interactive 3D experiences to scalable cloud architectures, I bridge the gap between creative vision and technical execution.",
  },
  {
    icon: Rocket,
    title: "Mission",
    text: "To build digital experiences that inspire, empower, and leave a lasting impression. Every pixel and every line of code matters.",
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">
            THE ARCHITECT
          </h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="glass card-glow rounded-xl p-8 group cursor-default"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <card.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground">
                  {card.title}
                </h3>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed text-sm">
                {card.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
