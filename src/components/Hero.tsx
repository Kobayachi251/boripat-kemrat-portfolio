import { useEffect, useState } from 'react';
import { ArrowRight, FileText, Sparkles, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onExploreProjects: () => void;
  onContactMe: () => void;
}

export default function Hero({ onExploreProjects, onContactMe }: HeroProps) {
  const { language } = useLanguage();
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = [
    'IT Support Specialist',
    'Frontend Developer',
    'Next.js & React Developer',
    'Business Computing Graduate',
    'UI/UX Designer & Builder'
  ];

  const t = {
    badge: language === 'TH' 
      ? 'พร้อมเริ่มงาน IT Support & Developer' 
      : 'Ready for IT Support & Developer roles',
    pitch: language === 'TH'
      ? 'บัณฑิตคอมพิวเตอร์ธุรกิจ วิทยาลัยสันตพล ชอบดูแลระบบ แก้ปัญหาไอที และพัฒนาเว็บซัพพอร์ต'
      : 'Business Computing graduate. Passionate about IT support and web development.',
    goalLabel: language === 'TH' ? 'เป้าหมายการทำงาน / Career Goal' : 'Career Goal',
    goalDesc: language === 'TH'
      ? 'มุ่งมั่นเริ่มงาน IT Support เพื่อทำงานดูแลรักษาอุปกรณ์ คอมพิวเตอร์ติดตั้งซอฟต์แวร์ และผู้ใช้งานให้ราบรื่น'
      : 'Eager to work in IT Support, focusing on computer setups, software installs, and network maintenance.',
    exploreBtn: language === 'TH' ? 'ดูผลงานด้านล่าง' : 'Explore Projects',
    connectBtn: language === 'TH' ? 'คุยกับฉัน' : 'Connect with me',
    resumeBtn: language === 'TH' ? 'เปิดเรซูเม่' : 'View Resume',
    stackTitle: language === 'TH' ? 'คีย์เทคโนโลยีเวิร์กสเปซ' : 'Featured Stack Expertise',
    prefix: '> I am a '
  };

  // Typing effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentRole = roles[currentRoleIndex];
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, typedText.length + 1));
      }, 100);
    }

    if (!isDeleting && typedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRoleIndex]);

  return (
    <section id="home" className="relative min-h-[92vh] flex items-center justify-center bg-[#F5E6E2] overflow-hidden pt-16">
      {/* Decorative background grid and ambient lighting with pastel rose tone */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(214,162,152,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(214,162,152,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-40 pointer-events-none" 
      />
      <div 
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/45 rounded-full blur-[100px] pointer-events-none animate-pulse" 
        style={{ animationDuration: '8s' }}
      />
      <div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FAF2F0]/60 rounded-full blur-[100px] pointer-events-none animate-pulse" 
        style={{ animationDuration: '12s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 text-center">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 bg-white border border-[#E5C9C3] px-4 py-1.5 rounded-full text-xs font-semibold text-[#C28C81] mb-6 tracking-wider uppercase shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#C28C81] animate-pulse" />
          <span>{t.badge}</span>
        </motion.div>

        {/* Hero Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl text-[#2C1E38] tracking-tight leading-tight max-w-4xl mx-auto"
        >
          BORIPAT KEMRAT
          <span className="block mt-2 bg-gradient-to-r from-[#C28C81] to-[#2C1E38] bg-clip-text text-transparent font-sans tracking-wide">
            (BEAN)
          </span>
        </motion.h1>

        {/* Interactive Typing Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 text-xl sm:text-2xl font-sans text-[#2C1E38]/80 min-h-[40px] flex items-center justify-center space-x-1"
        >
          <span className="text-[#2C1E38]/50">{t.prefix}</span>
          <span className="text-[#C28C81] font-semibold">{typedText}</span>
          <span className="w-[3px] h-[24px] bg-[#C28C81] animate-pulse inline-block" />
        </motion.div>

        {/* Brief Pitch */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-[#2C1E38]/70 leading-relaxed font-sans"
        >
          {t.pitch}
        </motion.p>

        {/* Highlighted IT Support Objective in English */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 max-w-2xl mx-auto bg-white/80 backdrop-blur-xs border border-[#E5C9C3] p-4 rounded-2xl shadow-sm text-left relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C28C81]" />
          <div className="pl-3">
            <span className="text-[10px] font-mono font-bold text-[#C28C81] uppercase tracking-wider block mb-1">{t.goalLabel}</span>
            <p className="text-sm text-[#2C1E38] font-medium leading-relaxed font-sans">
              {t.goalDesc}
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          <button
            onClick={onExploreProjects}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-[#2C1E38] hover:bg-[#3d2b4e] active:translate-y-0.5 text-white font-bold rounded-xl transition-all duration-200 shadow-md shadow-[#2C1E38]/10 group cursor-pointer"
          >
            <span>{t.exploreBtn}</span>
            <ArrowRight className="w-4.5 h-4.5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onContactMe}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-[#FAF2F0] border border-[#E5C9C3] text-[#2C1E38] font-semibold rounded-xl transition-all active:translate-y-0.5 duration-200 group cursor-pointer"
          >
            <Send className="w-4.5 h-4.5 mr-2 text-[#C28C81] group-hover:text-[#2C1E38] transition-colors" />
            <span>{t.connectBtn}</span>
          </button>

          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-[#FAF2F0] hover:bg-[#F5E6E2] border border-[#E5C9C3] text-[#2C1E38] font-semibold rounded-xl transition-all active:translate-y-0.5 duration-200 cursor-pointer"
          >
            <FileText className="w-4.5 h-4.5 mr-2 text-[#C28C81]" />
            <span>{t.resumeBtn}</span>
          </a>
        </motion.div>

        {/* Stack Preview Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 border-t border-[#E5C9C3] pt-8"
        >
          <p className="text-xs font-mono tracking-widest text-[#2C1E38]/50 uppercase">{t.stackTitle}</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[#2C1E38]">
            {['Next.js', 'React.js', 'TypeScript', 'Prisma ORM', 'MySQL', 'XAMPP', 'Tailwind CSS'].map((tech) => (
              <span 
                key={tech} 
                className="bg-white border border-[#E5C9C3] text-[#2C1E38] px-3.5 py-1.5 rounded-lg text-sm font-mono tracking-tight hover:border-[#C28C81] hover:bg-[#FAF2F0] transition-all cursor-default shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
