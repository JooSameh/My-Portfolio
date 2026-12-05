import { Code, Shield, Server, Briefcase, Brain, Users } from 'lucide-react';
import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Offensive Security',
      icon: <Shield className="text-[#00F5FF]" size={24} />,
      color: '#00F5FF',
      skills: [
        'Penetration Testing & VAPT',
        'Ethical Hacking, Red Teaming & Social Engineering',
        'Web Application Security',
        'SQL Injection & XSS',
        'Vulnerability Research & Auditing',
        'Nmap & Metasploit Framework',
        'Network Reconnaissance',
      ],
    },
    {
      title: 'AI & Development',
      icon: <Brain className="text-[#39FF14]" size={24} />,
      color: '#39FF14',
      skills: [
        'Python (Programming Language)',
        'Full-Stack Web Development',
        'LLM API Integration (Qwen 2.5)',
        'Gradio & AI Automation',
        'SQLite (Secure DB)',
        'Hardware & Software Troubleshooting',
      ],
    },
    {
      title: 'Systems & Infrastructure',
      icon: <Server className="text-[#B026FF]" size={24} />,
      color: '#B026FF',
      skills: [
        'Critical Infrastructure Protection (CIP)',
        'Operational Technology (OT) & IoT Security',
        'IPv4 Addressing & Protocols Standards',
        'Application Layer & Wireless Access',
        'OS Security & Linux Administration',
        'Windows Server & NTFS/FAT32',
      ],
    },
    {
      title: 'Security Tools & Analysis',
      icon: <Code className="text-[#FF073A]" size={24} />,
      color: '#FF073A',
      skills: [
        'Burp Suite',
        'Scapy (Packet Sniffing & Analysis)',
        'Vulnerability Scanning & Reporting',
        'XSS Mitigation Tools',
        'Exploiting Networks & Applications',
        'Microsoft Office Suite',
      ],
    },
    {
      title: 'Leadership & Communication',
      icon: <Users className="text-[#FFFF00]" size={24} />,
      color: '#FFFF00',
      skills: [
        'Technical Team Leadership',
        'Public Speaking & Student Mentoring',
        'Curriculum Development',
        'PR & Conference Organizing',
        'Broadcasting & Journalism',
        'Professional Scriptwriting',
      ],
    },
    {
      title: 'Accounting & Business',
      icon: <Briefcase className="text-[#FF6B35]" size={24} />,
      color: '#FF6B35',
      skills: [
        'Financial Accounting & Finance',
        'Financial & Business Analysis',
        'Data Analysis & Risk Assessment',
        'Digital Marketing & Sales Management',
        'Supply Chain & Logistics Management',
        'Human Resources (HR)',
      ],
    },
  ];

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
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-white orbitron">
            Technical <span className="neon-text-blue">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-[#00F5FF] mx-auto mb-6 neon-blue"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive skillset covering offensive security, AI development, technical instruction, and financial analysis
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{
                scale: 1.03,
                boxShadow: `0 0 35px ${category.color}30`,
              }}
              className="glass-strong p-6 rounded-xl border transition-all duration-300"
              style={{ borderColor: `${category.color}20` }}
            >
              <div className="flex items-center gap-4 mb-6">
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
                <h3 className="text-lg text-white orbitron">{category.title}</h3>
              </div>

              <ul className="space-y-3">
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
