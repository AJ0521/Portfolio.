import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Pencil, Palette, Layers } from 'lucide-react';
const mockups = [
  { title: "Low-Fidelity Wireframe — Dashboard", category: "Wireframe", icon: Pencil, image: "/mockup1.jpeg", description: "Initial dashboard layout exploring navigation patterns and content hierarchy." },
  { title: "Low-Fidelity Wireframe — Task Board", category: "Wireframe", icon: Pencil, image: "/mockup2.jpeg", description: "Kanban board wireframe with drag-and-drop zones and task card structure." },
  { title: "High-Fidelity — Dashboard", category: "Mockup", icon: Palette, image: "/mockup3.jpeg", description: "Polished dashboard with real-time analytics, charts, and team activity feed." },
  { title: "High-Fidelity — AI Suggestions Panel", category: "Mockup", icon: Palette, image: "/mockup4.jpeg", description: "AI-powered suggestions sidebar with confidence scores and quick-apply actions." },
  { title: "UI Iteration — Dark Theme", category: "Iteration", icon: Layers, image: "/mockup5.jpeg", description: "Refined dark theme with improved contrast ratios and glow accents." },
  { title: "UI Iteration — Mobile Responsive", category: "Iteration", icon: Layers, image: "/mockup6.jpeg", description: "Mobile-first responsive design with bottom navigation and compact cards." },
  { title: "Additional Mockup 07", category: "Mockup", icon: Palette, image: "/mockup7.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 08", category: "Mockup", icon: Palette, image: "/mockup8.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 09", category: "Mockup", icon: Palette, image: "/mockup9.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 10", category: "Mockup", icon: Palette, image: "/mockup10.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 11", category: "Mockup", icon: Palette, image: "/mockup11.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 12", category: "Mockup", icon: Palette, image: "/mockup12.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
  { title: "Additional Mockup 13", category: "Mockup", icon: Palette, image: "/mockup13.jpeg", description: "Additional visual exploration for the capstone interface and layout system." },
];
export default function CapstoneMockups() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<number | null>(null);
  const navigate = (dir: number) => {
    if (selected === null) return;
    setSelected((selected + dir + mockups.length) % mockups.length);
  };
  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">05</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">WIREFRAMES & MOCKUPS</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockups.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              className="glass rounded-2xl overflow-hidden card-glow cursor-pointer group"
              onClick={() => setSelected(i)}
            >
              <div className="aspect-[4/3] bg-secondary/50 flex items-center justify-center">
                {m.image ? (
                  <img src={m.image} alt={m.title} className="w-full h-full object-contain" />
                ) : (
                  <div className="text-center">
                    <m.icon className="w-10 h-10 text-primary/30 mx-auto mb-2 group-hover:text-primary/50 transition-colors" />
                    <span className="text-xs text-muted-foreground/40 font-body">Upload mockup image</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <span className="text-[10px] font-body tracking-widest uppercase text-primary/60">{m.category}</span>
                <h4 className="text-sm font-display font-semibold text-foreground mt-1">{m.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Fullscreen preview */}
      {selected !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-background/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <button onClick={() => setSelected(null)} className="absolute top-6 right-6 w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center text-foreground hover:bg-secondary transition-colors z-10">
            <X className="w-5 h-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(-1); }} className="absolute left-4 md:left-8 w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center text-foreground hover:bg-secondary transition-colors z-10">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(1); }} className="absolute right-4 md:right-8 w-10 h-10 rounded-full bg-secondary/80 flex items-center justify-center text-foreground hover:bg-secondary transition-colors z-10">
            <ChevronRight className="w-5 h-5" />
          </button>
          <motion.div
            key={selected}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass rounded-2xl p-6 md:p-8 max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-video bg-secondary/50 rounded-xl flex items-center justify-center mb-6 overflow-hidden">
              {mockups[selected].image ? (
                <img src={mockups[selected].image} alt={mockups[selected].title} className="w-full h-full object-contain" />
              ) : (
                (() => { const Icon = mockups[selected].icon; return <Icon className="w-16 h-16 text-primary/20" />; })()
              )}
            </div>
            <span className="text-xs font-body tracking-widest uppercase text-primary/60">{mockups[selected].category}</span>
            <h3 className="text-xl font-display font-bold text-foreground mt-1 mb-2">{mockups[selected].title}</h3>
            <p className="text-muted-foreground font-body">{mockups[selected].description}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
