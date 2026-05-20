import { motion } from 'motion/react';
import { Briefcase, GraduationCap, MapPin, Award } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'KRK Music Studio',
      companySubtail: 'Music & Media Services',
      location: 'Udon Thani, Thailand',
      role: 'Creative / Digital Support',
      period: 'Practical Support Training',
      bullets: [
        'Organized digital release schedules and media catalog directories.',
        'Assisted graphic content design and promotional video render runs.',
        'Coordinated visual pipelines with team designers to ensure fast, on-time delivery.',
      ],
      skills: ['Media Coordination', 'Asset Distribution', 'Creative Workflows']
    }
  ];

  const educations = [
    {
      degree: 'Bachelor of Business Administration (B.B.A.)',
      major: 'Digital Technology',
      institution: 'Santapol College',
      location: 'Udon Thani, Thailand',
      period: 'Graduating Class of 2025',
      gpa: 'GPA: 3.14 / 4.00 (Honors Standing)',
      bullets: [
        'Studied software architecture, local databases, and workflow optimization.',
        'Synthesized digital marketing skills with modern reactive client templates.',
        'Scored highest department mark with Senior Project: Caregiver Alert System.',
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-[#FAF2F0] text-[#2C1E38] relative border-t border-[#E5C9C3]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(214,162,152,0.1),transparent)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 text-[#C28C81] font-mono text-xs uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-[#E5C9C3] shadow-sm"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Milestones</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#2C1E38] tracking-tight"
          >
            Journey & History
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-3 text-[#2C1E38]/70 max-w-xl text-xs sm:text-sm font-sans leading-relaxed"
          >
            A clear timeline of my professional journey and educational background, illustrating a solid foundation in business technologies.
          </motion.p>
        </div>

        {/* Layout: Work and Education */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* PROFESSIONAL HISTORIES */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2.5 pb-2.5 border-b border-[#E5C9C3]">
              <div className="p-2 bg-white rounded-lg border border-[#E5C9C3] text-[#C28C81] shadow-sm">
                <Briefcase className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-[#2C1E38]">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-white border border-[#E5C9C3] rounded-xl p-5 space-y-3.5 hover:border-[#C28C81] transition-all relative group shadow-sm"
                >
                  <div className="absolute top-0 right-0 p-2 text-[10px] font-mono bg-[#FAF2F0] rounded-bl-xl border-l border-b border-[#E5C9C3] text-[#2C1E38]/80 font-semibold shadow-sm">
                    {exp.period}
                  </div>

                  <div className="pt-4 sm:pt-0">
                    <h4 className="text-sm font-bold text-[#2C1E38] group-hover:text-[#C28C81] transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-xs font-semibold text-[#2C1E38]/70 mt-0.5">
                      {exp.company} <span className="text-[#2C1E38]/50 font-mono text-[10px] font-normal">({exp.companySubtail})</span>
                    </p>
                    <div className="flex items-center space-x-1.5 mt-2 text-[10px] font-mono text-[#2C1E38]/60">
                      <MapPin className="w-3 h-3 text-[#C28C81]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#2C1E38]/80 font-sans leading-relaxed">
                    {exp.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex gap-2 items-start text-xs sm:text-sm">
                        <span className="text-[#C28C81] text-sm mt-0.5 shrink-0">•</span>
                        <p>{bullet}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-[#E5C9C3]/60 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill) => (
                      <span 
                        key={skill} 
                        className="text-[9px] font-mono bg-[#FAF2F0] text-[#2C1E38]/80 px-2 py-0.5 rounded border border-[#E5C9C3]/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EDUCATION TIMELINE */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2.5 pb-2.5 border-b border-[#E5C9C3]">
              <div className="p-2 bg-white rounded-lg border border-[#E5C9C3] text-[#C28C81] shadow-sm">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-[#2C1E38]">
                Education & Degree
              </h3>
            </div>

            <div className="space-y-6">
              {educations.map((edu, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="bg-white border border-[#E5C9C3] rounded-xl p-5 space-y-3.5 hover:border-[#C28C81] transition-all relative group shadow-sm"
                >
                  <div className="absolute top-0 right-0 p-2 text-[10px] font-mono bg-[#FAF2F0] rounded-bl-xl border-l border-b border-[#E5C9C3] text-[#2C1E38]/80 font-semibold shadow-sm">
                    {edu.period}
                  </div>

                  <div className="pt-4 sm:pt-0">
                    <h4 className="text-sm font-bold text-[#2C1E38] group-hover:text-[#C28C81] transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-semibold text-[#2C1E38]/70 mt-0.5">
                      {edu.major}
                    </p>
                    <p className="text-[10px] font-mono text-[#C28C81] mt-2 font-bold bg-[#FAF2F0] border border-[#E5C9C3]/50 w-fit px-2 py-0.5 rounded shadow-sm">
                      {edu.gpa}
                    </p>
                    
                    <div className="flex items-center space-x-1.5 mt-2.5 text-[10px] font-mono text-[#2C1E38]/60">
                      <MapPin className="w-3 h-3 text-[#C28C81]" />
                      <span>{edu.institution} • {edu.location}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#2C1E38]/80 font-sans leading-relaxed">
                    {edu.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex gap-2 items-start text-xs sm:text-sm">
                        <span className="text-[#C28C81] text-sm mt-0.5 shrink-0">•</span>
                        <p>{bullet}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* Credentials badge */}
        <div className="mt-12 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-white border border-[#E5C9C3] px-4 py-2 rounded-full text-[10px] font-mono text-[#2C1E38]/70 shadow-sm"
          >
            <Award className="w-3.5 h-3.5 text-[#C28C81]" />
            <span>B.B.A. Digital Technology Academic Credentials • Santapol College</span>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
