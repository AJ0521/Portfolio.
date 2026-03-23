import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { CheckCircle2, Shield, Zap, Users, Database, Lock, Gauge, Eye, ChevronDown } from 'lucide-react';
const functional = [
  { icon: Users, text: "Allow business registration and onboarding" },
  { icon: Database, text: "Enable businesses to create loyalty programs (points, rewards, offers)" },
  { icon: Zap, text: "Allow customers to register and log in" },
  { icon: CheckCircle2, text: "Track points accumulation and reward redemption" },
  { icon: Eye, text: "Provide a dashboard for businesses to manage programs" },
  { icon: Users, text: "Support multiple businesses within one platform" },
];
const nonFunctional = [
  { icon: Gauge, text: "Be responsive across mobile, tablet, and desktop" },
  { icon: Shield, text: "Ensure fast performance and scalability" },
  { icon: Zap, text: "Provide secure user authentication and data protection" },
  { icon: Lock, text: "Maintain high usability and intuitive UI/UX" },
  { icon: Eye, text: "Be reliable with minimal downtime" },
  { icon: Database, text: "Support future scalability (mobile apps, integrations)" },
];
function RequirementColumn({ title, items, delay, color }: { title: string; items: typeof functional; delay: number; color: string }) {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="glass rounded-2xl p-6 md:p-8 card-glow">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full mb-4"
      >
        <h3 className="text-lg font-display font-semibold text-foreground">{title}</h3>
        <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
      </button>
      <motion.div
        initial={false}
        animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <div className="space-y-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: delay + i * 0.1 }}
              className="flex items-start gap-3 group"
            >
              <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-4 h-4 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground font-body pt-1">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
export default function CapstoneRequirements() {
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
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">03</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">REQUIREMENTS</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-8">
          {isInView && (
            <>
              <RequirementColumn title="Functional Requirements" items={functional} delay={0.3} color="bg-primary/10" />
              <RequirementColumn title="Non-Functional Requirements" items={nonFunctional} delay={0.5} color="bg-accent/10" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}