import { useState, useEffect } from 'react';
import { Menu, X, Code, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sec: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  const navLinks = language === 'TH' ? [
    { name: 'หน้าแรก', href: 'home' },
    { name: 'เกี่ยวกับฉัน', href: 'about' },
    { name: 'ทักษะ & เทค', href: 'skills' },
    { name: 'โปรเจกต์', href: 'projects' },
    { name: 'ประสบการณ์', href: 'experience' },
    { name: 'ติดต่อ', href: 'contact' },
  ] : [
    { name: 'Home', href: 'home' },
    { name: 'About', href: 'about' },
    { name: 'Skills & Tech', href: 'skills' },
    { name: 'Projects', href: 'projects' },
    { name: 'Experience', href: 'experience' },
    { name: 'Contact', href: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      setIsOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#E5C9C3] shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <div className="bg-[#FAF2F0] p-2 rounded-lg border border-[#E5C9C3] text-[#2C1E38]">
              <Terminal className="w-5 h-5 text-[#C28C81]" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-[#2C1E38] tracking-tight">
                BORIPAT<span className="text-[#C28C81] font-sans ml-1 text-sm font-semibold">(BEAN)</span>
              </span>
            </div>
          </motion.div>
 
          {/* Desktop Navigation & Lang Switcher */}
          <div className="hidden md:flex items-center space-x-4">
            <nav className="flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-[#2C1E38] font-bold' : 'text-[#2C1E38]/70 hover:text-[#2C1E38]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute inset-0 bg-[#D6A298]/20 border border-[#D6A298]/30 rounded-full -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>
            <div className="h-4 w-px bg-[#E5C9C3]" />
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-xs font-mono font-bold border border-[#E5C9C3] rounded-full bg-white hover:bg-[#FAF2F0] text-[#2C1E38] transition-all flex items-center gap-1 cursor-pointer active:scale-95 shadow-xs"
            >
              <span className={language === 'TH' ? 'text-[#C28C81] font-black' : 'text-[#2C1E38]/40'}>TH</span>
              <span className="text-[#2C1E38]/20">/</span>
              <span className={language === 'EN' ? 'text-[#C28C81] font-black' : 'text-[#2C1E38]/40'}>EN</span>
            </button>
          </div>
 
          {/* Mobile Menu & controls */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 text-xs font-mono font-bold border border-[#E5C9C3] rounded-lg bg-white text-[#2C1E38] flex items-center gap-0.5 active:scale-95"
            >
              <span className={language === 'TH' ? 'text-[#C28C81] font-bold' : 'text-[#2C1E38]/40'}>TH</span>
              <span className="text-[#2C1E38]/20">/</span>
              <span className={language === 'EN' ? 'text-[#C28C81] font-bold' : 'text-[#2C1E38]/40'}>EN</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-[#2C1E38]/80 hover:text-[#2C1E38] focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
 
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white border-b border-[#E5C9C3] shadow-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FAF2F0] text-[#2C1E38] border-l-4 border-[#C28C81]'
                        : 'text-[#2C1E38]/80 hover:bg-[#FAF2F0] hover:text-[#2C1E38]'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
