/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Multi-section Intersection Observer for automatic active-header status tracking
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // focused viewport height trigger
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        countObserver.observe(element);
      }
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          countObserver.unobserve(element);
        }
      });
    };
  }, []);

  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection('projects');
    }
  };

  const handleContactMe = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection('contact');
    }
  };

  return (
    <div className="bg-[#F5E6E2] min-h-screen text-[#2C1E38] selection:bg-[#D6A298]/30 selection:text-[#2C1E38] font-sans antialiased overflow-x-hidden">
      {/* Absolute top glow layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,162,152,0.15),transparent_40%)] pointer-events-none" />
      
      {/* Navigation Header */}
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />
      
      {/* Sections Layout */}
      <main>
        <Hero onExploreProjects={handleExploreProjects} onContactMe={handleContactMe} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

