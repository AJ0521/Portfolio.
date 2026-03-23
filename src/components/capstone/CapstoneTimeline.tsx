import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Flag, Code, TestTube, Rocket, CheckCircle2 } from 'lucide-react';
const milestones = [
  { icon: Flag, title: "Project Kickoff", date: "Week 1–2", description: "Requirements gathering, stakeholder interviews, and initial project planning with sprint definitions.", status: "complete" },
  { icon: Code, title: "Core Development", date: "Week 3–8", description: "Built microservices architecture, real-time WebSocket layer, and foundational React component library.", status: "complete" },
  { icon: TestTube, title: "AI Integration & Testing", date: "Week 9–12", description: "Integrated TensorFlow.js ML pipeline, wrote comprehensive test suites, and performed load testing.", status: "complete" },
  { icon: Rocket, title: "Deployment & Optimization", date: "Week 13–14", description: "Containerized with Docker, deployed to AWS with CI/CD pipeline, and optimized for performance.", status: "complete" },
  { icon: CheckCircle2, title: "Final Review & Delivery", date: "Week 15–16", description: "User acceptance testing, documentation, presentation preparation, and final project handoff.", status: "complete" },
];
export default function CapstoneTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">07</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">DEVELOPMENT PROGRESS</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent md:-translate-x-px" />
          <div className="space-y-12">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-5 md:left-1/2 w-3 h-3 rounded-full bg-primary border-2 border-background -translate-x-1.5 mt-2 z-10" />
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-[45%] ${isLeft ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
                    <div className={`glass rounded-xl p-6 card-glow ${isLeft ? '' : ''}`}>
                      <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'md:justify-end' : ''}`}>
                        <m.icon className="w-4 h-4 text-primary" />
                        <span className="text-xs font-body text-primary/60">{m.date}</span>
                      </div>
                      <h4 className="text-base font-display font-semibold text-foreground mb-2">{m.title}</h4>
                      <p className="text-sm text-muted-foreground font-body">{m.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
