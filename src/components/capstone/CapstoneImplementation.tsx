import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Monitor, Server, Database, Globe } from 'lucide-react';
const tabs = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Monitor,
    content: {
      description: "Built with React 18 and TypeScript using a component-driven architecture with lazy loading and code splitting for optimal performance.",
      features: [
        "React Three Fiber for 3D interactive elements",
        "Framer Motion for fluid animations and transitions",
        "TailwindCSS with custom design system tokens",
        "WebSocket integration for real-time collaboration",
        "Custom drag-and-drop kanban implementation",
      ],
    },
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    content: {
      description: "Node.js microservices architecture with Express.js, featuring an API gateway pattern for routing and load balancing.",
      features: [
        "RESTful API with GraphQL layer for complex queries",
        "JWT authentication with refresh token rotation",
        "Redis caching for session management",
        "Message queue (RabbitMQ) for async processing",
        "ML pipeline integration via Python microservice",
      ],
    },
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    content: {
      description: "PostgreSQL as the primary datastore with Redis for caching and real-time data, following a normalized schema design.",
      features: [
        "Normalized relational schema with optimized indexes",
        "Row-level security for multi-tenant data isolation",
        "Automated migrations with version control",
        "Real-time subscriptions via PostgreSQL LISTEN/NOTIFY",
        "Point-in-time recovery and automated backups",
      ],
    },
  },
  {
    id: 'apis',
    label: 'APIs',
    icon: Globe,
    content: {
      description: "Well-documented APIs with OpenAPI 3.0 specification, versioned endpoints, and comprehensive error handling.",
      features: [
        "OpenAPI 3.0 documentation with Swagger UI",
        "Rate limiting and request throttling",
        "Webhook support for third-party integrations",
        "OAuth 2.0 for external service authorization",
        "Comprehensive logging and monitoring",
      ],
    },
  },
];
export default function CapstoneImplementation() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState('frontend');
  const active = tabs.find(t => t.id === activeTab)!;
  return (
    <section className="section-container" ref={ref}>
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">06</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">IMPLEMENTATION</h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>
        {/* Tab bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body transition-all duration-300 ${
                activeTab === t.id
                  ? 'bg-primary/15 text-primary border border-primary/30'
                  : 'bg-secondary/50 text-muted-foreground border border-transparent hover:border-primary/10'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </motion.div>
        {/* Tab content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-2xl p-8 md:p-10 card-glow"
        >
          <div className="flex items-center gap-3 mb-4">
            <active.icon className="w-6 h-6 text-primary" />
            <h3 className="text-xl font-display font-semibold text-foreground">{active.label}</h3>
          </div>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">{active.content.description}</p>
          <div className="space-y-3">
            {active.content.features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span className="text-sm text-muted-foreground font-body">{f}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
