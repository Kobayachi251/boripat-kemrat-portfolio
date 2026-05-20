import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Server, Layers, Chrome } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface SkillItem {
  name: string;
  level: number;
  description: string;
}

export default function Skills() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'design' | 'business'>('frontend');

  const skillCategories = {
    frontend: {
      title: language === 'TH' ? 'ส่วนหน้าเว็บไซต์ (Frontend)' : 'Frontend & UI Core',
      icon: Chrome,
      description: language === 'TH' 
        ? 'ออกแบบและพัฒนาหน้าเว็บไซต์ที่ตอบสนองดีเยี่ยมและใช้งานง่ายบนทุกอุปกรณ์'
        : 'Designing clean, responsive web layouts with modern user experiences.',
      skills: [
        { name: 'React.js / Next.js', level: 85, description: language === 'TH' ? 'พัฒนาเว็บบอร์ด โครงสร้างเว็บเพจ และเขียนเว็บพอร์ทัล' : 'Reactive states and user layout routing structure.' },
        { name: 'TypeScript', level: 80, description: language === 'TH' ? 'ช่วยให้โค้ดมีความปลอดภัย ลุยงานโค้ดระบบไม่มีบั๊กกวนใจ' : 'Type safety standards preventing unexpected runtime mistakes.' },
        { name: 'Tailwind CSS', level: 90, description: language === 'TH' ? 'รังสรรค์ดีไซน์และระยะห่างระดับเม็ดพิกเซลดั่งใจด้วยโค้ดคลีน' : 'Fluid styling, customizable color schemes, and swift paddings.' },
        { name: 'HTML5 & CSS3', level: 90, description: language === 'TH' ? 'สร้างโครงหน้าเพจมาตรฐานร่วมกับแอนิเมชันเอฟเฟ็กต์ขั้นสูง' : 'Semantic document tree paired with modern layouts.' },
        { name: 'Responsive Design', level: 95, description: language === 'TH' ? 'จัดเรียงโครงหน้าจอให้สวยงามและพร้อมใช้บนมือถือทุกรุ่น' : 'Polishing interface layouts to look superb across all devices.' }
      ]
    },
    backend: {
      title: language === 'TH' ? 'ฐานข้อมูลและระบบหลังบ้าน' : 'Database & Local Dev',
      icon: Server,
      description: language === 'TH'
        ? 'ตรวจสอบและรันฐานข้อมูล เชื่อมโยงความสัมพันธ์ และแบ็กอัปข้อมูลเป็นระเบียบ'
        : 'Managing relational databases, local servers, and structured query backups.',
      skills: [
        { name: 'Prisma ORM', level: 80, description: language === 'TH' ? 'ตัวกลางช่วยดึงข้อมูลจาก SQL ด้วยภาษาแบบโมเดิร์นคลีน' : 'TypeScript-based database bridge and lightweight schema controllers.' },
        { name: 'MySQL Database', level: 75, description: language === 'TH' ? 'ออกแบบความสัมพันธ์ตาราง เก็บข้อมูลปลอดภัย ค้นหาข้อมูลได้ไว' : 'Structured query setups, relational key linkages, and indexing.' },
        { name: 'XAMPP Local Server', level: 85, description: language === 'TH' ? 'รันตัวเซิร์ฟเวอร์จำลองบนเครื่องเพื่อจำลองการเทสและทำงานส่ง' : 'Locally running Apache server ports and database hosts.' },
        { name: 'phpMyAdmin Tools', level: 85, description: language === 'TH' ? 'หน้าเว็บตรวจสอบตาราง จัดตรรกะข้อมูล และแบ็กอัปยอดฮิต' : 'Graphical SQL dashboard to browse rows and manage backups.' },
        { name: 'Git & GitHub', level: 80, description: language === 'TH' ? 'ควบคุมประวัติการพัฒนา คลังโค้ด พร้อมส่งงานพอร์ตฟอลิโอ' : 'Local git history, clean pull requests, and online repositories.' }
      ]
    },
    design: {
      title: language === 'TH' ? 'เครื่องมือดีไซน์ภาพลักษณ์' : 'Creative Design & UI',
      icon: Layers,
      description: language === 'TH'
        ? 'ออกแบบสื่อแบนเนอร์ ภาพต้นแบบแอปพลิเคชัน และชุดสีสำหรับงานไอที'
        : 'Crafting engaging visuals, pairing typography, and designing mockups.',
      skills: [
        { name: 'UI/UX Principles', level: 80, description: language === 'TH' ? 'จับคู่ชุดสีที่สบายตา วางปุ่มเหมาะสม ให้คนเข้าใช้งานได้สมบูรณ์' : 'Familiar with user habits, accessibility colors, and modern grids.' },
        { name: 'Canva Design', level: 85, description: language === 'TH' ? 'ทำสไลด์ชิ้นงานสวยๆ ดีไซน์พรีเซนต์เพื่ออวยยอดแชร์และโซเชียล' : 'Fast visual boards, graphic layouts, and client presentations.' },
        { name: 'Adobe Photoshop', level: 80, description: language === 'TH' ? 'ลบภาพพื้นหลัง รีทัชแสง สเกลขนาด และสร้างความคมชัดของหน้าตา' : 'Image editing, backdrop transparent cleaning, and asset optimization.' },
        { name: 'Figma Prototyping', level: 75, description: language === 'TH' ? 'วางหน้าแอปพลิเคชันอย่างราบรื่นให้ได้ภาพรวมก่อนโค้ดดิ้ง' : 'Conceptual wireframing and clickable screen mockups.' }
      ]
    },
    business: {
      title: language === 'TH' ? 'งานสนับสนุนและคอมพิวเตอร์เพื่อธุรกิจ' : 'Support & Business Computing',
      icon: Cpu,
      description: language === 'TH'
        ? 'วิเคราะห์ความต้องการขององค์กร จัดการงานคอมพิวเตอร์ และซัพพอร์ตระบบเอกสาร'
        : 'Combining business workflows, workspace helpdesk diagnostics, and computer troubleshooting.',
      skills: [
        { name: 'Business Computing', level: 85, description: language === 'TH' ? 'ประยุกต์เป้าหมายทิศทางขององค์กรให้ออกมาเป็นโครงระบบงาน' : 'Structuring office procedures into friendly development schedules.' },
        { name: 'General IT Helpdesk', level: 90, description: language === 'TH' ? 'สื่อสารอย่างเป็นมิตร อธิบายปัญหาและเทคนิคยากๆ ให้คนทั่วไปเข้าใจง่าย' : 'Helpful, warm communication to explain and repair users issues.' },
        { name: 'Technical Diagnostics', level: 85, description: language === 'TH' ? 'ค้นหาสาเหตุอาการคอมช้า โปรแกรมเด้ง และช่วยวิเคราะห์ปัญหาตรงจุด' : 'Investigating slow PCs, updating drivers, and maintaining systems.' },
        { name: 'Fast Technical Adaptation', level: 95, description: language === 'TH' ? 'เรียนรู้คลาวด์ แพลตฟอร์มบริการ หรือฮาร์ดแวร์ใหม่ๆ ได้รวดเร็วสุดยอด' : 'Adopting modern software solutions to manage user queries efficiently.' }
      ]
    }
  };

  const localArchitectureParts = [
    {
      id: 'frontend',
      title: language === 'TH' ? '1. ส่วนอินเตอร์เฟส React' : '1. React Interface',
      role: language === 'TH' ? 'แสดงผลหน้าเว็บ' : 'Client Interface',
      tech: 'Next.js / Tailwind',
      desc: language === 'TH' 
        ? 'หน้าเว็บแสดงผลงานและแบบฟอร์มติดต่อกลับแบบลื่นไหล'
        : 'Displays highlights and forms on a responsive page.',
    },
    {
      id: 'prisma',
      title: language === 'TH' ? '2. ดึงข้อมูลด้วย Prisma' : '2. Query Engine Bridge',
      role: language === 'TH' ? 'ตัวเชื่อมข้อมูลไอที' : 'Database Connection',
      tech: 'Prisma ORM Tool',
      desc: language === 'TH' 
        ? 'ช่วยเชื่อมต่อและจัดการรูปแบบคิวรีข้อมูลป้องกันข้อผิดพลาด'
        : 'Translates variables into stable and safe query pipelines.',
    },
    {
      id: 'xampp',
      title: language === 'TH' ? '3. ฐานข้อมูลวิทยานิยม' : '3. Local SQL Server',
      role: language === 'TH' ? 'ระบบรันฐานคลัง' : 'Data Services Host',
      tech: 'XAMPP / MySQL',
      desc: language === 'TH' 
        ? 'ระบบบันทึกและจัดการตารางฐานข้อมูล MySQL ในเครื่องจำลอง'
        : 'Organizes relational rows locally, managed via phpMyAdmin.',
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white text-[#2C1E38] relative border-t border-[#E5C9C3]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(214,162,152,0.1),transparent_50%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#C28C81] font-mono text-xs uppercase tracking-widest bg-[#FAF2F0] px-3 py-1 rounded-full border border-[#E5C9C3] shadow-sm"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>{language === 'TH' ? 'ทักษะ & ความสามารถ' : 'Abilities Grid'}</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
          >
            Skills & Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-[#2C1E38]/70 max-w-xl text-xs sm:text-sm font-sans leading-relaxed"
          >
            {language === 'TH'
              ? 'สำรวจทักษะและความสามารถในการทำงานของผม แบ่งตามกลุ่มงานเพื่อความเข้าใจง่าย'
              : 'Overview of my key skills. Click each tab to switch between helpdesk support, databases, design, and business admin.'}
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="mt-10">
          <div className="flex flex-wrap gap-2 border-b border-[#E5C9C3] pb-px">
            {(Object.keys(skillCategories) as Array<keyof typeof skillCategories>).map((catKey) => {
              const category = skillCategories[catKey];
              const Icon = category.icon;
              const isActive = activeTab === catKey;

              return (
                <button
                  key={catKey}
                  onClick={() => setActiveTab(catKey)}
                  className={`flex items-center space-x-2 py-2.5 px-4 text-xs font-semibold border-b-2 transition-all relative cursor-pointer ${
                    isActive
                      ? 'border-[#C28C81] text-[#2C1E38] font-bold'
                      : 'border-transparent text-[#2C1E38]/50 hover:text-[#2C1E38] hover:border-[#E5C9C3]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{category.title}</span>
                  {isActive && (
                    <motion.div
                      layoutId="active-skill-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-px bg-[#C28C81]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Content Panels */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {/* Info Card explaining the category */}
                <div className="bg-[#FAF2F0] border border-[#E5C9C3] p-5 rounded-xl flex flex-col justify-between shadow-sm">
                  <div>
                    <h3 className="text-sm font-bold font-display text-[#2C1E38]">
                      {skillCategories[activeTab].title}
                    </h3>
                    <p className="mt-2 text-xs text-[#2C1E38]/70 leading-relaxed font-sans">
                      {skillCategories[activeTab].description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#E5C9C3]/70 font-mono text-[10px] text-[#C28C81] leading-relaxed">
                    <span>{language === 'TH' ? '* ทักษะซัพพอร์ตควบคู่ระบบเวิร์กเพรสเทคโนโลยี' : '* Dynamic workspace support & technology logic.'}</span>
                  </div>
                </div>

                {/* Skill Level Bars */}
                {skillCategories[activeTab].skills.map((skill: SkillItem, idx) => (
                  <div
                    key={skill.name}
                    className="bg-white border border-[#E5C9C3] p-5 rounded-xl flex flex-col justify-between hover:border-[#C28C81] transition-all group shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#2C1E38] group-hover:text-[#C28C81] transition-colors">
                          {skill.name}
                        </h4>
                        <span className="text-[10px] font-mono text-[#2C1E38] font-semibold bg-[#FAF2F0] px-1.5 py-0.5 rounded border border-[#E5C9C3]/40">
                          {skill.level}%
                        </span>
                      </div>
                      <p className="mt-2 text-[11px] text-[#2C1E38]/70 leading-relaxed font-sans">
                        {skill.description}
                      </p>
                    </div>

                    {/* Progress indicator */}
                    <div className="mt-4">
                      <div className="w-full bg-[#FAF2F0] h-1.5 rounded-full overflow-hidden border border-[#E5C9C3]/50">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: 0.02 * idx, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-[#D6A298] to-[#C28C81]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full-Stack Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 border border-[#E5C9C3] bg-[#FAF2F0] p-6 sm:p-8 rounded-2xl shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Diagram Title & Explanation */}
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[9px] font-mono tracking-widest text-[#C28C81] font-bold uppercase bg-white px-2 py-0.5 rounded border border-[#E5C9C3] shadow-sm">
                {language === 'TH' ? 'โครงข่ายคอมพิวเตอร์และเว็บ' : 'Database Deployment & Setup'}
              </span>
              <h3 className="font-display font-medium text-lg text-[#2C1E38]">
                {language === 'TH' ? 'แผนผังจำลองระบบไอที' : 'Relational Development Stack'}
              </h3>
              <p className="text-xs text-[#2C1E38]/70 font-sans leading-relaxed">
                {language === 'TH'
                  ? 'มุมมองจำลองระบบการไหลเวียนของโปรเจกต์ตั้งแต่ส่วนหน้าบ้านของอุปกรณ์ผู้ใช้ ไปจนถึงระบบจัดโครงสร้างข้อมูล และเก็บในฐานข้อมูล MySQL'
                  : 'An easy diagram mapping out the flow of data elements between standard local servers, type safety schemas, and user interfaces.'}
              </p>
            </div>

            {/* Diagram Visualization Grid */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row gap-3.5 justify-center items-stretch my-2">
              {localArchitectureParts.map((part) => {
                return (
                  <div
                    key={part.id}
                    className="flex-1 flex flex-col justify-between p-4 rounded-xl border border-[#E5C9C3] bg-white text-[#2C1E38] text-xs shadow-sm"
                  >
                    <div>
                      {/* Tech Badge */}
                      <span className="text-[9px] font-mono bg-[#FAF2F0] px-1.5 py-0.5 rounded text-[#C28C81] border border-[#E5C9C3]">
                        {part.tech}
                      </span>
                      
                      {/* Node Title */}
                      <h4 className="font-semibold text-xs mt-2 text-[#2C1E38]">
                        {part.title}
                      </h4>
                      
                      <p className="text-[10px] text-[#C28C81] mt-0.5 font-bold">{part.role}</p>
                    </div>

                    <p className="text-[11px] text-[#2C1E38]/70 leading-normal font-sans mt-3">
                      {part.desc}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
