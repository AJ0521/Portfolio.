import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const credentials = [
  { icon: GraduationCap, title: "Computer Programming and Analysis ", institution: "George Brown College", year: "Present", type: "Advanced Diploma" },
  { icon: GraduationCap, title: "B.Sc. Software Engineering", institution: "Jarvis Collegiate Institute", year: "2023", type: "Secondary School Diploma" },
  { icon: Award, title: "Auto CAD", institution: "AutoCAD Centre", year: "2021", type: "Certificate" },
  { icon: Award, title: "Google Cloud Professional", institution: "Google", year: "2022", type: "Certificate" },
  { icon: BookOpen, title: "Dean's List – Academic Excellence", institution: "George Brown College", year: "2024", type: "Award" },
  { icon: Award, title: "EAMCET", institution: "JNTUK", year: "2020", type: "Award" },
];

export default function AcademicSection() {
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
            Credentials
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text mb-4">
            THE ARCHIVE
          </h2>
          <div className="glow-line w-24 mx-auto" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {credentials.map((cred, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass card-glow rounded-xl p-6 group cursor-default"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <cred.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs font-body tracking-wider uppercase text-accent/70 bg-accent/10 px-2 py-1 rounded">
                  {cred.type}
                </span>
              </div>
              <h3 className="text-base font-display font-semibold text-foreground mb-1">
                {cred.title}
              </h3>
              <p className="text-sm text-muted-foreground font-body">{cred.institution}</p>
              <p className="text-xs text-primary/50 font-body mt-2">{cred.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
