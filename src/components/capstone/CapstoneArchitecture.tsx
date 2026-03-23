import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Layers, GitBranch, Network, X, ZoomIn } from 'lucide-react';
const diagrams = [
  {
    icon: Layers,
    title: "System Architecture",
    description: "Microservices-based architecture with API Gateway, message queue, and ML pipeline",
    placeholder: <img src="/public/SystemArchitecture.jpeg" alt="Architecture" className="w-full h-full object-cover" />,
  },
  {
    icon: GitBranch,
    title: "Data Flow",
    description: "Real-time data flow from client through WebSocket to processing pipeline",
    placeholder: <img src="/public/DataFlow.jpeg" alt="Architecture" className="w-full h-full object-cover" />,
  },
  {
    icon: Network,
    title: "Component Diagram",
    description: "Modular component structure with shared state management and service layers",
    placeholder:  <img src="/public/ComponentDiagram.jpeg" alt="Architecture" className="w-full h-full object-cover" />,
  },
];
export default function CapstoneArchitecture() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);
  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">04</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">SYSTEM DESIGN</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {diagrams.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass rounded-2xl overflow-hidden card-glow group cursor-pointer"
              onClick={() => setLightbox(i)}
            >
              <div className="aspect-[4/3] bg-secondary/50 flex items-center justify-center relative overflow-hidden">
                <div className="text-center p-6">
                  <d.icon className="w-12 h-12 text-primary/40 mx-auto mb-3" />
                  <p className="text-sm text-muted-foreground/60 font-body">{d.placeholder}</p>
                  <p className="text-xs text-muted-foreground/40 font-body mt-1"></p>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <ZoomIn className="w-8 h-8 text-primary/60" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-base font-display font-semibold text-foreground mb-2">{d.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{d.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Lightbox Modal */}
      {lightbox !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-2xl p-8 max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center mb-6">
              <div className="text-center">
                {(() => { const Icon = diagrams[lightbox].icon; return <Icon className="w-16 h-16 text-primary/30 mx-auto mb-4" />; })()}
                <p className="text-muted-foreground/60 font-body">{diagrams[lightbox].placeholder}</p>
                <p className="text-xs text-muted-foreground/40 font-body mt-1"></p>
              </div>
            </div>
            <h3 className="text-xl font-display font-bold text-foreground mb-2">{diagrams[lightbox].title}</h3>
            <p className="text-muted-foreground font-body">{diagrams[lightbox].description}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
