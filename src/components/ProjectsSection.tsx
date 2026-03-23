import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, X, Layers, Palette, Database, Globe, Cpu } from 'lucide-react';

const projects = [
  { title: "Neural Canvas", desc: "AI-powered generative art platform with real-time collaboration", tech: ["React", "TensorFlow.js", "WebGL"], icon: Palette, color: "from-primary to-accent" },
  { title: "CloudForge", desc: "Infrastructure-as-code management dashboard with visual pipeline builder", tech: ["TypeScript", "AWS", "D3.js"], icon: Database, color: "from-glow-warm to-primary" },
  { title: "EcoTrack", desc: "Environmental monitoring system with IoT sensor integration and analytics", tech: ["React", "Node.js", "PostgreSQL"], icon: Globe, color: "from-accent to-primary" },
  { title: "QuantumUI", desc: "Design system and component library with 50+ accessible components", tech: ["React", "Storybook", "Tailwind"], icon: Layers, color: "from-primary to-glow-warm" },
  { title: "CyberShield", desc: "Network security monitoring tool with threat detection algorithms", tech: ["Python", "React", "ML"], icon: Cpu, color: "from-glow-accent to-primary" },
];

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);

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
            Work
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">
            THE GALLERY
          </h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className="glass card-glow rounded-xl p-6 cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${proj.color} flex items-center justify-center mb-4 opacity-80 group-hover:opacity-100 transition-opacity`}>
                <proj.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                {proj.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body mb-4 leading-relaxed">
                {proj.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {proj.tech.map((t) => (
                  <span key={t} className="text-xs font-body px-2 py-1 rounded bg-primary/10 text-primary/70">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass card-glow rounded-2xl p-8 max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${projects[selected].color} flex items-center justify-center`}>
                {(() => { const Icon = projects[selected].icon; return <Icon className="w-7 h-7 text-primary-foreground" />; })()}
              </div>
              <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">{projects[selected].title}</h3>
            <p className="text-muted-foreground font-body mb-4">{projects[selected].desc}</p>
            <p className="text-sm text-muted-foreground/70 font-body mb-6 leading-relaxed">
              This project showcases expertise in modern web technologies, thoughtful architecture, and attention to user experience. Built with scalability and performance as core priorities.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {projects[selected].tech.map((t) => (
                <span key={t} className="text-xs font-body px-3 py-1 rounded-full bg-primary/10 text-primary">
                  {t}
                </span>
              ))}
            </div>
            <button className="flex items-center gap-2 text-sm font-body text-primary hover:text-primary/80 transition-colors">
              <ExternalLink className="w-4 h-4" />
              View Project
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
