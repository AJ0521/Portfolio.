import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Heart, FileText, Trophy } from 'lucide-react';

const categories = [
  {
    icon: Building2,
    title: "Professional Work",
    items: ["Led migration of legacy system to cloud-native architecture", "Built real-time analytics dashboard for Fortune 500 client", "Designed and shipped 3 production-grade design systems"],
  },
  {
    icon: Heart,
    title: "Community & Volunteer",
    items: ["Mentor at Code.org — teaching 200+ students", "Open-source contributor — 50+ merged PRs", "Tech lead for nonprofit digital transformation"],
  },
  {
    icon: FileText,
    title: "Recommendations",
    items: ['"A rare combination of technical brilliance and empathy" — CTO, TechVision', '"Consistently delivers beyond expectations" — VP Eng, Digital Dynamics', '"A natural leader who elevates the entire team" — Director, CloudBridge'],
  },
  {
    icon: Trophy,
    title: "Awards & Recognition",
    items: ["Developer of the Year 2023 — TechVision Labs", "Best Innovation Award — Global Hackathon", "Published in IEEE Software Engineering Journal"],
  },
];

export default function ProfessionalSection() {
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
            Professional
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">
            THE HUB
          </h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass card-glow rounded-xl p-7"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <cat.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground">{cat.title}</h3>
              </div>
              <ul className="space-y-3">
                {cat.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground font-body leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
