import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, TrendingUp, Puzzle, Heart } from 'lucide-react';
const reflections = [
  { icon: BookOpen, title: "What I Learned", text: "Deepened expertise in microservices architecture, real-time systems, and machine learning integration. Learned the importance of iterative design and user-centered development." },
  { icon: TrendingUp, title: "Key Takeaways", text: "Performance optimization is a continuous process. Early load testing revealed bottlenecks that shaped the final architecture. Documentation-driven development accelerated team onboarding." },
  { icon: Puzzle, title: "Challenges & Solutions", text: "Managing WebSocket connections at scale required implementing a Redis-backed pub/sub layer. ML model accuracy was improved through continuous retraining with user feedback loops." },
  { icon: Heart, title: "Personal Reflection", text: "This project transformed my understanding of full-stack development. Building SynapseFlow was a journey of problem-solving, creativity, and relentless iteration that I'm deeply proud of." },
];
export default function CapstoneSummary() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent/60 block mb-3">08</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">REFLECTION</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {reflections.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass rounded-2xl p-8 card-glow"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <r.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground font-body leading-relaxed">{r.text}</p>
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-16"
        >
          <div className="glow-line w-16 mx-auto mb-6" />
          <p className="text-muted-foreground/60 font-body text-sm italic">
            "The best way to predict the future is to build it."
          </p>
        </motion.div>
      </div>
    </section>
  );
}