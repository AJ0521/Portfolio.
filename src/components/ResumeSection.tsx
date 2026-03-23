import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  { year: "2024 – Present", role: "Full-Stack Developer", company: "ScriptOrbit Technologies", description: "Leading development of AI-powered web platforms. Architecting microservices and managing cross-functional teams." },
  { year: "2021 – 2023", role: "High school diploma", company: "Jarvis Collegiate Institute", description: "   " },
  { year: "2020 – 2021", role: "UI/UX Designer", company: "CAD Group", description: "Lerned UI/UX design and designed and implemented user-friendly interfaces for web and mobile applications." },
  { year: "2019 – 2020", role: "Data Analyst", company: "Infinit solutions", description: "Learned data analysis and data visualization and worked on a project to analyze the data and make a report." },
  { year: "2018 – 2019", role: "High school diploma", company: "Narayana high school", description: "Completed my high school education and passed with flying colors." },
];

export default function ResumeSection() {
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
          <span className="text-xs font-body tracking-[0.3em] uppercase text-primary/60 block mb-3">
            Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">
            THE JOURNEY
          </h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-accent/30 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative flex items-start mb-12 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-row`}
            >
              {/* Node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary pulse-glow z-10" />

              <div className={`ml-16 md:ml-0 md:w-[45%] ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className="glass card-glow rounded-xl p-6">
                  <div className={`flex items-center gap-2 mb-2 text-primary/70 text-sm ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="font-body">{exp.year}</span>
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-1">
                    {exp.role}
                  </h3>
                  <div className={`flex items-center gap-2 mb-3 text-accent text-sm ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Briefcase className="w-3.5 h-3.5" />
                    <span className="font-body">{exp.company}</span>
                  </div>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
