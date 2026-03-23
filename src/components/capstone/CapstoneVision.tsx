import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Heart, Compass, Users } from 'lucide-react';

const visionBlocks = [
  {
    icon: Heart,
    title: "Motivation",
    text: "The motivation behind Anexcial is to solve real-world problems faced by small businesses that lack resources to build digital loyalty systems, while also simplifying the experience for customers.",
  },
  {
    icon: Compass,
    title: "Purpose & Goals",
    text: "The purpose is to create a centralized loyalty ecosystem where businesses and customers can interact efficiently without technological or financial barriers. ",
  },
  { 
    icon: Users,
    title: "Target Audience",
    text: "Primary Users: Small business owners and managers who want to offer loyalty programs to their customers. Secondary Users: Customers who want to earn rewards and redeem them at participating businesses. ",
  },
];
export default function CapstoneVision() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section className="section-container" ref={ref}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div

          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-accent/60 block mb-3">02</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">PROJECT VISION</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="space-y-8">
          {visionBlocks.map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.2 }}
              className="glass rounded-2xl p-8 md:p-10 card-glow flex flex-col md:flex-row items-start gap-6"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <block.icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">{block.title}</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-lg">{block.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
