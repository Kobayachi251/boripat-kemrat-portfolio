import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Folder, ShieldAlert, Award, Database, Timer, CheckCircle, 
  Paintbrush, MonitorSmartphone, Code, Heart, Activity,
  Github, ExternalLink
} from 'lucide-react';

interface SchemaTable {
  name: string;
  columns: { name: string; type: string; key?: 'PK' | 'FK'; relation?: string }[];
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState<'all' | 'dev' | 'design'>('all');
  const [activeSimulator, setActiveSimulator] = useState<'cron' | 'countdown' | null>(null);
  const [activeSchemaTab, setActiveSchemaTab] = useState<string>('User');
  const [alarmTriggered, setAlarmTriggered] = useState(false);
  const [clockTimer, setClockTimer] = useState(5);
  const [cronDelayLeft, setCronDelayLeft] = useState(35);

  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (activeSimulator === 'countdown' && alarmTriggered) {
      if (clockTimer > 0) {
        timerId = setTimeout(() => setClockTimer(clockTimer - 1), 1000);
      }
    } else if (activeSimulator === 'cron' && alarmTriggered) {
      if (cronDelayLeft > 0) {
        timerId = setTimeout(() => setCronDelayLeft(cronDelayLeft - 1), 100);
      }
    }
    return () => clearTimeout(timerId);
  }, [activeSimulator, alarmTriggered, clockTimer, cronDelayLeft]);

  const triggerMockMedAlert = () => {
    setAlarmTriggered(true);
    setClockTimer(5);
    setCronDelayLeft(35);
  };

  const resetSimulator = () => {
    setAlarmTriggered(false);
    setActiveSimulator(null);
    setClockTimer(5);
    setCronDelayLeft(35);
  };

  const dbSchema: Record<string, SchemaTable> = {
    User: {
      name: 'User Accounts',
      columns: [
        { name: 'id', type: 'Int', key: 'PK' },
        { name: 'email', type: 'String' },
        { name: 'role', type: 'Enum ("ADMIN", "CAREGIVER")' }
      ]
    },
    Caregiver: {
      name: 'Caregivers',
      columns: [
        { name: 'id', type: 'Int', key: 'PK' },
        { name: 'userId', type: 'Int', key: 'FK', relation: 'User.id' },
        { name: 'fullName', type: 'String' }
      ]
    },
    Elderly: {
      name: 'Elderly Patients',
      columns: [
        { name: 'id', type: 'Int', key: 'PK' },
        { name: 'name', type: 'String' },
        { name: 'caregiverId', type: 'Int', key: 'FK', relation: 'Caregiver.id' }
      ]
    },
    MedicationSchedule: {
      name: 'Medication Plans',
      columns: [
        { name: 'id', type: 'Int', key: 'PK' },
        { name: 'elderlyId', type: 'Int', key: 'FK', relation: 'Elderly.id' },
        { name: 'medicineName', type: 'String' },
        { name: 'scheduledTime', type: 'DateTime' }
      ]
    }
  };

  const designWorks = [
    {
      title: 'HYBS STU Concert Flyer',
      tool: 'Ps / Ai',
      category: 'Graphic Design',
      type: 'flyer',
      image: '/C-_Users_User_Desktop_testing_Untitled-1.png',
      caption: 'Concert flyer featuring high-contrast neon styling and tight typography pairing.'
    },
    {
      title: '4TA Corporate Branding',
      tool: 'Ai / Ps',
      category: 'Brand Identity',
      type: 'branding',
      image: '/card.png',
      caption: 'Minimalist brand character design featuring clean vector cat geometries.'
    },
    {
      title: 'Caregiver App UI/UX Details',
      tool: 'Adobe XD',
      category: 'UI/UX Prototyping',
      type: 'wireframe',
      caption: 'High-fidelity workflows, interactive screens, and mobile interface templates.'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-[#FAF2F0] text-[#2C1E38] relative border-t border-[#E5C9C3]">
      <div className="absolute top-0 right-0 w-80 h-80 bg-white/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5C9C3] pb-8">
          <div className="text-left max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 text-[#C28C81] font-mono text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-[#E5C9C3] shadow-sm"
            >
              <Folder className="w-3.5 h-3.5 mt-0.5" />
              <span>Project Hub</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
            >
              Portfolio & Works
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-2 text-[#2C1E38]/70 text-xs sm:text-sm font-sans"
            >
              Selected systems engineering, senior thesis research, and pixel-precise graphic designs in Ps, Ai, and XD.
            </motion.p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex gap-1 bg-white p-1 rounded-xl border border-[#E5C9C3] max-w-max self-start md:self-auto shadow-sm">
            {(['all', 'dev', 'design'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-mono rounded-lg uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#2C1E38] text-white font-bold'
                    : 'text-[#2C1E38]/60 hover:text-[#2C1E38] hover:bg-[#FAF2F0]'
                }`}
              >
                {tab === 'all' ? 'All Works' : tab === 'dev' ? '🔧 Tech Thesis' : '🎨 Ps/Ai/XD'}
              </button>
            ))}
          </div>
        </div>

        {/* PROJECT GRID AREA */}
        <div className="mt-12 space-y-20">

          {/* SECTION A: SENIOR THESIS PROJECT (DEV) */}
          {(activeTab === 'all' || activeTab === 'dev') && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Left Column: Interactive Client-side notification system wire representation (Instantly matches เอารูปออก) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-5 space-y-5"
              >
                {/* Visual Representation Container: actual senior project field photograph */}
                <div className="bg-white border border-[#E5C9C3] p-4 rounded-2xl space-y-3.5 shadow-sm">
                  <div className="relative overflow-hidden rounded-xl border border-[#E5C9C3] aspect-[4/3] bg-[#EED7D1] shadow-inner group">
                    <img
                      src="/1774100397526.jpg"
                      alt="Boripat Kemrat Senior Thesis Field Research at Santapol"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 text-white font-sans">
                      <p className="text-[9px] font-mono tracking-widest text-[#E5C9C3] uppercase font-bold">Field Research 📸</p>
                      <p className="text-[10px] text-white/95 mt-0.5">Nursing workflows research at Santapol College Caregiver Center</p>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-[#C28C81] uppercase tracking-widest bg-[#FAF2F0] py-0.5 px-2.5 rounded-full border border-[#E5C9C3] shadow-sm font-semibold">
                      📍 User-Centered Research
                    </span>
                    <p className="text-xs text-[#2C1E38]/70 mt-2.5 font-sans leading-relaxed">
                      Conducted direct caregiver interviews and mapped active schedules to design a low-latency nurse alert solution.
                    </p>
                  </div>
                </div>

                {/* Relational model mini inspector */}
                <div className="bg-white border border-[#E5C9C3] p-4 rounded-2xl shadow-sm">
                  <div className="flex items-center space-x-2 pb-2 border-b border-[#E5C9C3]">
                    <Database className="w-3.5 h-3.5 text-[#C28C81]" />
                    <span className="text-[10px] font-mono tracking-wider font-bold text-[#2C1E38] uppercase">MySQL Schema Blueprint</span>
                  </div>
                  <div className="mt-3 flex gap-1 flex-wrap">
                    {Object.keys(dbSchema).map((m) => (
                      <button
                        key={m}
                        onClick={() => setActiveSchemaTab(m)}
                        className={`text-[9px] font-mono px-2 py-1 rounded cursor-pointer transition-colors ${
                          activeSchemaTab === m ? 'bg-[#2C1E38] text-white font-semibold' : 'bg-[#FAF2F0] text-[#2C1E38]/60 border border-[#E5C9C3]/30'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 bg-[#FAF2F0] p-2.5 rounded-lg border border-[#E5C9C3] font-mono text-[10px] text-[#2C1E38]/80">
                    {dbSchema[activeSchemaTab].columns.map((c) => (
                      <div key={c.name} className="flex justify-between border-b border-[#E5C9C3]/50 py-1 last:border-0">
                        <span className="text-[#2C1E38]/80">{c.name}</span>
                        <span className="text-[#C28C81]">{c.type}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Key Details */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-7 space-y-6"
              >
                <div>
                  <span className="text-[9px] font-mono text-[#C28C81] uppercase tracking-widest">Graduation Thesis</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#2C1E38] font-display mt-1">
                    Caregiver Direct Notification System
                  </h3>
                  <p className="text-xs text-[#2C1E38]/50 font-mono mt-0.5">Next.js • TypeScript • Prisma • XAMPP MySQL</p>
                </div>

                <p className="text-xs sm:text-sm text-[#2C1E38]/75 leading-relaxed font-sans">
                  Developed a real-time notification engine mapping nurse schedules and medication duties. Re-engineered legacy routines, reducing alarm latency down to sub-second intervals.
                </p>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white border border-[#E5C9C3] p-3 rounded-xl text-center shadow-sm">
                    <p className="text-[9px] text-[#2C1E38]/50 font-mono uppercase">User Rating</p>
                    <p className="text-sm font-bold text-[#C28C81] mt-1">4.61 / 5.00</p>
                  </div>
                  <div className="bg-white border border-[#E5C9C3] p-3 rounded-xl text-center shadow-sm">
                    <p className="text-[9px] text-[#2C1E38]/50 font-mono uppercase">Latency Drop</p>
                    <p className="text-sm font-bold text-[#C28C81] mt-1">-99.8%</p>
                  </div>
                  <div className="bg-white border border-[#E5C9C3] p-3 rounded-xl text-center shadow-sm">
                    <p className="text-[9px] text-[#2C1E38]/50 font-mono uppercase">Thesis Grade</p>
                    <p className="text-sm font-bold text-[#2C1E38] mt-1">First-Class</p>
                  </div>
                </div>

              </motion.div>
            </div>
          )}

          {/* SECTION B: PHOTOSHOP INTERACTIVE SHOWCASE (DESIGN) */}
          {(activeTab === 'all' || activeTab === 'design') && (
            <div className="space-y-6">
              <div className="text-center md:text-left">
                <span className="text-[9px] font-mono text-[#C28C81] uppercase tracking-widest flex items-center justify-center md:justify-start gap-1">
                  <Paintbrush className="w-3.5 h-3.5" />
                  Portfolio Suite
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#2C1E38] font-display mt-1">Creative Suite Designs (Ps / Ai / XD)</h3>
                <p className="text-xs text-[#2C1E38]/70 font-sans mt-1">
                  Branding models, vector asset grids, and concept events made in Adobe creative apps (Represented beautifully in code & graphics).
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {designWorks.map((work, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 * idx }}
                    className="bg-white border border-[#E5C9C3] rounded-2xl p-4 flex flex-col justify-between hover:border-[#C28C81] transition-all group shadow-sm"
                  >
                    <div>
                      {/* Render actual design assets or high-fidelity wireframe fallback */}
                      <div className="relative overflow-hidden rounded-xl border border-[#E5C9C3] bg-[#EED7D1] aspect-[4/3] mb-4 flex items-center justify-center">
                        {work.image ? (
                          <img
                            src={work.image}
                            alt={work.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          work.type === 'wireframe' && (
                            <div className="w-full h-full flex flex-col justify-between p-4 text-[#2C1E38] bg-white">
                              <div className="grid grid-cols-2 gap-1.5 flex-grow">
                                <div className="bg-[#FAF2F0] border border-[#E5C9C3]/50 rounded p-1.5 flex items-center space-x-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#D6A298]" />
                                  <span className="h-1 w-full bg-[#E5C9C3] rounded" />
                                </div>
                                <div className="bg-[#FAF2F0] border border-[#E5C9C3]/50 rounded p-1.5 flex items-center space-x-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#C28C81]" />
                                  <span className="h-1 w-full bg-[#E5C9C3] rounded" />
                                </div>
                                <div className="bg-[#FAF2F0] border border-[#E5C9C3]/50 rounded col-span-2 p-2 flex flex-col justify-between">
                                  <span className="h-1 w-3/4 bg-[#E5C9C3] rounded" />
                                  <span className="h-1 w-1/2 bg-[#E5C9C3]/60 rounded mt-1.5" />
                                </div>
                              </div>
                              <div className="text-[8px] font-mono tracking-widest text-[#2C1E38]/50 text-center mt-3 border-t border-[#FAF2F0] pt-2">ADOBE XD USER GRID</div>
                            </div>
                          )
                        )}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-[#2C1E38]/50 uppercase">{work.category}</span>
                          <span className="text-[9px] font-mono text-[#C28C81] bg-[#FAF2F0] px-1.5 py-0.5 rounded border border-[#E5C9C3]">{work.tool}</span>
                        </div>
                        <h4 className="font-bold text-sm text-[#2C1E38] mt-1.5 group-hover:text-[#C28C81] transition-colors">{work.title}</h4>
                        <p className="text-[11px] text-[#2C1E38]/70 leading-relaxed font-sans mt-0.5">{work.caption}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* OTHER CODE REPOSITORIES IN PORTFOLIO */}
          {(activeTab === 'all' || activeTab === 'dev') && (
            <div className="pt-16 border-t border-[#E5C9C3]/80">
              <h4 className="text-[10px] font-mono tracking-widest text-[#2C1E38]/50 uppercase text-center mb-8">Additional Code Repositories</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Project Tanya (Admin Catalyst)',
                    subtitle: 'Catalog & Digital asset operations board',
                    year: '2024-2025',
                    tech: ['React.js', 'Tailwind', 'MySQL'],
                    description: 'Interactive content catalog and asset delivery panels for structured media schedules.',
                    codeUrl: 'https://github.com/Kobayachi251/project_tanya-main'
                  },
                  {
                    title: 'Bean Project Hub (bean-app)',
                    subtitle: 'UI Interaction & State Playground',
                    year: '2025',
                    tech: ['Next.js', 'Typescript', 'Tailwind'],
                    description: 'Interactive frontend playground experimenting with liquid layout grids and custom Hook templates.',
                    codeUrl: 'https://github.com/Kobayachi251/bean-app'
                  }
                ].map((p, idx) => (
                  <motion.a
                    href={p.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    key={idx}
                    whileHover={{ y: -5, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="bg-white border border-[#E5C9C3] hover:border-[#C28C81] p-5 rounded-2xl flex flex-col justify-between hover:shadow-md transition-all text-xs group relative overflow-hidden decoration-none"
                  >
                    {/* Background faint giant Github icon mark for true visual premium feel */}
                    <div className="absolute right-[-15px] bottom-[-15px] opacity-[0.03] group-hover:opacity-[0.06] transition-opacity pointer-events-none text-[#2C1E38]">
                      <Github className="w-40 h-40" />
                    </div>

                    <div className="relative z-10 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-[#C28C81]">{p.year}</span>
                        <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider bg-[#FAF2F0] text-[#C28C81] border border-[#E5C9C3] group-hover:bg-[#2C1E38] group-hover:text-white group-hover:border-[#2C1E38] transition-all duration-300">
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </div>
                      </div>
                      
                      <h5 className="font-bold text-[#2C1E38] mt-3.5 text-base group-hover:text-[#C28C81] transition-colors duration-300">
                        {p.title}
                      </h5>
                      <p className="text-[11px] text-[#C28C81] mt-0.5 font-medium">{p.subtitle}</p>
                      <p className="text-xs text-[#2C1E38]/70 font-sans leading-relaxed mt-3.5">{p.description}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5C9C3]/50 flex items-center justify-between text-[10px] relative z-10">
                      <div className="flex gap-1.5 flex-wrap">
                        {p.tech.map((t) => (
                          <span key={t} className="text-[9px] font-mono bg-[#FAF2F0] px-2 py-0.5 rounded text-[#C28C81] border border-[#E5C9C3]/30 font-medium">{t}</span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5 text-[#C28C81] font-mono font-bold group-hover:translate-x-0.5 transition-transform duration-300">
                        <span>Inspect Code</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
