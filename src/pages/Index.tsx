import { Suspense } from 'react';
import ParticleBackground from '@/components/ParticleBackground';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ResumeSection from '@/components/ResumeSection';
import AcademicSection from '@/components/AcademicSection';
import ProjectsSection from '@/components/ProjectsSection';
import CapstoneSection from '@/components/CapstoneSection';
import ProfessionalSection from '@/components/ProfessionalSection';
import ClosingSection from '@/components/ClosingSection';
import ScrollProgress from '@/components/ScrollProgress';

const Index = () => {
  return (
    <div className="relative bg-background">
      <Suspense fallback={null}>
        <ParticleBackground />
      </Suspense>
      <ScrollProgress />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ResumeSection />
        <AcademicSection />
        <ProjectsSection />
        <CapstoneSection />
        <ProfessionalSection />
        <ClosingSection />
      </main>
    </div>
  );
};

export default Index;
