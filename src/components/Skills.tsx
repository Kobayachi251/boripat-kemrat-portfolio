import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Server, Layers, Chrome } from 'lucide-react';

interface SkillItem {
  name: string;
  level: number;
  description: string;
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'frontend' | 'backend' | 'design' | 'business'>('frontend');

  const skillCategories = {
    frontend: {
      title: 'Frontend & UI Core',
      icon: Chrome,
      description: 'Building modern user interfaces with high performance, elegant responsiveness, and complete type safety.',
      skills: [
        { name: 'React.js / Next.js', level: 85, description: 'Client-side reactive states and server rendering structures.' },
        { name: 'TypeScript', level: 80, description: 'Strict typing standards to protect application runtime builds.' },
        { name: 'JavaScript (ES6+)', level: 85, description: 'Asynchronous control, DOM management, and core interaction loops.' },
        { name: 'Tailwind CSS', level: 90, description: 'Modern fluid styling, quick visual spacing, and beautiful configurations.' },
        { name: 'HTML5 & CSS3', level: 90, description: 'Semantic page hierarchy, standard layouts, and custom keyframes.' },
        { name: 'Responsive design', level: 95, description: 'Fluid styles adapting seamlessly to desktop displays and mobile phones.' }
      ]
    },
    backend: {
      title: 'Backend & Data Services',
      icon: Server,
      description: 'Handling relational schemas, type-safe data pipelines, local processes, and system connections.',
      skills: [
        { name: 'Prisma ORM', level: 80, description: 'Type-safe database interaction paradigms and migration models.' },
        { name: 'MySQL Database', level: 75, description: 'Relational layouts, primary/foreign key connections, and direct querying.' },
        { name: 'XAMPP Local Server', level: 85, description: 'Local dev hosting using integrated Apache frameworks and MySQL ports.' },
        { name: 'phpMyAdmin Tools', level: 85, description: 'Visual tools to browse tables, run scripts, and manage exports.' },
        { name: 'Git & GitHub', level: 80, description: 'Version organization, clear pull requests, and multi-file tracking.' },
        { name: 'RESTful API Routes', level: 75, description: 'Simple handler controllers serving neat relational JSON responses.' }
      ]
    },
    design: {
      title: 'UI/UX & Creative Tools',
      icon: Layers,
      description: 'Refining pixel-perfect visual designs, prototyping flows, and crafting eye-friendly assets.',
      skills: [
        { name: 'UI/UX Concepts', level: 80, description: 'Color harmony, readable text styles, and pleasant interaction margins.' },
        { name: 'Canva Design', level: 85, description: 'Fast marketing layouts, social banners, and informational cards.' },
        { name: 'Adobe XD / Figma', level: 75, description: 'High-fidelity wireframes and prototype mockups.' },
        { name: 'Adobe Photoshop', level: 80, description: 'Raster graphics editing, background optimization, and asset touchups.' },
        { name: 'Adobe Illustrator', level: 70, description: 'Scalable vector drawings, branding emblems, and custom visuals.' }
      ]
    },
    business: {
      title: 'Business Computing & Collaboration',
      icon: Cpu,
      description: 'Aligning business workflows, understanding customer targets, and collaborating in fast sprints.',
      skills: [
        { name: 'Business Analysis', level: 85, description: 'Mapping business procedures into organized software guidelines.' },
        { name: 'Clear Communication', level: 90, description: 'Bridging non-technical requests and actual code targets elegantly.' },
        { name: 'Requirements Gathering', level: 85, description: 'Documenting user requirements into direct development checklists.' },
        { name: 'Speedy Fast Learning', level: 95, description: 'Accelerated study of open-source models, libraries, and frameworks.' }
      ]
    }
  };

  const localArchitectureParts = [
    {
      id: 'frontend',
      title: '1. React & Tailwind UI',
      role: 'Client Interface',
      tech: 'Next.js Router, Framer Motion',
      desc: 'Renders reactive client environments where users browse projects and message forms with smooth, responsive visual feedback.',
    },
    {
      id: 'prisma',
      title: '2. Prisma ORM Bridge',
      role: 'Type-Safe Queries',
      tech: 'Client Model Queries',
      desc: 'Translates high-level TypeScript objects into standard relational SQL parameters to protect against common query errors.',
    },
    {
      id: 'xampp',
      title: '3. Local MySQL Database',
      role: 'Data Services',
      tech: 'XAMPP, phpMyAdmin',
      desc: 'Stores and coordinates app records locally. Easily inspected via phpMyAdmin during frontend prototyping sprints.',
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
            <span>Abilities Grid</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
          >
            Core Stack & Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-[#2C1E38]/70 max-w-xl text-xs sm:text-sm font-sans leading-relaxed"
          >
            Explore my skill taxonomy. I categorize my expertise across frontend frameworks, local databases, creative UI layouts, and business analysis metrics.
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
                    <span>* Convergence of tech & clean digital layout structure.</span>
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
                Data Integration
              </span>
              <h3 className="font-display font-medium text-lg text-[#2C1E38]">
                Relational Stack Flow
              </h3>
              <p className="text-xs text-[#2C1E38]/70 font-sans leading-relaxed">
                A streamlined visualization representing the continuous query lifecycle from the React viewport templates directly down to local MySQL tables.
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
