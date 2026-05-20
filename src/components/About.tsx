import { motion } from 'motion/react';
import { User, GraduationCap, MapPin, Award, Calendar, Music, Film, Plane, BookOpen, Gamepad2, Code, Database, Sparkles, Smile } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { language } = useLanguage();

  const stats = [
    { 
      label: language === 'TH' ? 'ระดับการศึกษา' : 'Degree', 
      value: language === 'TH' ? 'บธ.บ. (เทคโนโลยีดิจิทัล)' : 'B.B.A. (Digital Technology)', 
      icon: GraduationCap 
    },
    { 
      label: language === 'TH' ? 'เกรดเฉลี่ย' : 'GPA', 
      value: '3.14 / 4.00', 
      icon: Award 
    },
    { 
      label: language === 'TH' ? 'ปีที่จบ' : 'Graduation', 
      value: language === 'TH' ? 'ปีการศึกษา 2568' : 'Class of 2025', 
      icon: Calendar 
    },
    { 
      label: language === 'TH' ? 'ที่อยู่ปัจจุบัน' : 'Location', 
      value: language === 'TH' ? 'อุดรธานี, ประเทศไทย' : 'Udon Thani, Thailand', 
      icon: MapPin 
    },
  ];

  const corePillars = [
    {
      title: language === 'TH' ? 'งานเทคนิคอลซัพพอร์ต' : 'Technical Support',
      desc: language === 'TH' 
        ? 'ดูแลความพร้อมของคอมพิวเตอร์ ระบบปฏิบัติการ ซอฟต์แวร์ และอุปกรณ์ใช้งาน'
        : 'Maintaining hardware setups, OS configurations, and user support.',
      icon: Sparkles,
      accent: 'text-[#C28C81] border-[#E5C9C3] bg-white'
    },
    {
      title: language === 'TH' ? 'ฐานข้อมูลและระบบเบื้องหลัง' : 'Databases & Local Systems',
      desc: language === 'TH' 
        ? 'ออกแบบ ตรวจสอบ และจัดการฐานข้อมูลจำลองผ่าน XAMPP และ phpMyAdmin'
        : 'Handling database schemas and local XAMPP/MySQL environments.',
      icon: Database,
      accent: 'text-[#C28C81] border-[#E5C9C3] bg-white'
    },
    {
      title: language === 'TH' ? 'เขียนเว็บแอปพลิเคชันช่วยเหลือ' : 'Utility Frontend Support',
      desc: language === 'TH' 
        ? 'พัฒนาเว็บไซต์หรือแดชบอร์ดซัพพอร์ตองค์กรด้วย React, Next.js และ Tailwind'
        : 'Building web apps and dashboards using React, Next.js, and Tailwind CSS.',
      icon: Code,
      accent: 'text-[#C28C81] border-[#E5C9C3] bg-white'
    }
  ];

  const hobbies = [
    {
      title: language === 'TH' ? 'ฟังเพลงสบายๆ' : 'Music & Beats',
      description: language === 'TH' 
        ? 'ชอบเปิดเพลงสร้างสมาธิระหว่างเขียนโค้ดหรือดูแลระบบคอมพิวเตอร์'
        : 'Looping cozy beats to maintain focus during complex tasks.',
      icon: Music,
      accent: 'border-[#E5C9C3] text-[#2C1E38] bg-white',
      favourite: 'Lo-Fi Loops'
    },
    {
      title: language === 'TH' ? 'ภาพยนตร์ไซไฟ' : 'Movies & Sci-Fi',
      description: language === 'TH'
        ? 'รับชมเรื่องราวแปลกใหม่เพื่อแรงบันดาลใจการออกแบบแอปพลิเคชัน'
        : 'Gaining creative ideas and visual designs from science fiction.',
      icon: Film,
      accent: 'border-[#E5C9C3] text-[#2C1E38] bg-white',
      favourite: 'Interstellar'
    },
    {
      title: language === 'TH' ? 'ท่องเที่ยวธรรมชาติ' : 'Travel & Nature',
      description: language === 'TH'
        ? 'พักผ่อนสายตาและรับพลังงานจากธรรมชาติเพื่อเติมพลังชีวิต'
        : 'Refreshing perspective and resetting energy in scenic trails.',
      icon: Plane,
      accent: 'border-[#E5C9C3] text-[#2C1E38] bg-white',
      favourite: 'Nature trails'
    },
    {
      title: language === 'TH' ? 'เล่นเกมพัฒนาสมอง' : 'Strategy Games',
      description: language === 'TH'
        ? 'ฝึกคิดตรรกะและการจัดสรรทรัพยากรผ่านวิดีโอเกมแนววางแผน'
        : 'Analyzing strategy, logic, and resources in simulation games.',
      icon: Gamepad2,
      accent: 'border-[#E5C9C3] text-[#2C1E38] bg-white',
      favourite: 'Simulation'
    }
  ];

  return (
    <section id="about" className="py-20 bg-[#FAF2F0] border-t border-[#E5C9C3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 text-[#C28C81] font-mono text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-[#E5C9C3] shadow-sm"
          >
            <User className="w-3.5 h-3.5" />
            <span>{language === 'TH' ? 'ข้อมูลส่วนตัว' : 'Profile Identity'}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
          >
            {language === 'TH' ? 'เกี่ยวกับฉัน' : 'About Me'}
          </motion.h2>
        </div>

        {/* Layout Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Block - Personal Pitch & stats */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-[#2C1E38] tracking-tight flex items-center gap-2">
                <Smile className="w-5 h-5 text-[#C28C81]" />
                {language === 'TH' ? 'ความรู้คอมพิวเตอร์ x ทักษะไอทีซัพพอร์ต' : 'Business Technology & Practical Tech Support'}
              </h3>
              <p className="text-sm text-[#2C1E38]/80 leading-relaxed font-sans">
                {language === 'TH' 
                  ? 'บัณฑิตวิทยาลัยเทคโนโลยีสันตพล รักงานด้านเทคนิค การแก้ปัญหา และพร้อมสนับสนุนระบบไอทีให้ราบรื่น' 
                  : 'Digital Technology graduate from Santapol College. Passionate about computer diagnostics, troubleshooting, and direct user support.'}
              </p>
              <div className="bg-[#FAF2F0] border-l-4 border-[#C28C81] p-3 rounded-r-lg shadow-xs my-2">
                <p className="text-xs text-[#2C1E38] font-medium font-sans">
                  <strong>{language === 'TH' ? 'เป้าหมายสูงสุด:' : 'Objective:'}</strong>{' '}
                  {language === 'TH'
                    ? 'มุ่งมั่นในสายงาน IT Support เพื่อช่วยดูแล อุปกรณ์คอมพิวเตอร์ ซอฟต์แวร์ และช่วยพยุงระบบของบริษัทให้ราบรื่นในวันต่อวัน'
                    : 'Aims to enter an IT Support role to assist users, monitor server operations, and support daily workflows.'}
                </p>
              </div>
            </motion.div>

            {/* Core Pillars */}
            <div className="space-y-3.5 pt-2">
              {corePillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 * idx }}
                    className="flex gap-4 p-4 rounded-xl border border-[#E5C9C3] bg-white hover:bg-[#FAF2F0]/50 transition-all cursor-default shadow-sm"
                  >
                    <div className={`p-2.5 rounded-lg border max-h-fit shrink-0 ${pillar.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#2C1E38]">{pillar.title}</h4>
                      <p className="text-xs text-[#2C1E38]/70 mt-1 leading-relaxed font-sans">{pillar.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-3.5 pt-2">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.4, delay: 0.05 * idx }}
                    className="bg-white border border-[#E5C9C3] p-3.5 rounded-xl shadow-sm"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-[#FAF2F0] rounded-lg border border-[#E5C9C3] text-[#C28C81]">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono text-[#2C1E38]/50 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-xs font-bold text-[#2C1E38]">{stat.value}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Block - Profile card & Hobbies Grid */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              className="bg-white border border-[#E5C9C3] p-5 sm:p-6 rounded-2xl relative overflow-hidden shadow-sm"
            >
              {/* Profile Card Header */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-[#2C1E38] flex items-center justify-center font-display font-black text-white text-base shadow-inner uppercase">
                  BK
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-[#2C1E38]">Boripat Kemrat</h4>
                  <p className="text-[11px] font-mono text-[#C28C81]">@Kobayachi251 • IT Support & Web</p>
                </div>
              </div>

              <blockquote className="mt-3.5 border-l-2 border-[#C28C81] pl-3 py-1 text-[#2C1E38]/70 font-mono text-xs leading-relaxed italic">
                {language === 'TH' 
                  ? '"การแก้ปัญหาอย่างละเอียด คือหัวใจของความราบรื่นในระบบไอที"'
                  : '"Great tech support is about solving problems with focus and patience."'}
              </blockquote>

              <div className="mt-5">
                <h5 className="text-[10px] font-mono uppercase tracking-widest text-[#2C1E38]/50 mb-3 block">
                  {language === 'TH' ? 'ไลฟ์สไตล์และกิจกรรม' : 'Hobbies & Comfort Zone'}
                </h5>
                <div className="flex flex-col gap-2.5">
                  {hobbies.map((hobby, idx) => {
                    const Icon = hobby.icon;
                    return (
                      <div
                        key={idx}
                        className={`flex gap-3 p-3 rounded-lg border transition-all ${hobby.accent} hover:border-[#C28C81] group cursor-default shadow-sm`}
                      >
                        <div className="p-1.5 bg-[#FAF2F0] rounded shrink-0 border border-[#E5C9C3] text-[#C28C81]">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <h6 className="text-xs font-bold text-[#2C1E38]">{hobby.title}</h6>
                            <span className="text-[9px] text-[#2C1E38]/50 italic font-mono shrink-0">
                              {hobby.favourite}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#2C1E38]/75 mt-0.5 leading-relaxed font-sans">
                            {hobby.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
