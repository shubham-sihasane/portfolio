import React, { useState } from 'react';
import { portfolioData } from '../data/mock';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import CertificationsSection from './CertificationsSection';
import TestimonialsSection from './TestimonialsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main>
        <HeroSection id="home" />
        <AboutSection id="about" />
        <SkillsSection id="skills" />
        <ExperienceSection id="experience" />
        <ProjectsSection id="projects" />
        <CertificationsSection id="certifications" />
        <TestimonialsSection id="testimonials" />
        <ContactSection id="contact" />
      </main>
      
      <Footer />
    </div>
  );
};

export default Portfolio;