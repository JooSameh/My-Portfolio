import { useState } from 'react';
import { Code, Shield, Server, Briefcase, Brain, Users } from 'lucide-react';
import { motion } from 'motion/react';

type FilterGroup = 'all' | 'security' | 'networking' | 'dev' | 'business';

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');

  const filters: { id: FilterGroup; label: string }[] = [
    { id: 'all', label: 'All Skills' },
    { id: 'security', label: 'Offensive Security' },
    { id: 'networking', label: 'Networking, OT & IoT' },
    { id: 'dev', label: 'Development & Tools' },
    { id: 'business', label: 'Business & Communication' },
  ];

  const skillCategories = [
    {
      title: 'Penetration Testing & VAPT',
      group: 'security' as FilterGroup,
      icon: <Shield className="text-[#00F5FF]" size={24} />,
      color: '#00F5FF',
      skills: [
        'Penetration Testing',
        'VAPT (Vulnerability & Pentesting)',
        'Ethical Hacking',
        'Cybersecurity',
        'Red Teaming',
        'Web Application Security',
        'SQL Injection & XSS',
      ],
    },
    {
      title: 'Vulnerability & Exploitation',
      group: 'security' as FilterGroup,
      icon: <Code className="text-[#FF073A]" size={24} />,
      color: '#FF073A',
      skills: [
        'Exploiting Applications',
        'Exploiting Networks',
        'Social Engineering',
        'Vulnerability Assessment',
        'Vulnerability Scanning',
        'Vulnerability Research',
        'Pentesting Tools & Reporting',
      ],
    },
    {
      title: 'Networking & Protocols',
      group: 'networking' as FilterGroup,
      icon: <Server className="text-[#B026FF]" size={24} />,
      color: '#B026FF',
      skills: [
        'Network Media',
        'Protocols Standards',
        'Wireless Access',
        'Network Types',
        'IPv4 Addresses',
        'Application Layer Services',
        'IoT Security',
      ],
    },
    {
      title: 'OT, CIP & Technical Tools',
      group: 'dev' as FilterGroup,
      icon: <Brain className="text-[#39FF14]" size={24} />,
      color: '#39FF14',
      skills: [
        'Critical Infrastructure Protection',
        'Critical Infrastructure',
        'Operational Technology (OT) Security',
        'Python (Programming Language)',
        'Full-Stack Development',
        'Troubleshooting',
        'Data Analysis & MS Office',
      ],
    },
    {
      title: 'Accounting & Finance',
      group: 'business' as FilterGroup,
      icon: <Briefcase className="text-[#FF6B35]" size={24} />,
      color: '#FF6B35',
      skills: [
        'Financial Accounting',
        'Accounting',
        'Finance',
        'Financial Analysis',
        'Business Analysis',
        'Business',
      ],
    },
    {
      title: 'Management & Interpersonal',
      group: 'business' as FilterGroup,
      icon: <Users className="text-[#FFFF00]" size={24} />,
      color: '#FFFF00',
      skills: [
        'Public Speaking',
        'Human Resources (HR)',
        'Digital Marketing',
        'Sales Management',
        'Supply Chain Management',
        'Logistics Management',
      ],
    },
  ];

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === activeFilter);

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1C] via-[#0D1421] to-[#0A0F1C]" />
      <div className="absolute inset-0 cyber-grid opacity-10" />

      {/* Floating orb */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
        style={{
          left: '10%',
          top: '20%',
          background:
            'radial-gradient(circle, rgba(0, 245, 255, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl mb-4 text-white orbitron">
            Technical <span className="neon-text-blue">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-[#00F5FF] mx-auto mb-6 neon-blue"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Verified skills across offensive security, networking, critical infrastructure protection, development, and business analysis
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div
          className="flex flex-wrap justify-center gap-2.5 mb-12"
          role="group"
          aria-label="Filter skills by category"
        >
          {filters.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm fira-code transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? 'bg-[#00F5FF]/15 border-[#00F5FF] text-[#00F5FF] shadow-[0_0_15px_rgba(0,245,255,0.25)]'
                    : 'glass border-white/10 text-gray-300 hover:border-[#00F5FF]/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 3-Column Symmetric Cards Grid */}
        <div
          className={`grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : visibleCategories.length === 2
                ? 'md:grid-cols-2 max-w-4xl mx-auto'
                : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{
                scale: 1.02,
                boxShadow: `0 0 35px ${category.color}30`,
              }}
              className="glass-strong p-6 rounded-xl border transition-all duration-300 flex flex-col"
              style={{ borderColor: `${category.color}25` }}
            >
              <div className="flex items-center gap-4 mb-5 pb-4 border-b border-white/10">
                <motion.div
                  className="w-12 h-12 glass rounded-lg flex items-center justify-center flex-shrink-0"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  style={{
                    borderColor: `${category.color}40`,
                    borderWidth: 1,
                  }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="text-lg text-white orbitron leading-snug">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2.5 flex-1">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-200 group"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0 group-hover:scale-150 transition-transform duration-300"
                      style={{
                        backgroundColor: category.color,
                        boxShadow: `0 0 8px ${category.color}`,
                      }}
                    />
                    <span className="fira-code text-sm">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
