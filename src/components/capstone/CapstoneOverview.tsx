import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Lightbulb, AlertTriangle, Target, Cpu } from 'lucide-react';
const overviewItems = [
  {
    icon: Lightbulb,
    title: "Project Summary",
    text: "The Anexcial – Universal Loyalty Web App is a community-driven digital platform designed to unify loyalty programs for multiple small businesses into a single, accessible web application. Developed by Team T39 at George Brown College, the project aims to eliminate the need for separate apps or traditional punch cards by offering a centralized system where customers can track rewards, access promotions, and engage with local businesses.The platform is accessible Mobile Web with “Add to Home Screen” functionality, ensuring a seamless and app-like experience without requiring installation. It focuses on affordability, scalability, and community engagement.",
  },
  {
    icon: AlertTriangle,
    title: "Problem Statement",
    text: "Small businesses and customers currently face significant challenges with existing loyalty systems Small businesses cannot afford to build and maintain their own loyalty apps. Customers struggle with managing multiple apps or paper-based loyalty cards. This fragmentation leads to reduced customer retention, limited marketing reach, and poor user experience. Core Problem: The problem of fragmented and costly loyalty programs affects both small business owners and customers, resulting in inefficiency and frustration.",
  },
  {
    icon: Target,
    title: "Objectives",
    text: "The project aims to develop a responsive web application accessible across all devices, enable businesses to easily create and manage loyalty programs, provide customers with a single unified account for multiple businesses, implement efficient reward tracking and redemption features, and enhance user engagement through community features like reviews, sharing, and recommendations.",
  },
  {
    icon: Cpu,
    title: "Technologies Used",
    text: "The project uses HTML, CSS, and JavaScript for the frontend, with PHP or Node.js for backend development, and a MySQL (or similar) relational database for data management. It is built as a web-based Progressive Web App (PWA) with add-to-home-screen functionality, uses GitHub for version control, and design tools like Figma for UI/UX design.",
  },
];
export default function CapstoneOverview() {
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
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">01</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">PROJECT OVERVIEW</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {overviewItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="glass rounded-2xl p-8 card-glow group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground">{item.title}</h3>
              </div>
              <p className="text-muted-foreground font-body leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}