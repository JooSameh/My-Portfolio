import { Code, Shield, Server, Briefcase, Brain, Users } from 'lucide-react';
import { motion } from 'motion/react';

export function Skills() {
  const skillCategories = [
    {
      title: "Offensive Security",
      icon: <Shield className="text-[#00F5FF]" size={24} />,
      skills: [
        "Penetration Testing & VAPT",
        "Web Application Security",
        "SQL Injection & XSS",
        "Red Teaming & Social Engineering",
        "Vulnerability Research & Auditing",
        "Nmap & Metasploit Framework",
        "Network Reconnaissance"
      ],
      color: '#00F5FF'
    },
    {
      title: "AI & Development",
      icon: <Brain className="text-[#39FF14]" size={24} />,
      skills: [
        "Python (Programming Language)",
        "Full-Stack Web Development",
        "LLM API Integration (Qwen 2.5)",
        "Gradio & AI Automation",
        "SQLite (Secure DB)",
        "Hardware & Software Troubleshooting"
      ],
      color: '#39FF14'
    },
    {
      title: "Systems & Infrastructure",
      icon: <Server className="text-[#B026FF]" size={24} />,
      skills: [
        "Critical Infrastructure Protection (CIP)",
        "Operational Technology (OT) Security",
        "IPv4 Addressing & Protocols Standards",
        "Application Layer & Wireless Access",
        "OS Security & Linux Administration",
        "Windows Server & NTFS/FAT32"
      ],
      color: '#B026FF'
    },
    {
      title: "Security Tools & Analysis",
      icon: <Code className="text-[#FF073A]" size={24} />,
      skills: [
        "Burp Suite",
        "Scapy (Packet Sniffing & Analysis)",
        "Vulnerability Scanning & Reporting",
        "XSS Mitigation Tools",
        "Exploiting Networks & Applications",
        "Microsoft Office Suite"
      ],
      color: '#FF073A'
    },
    {
      title: "Leadership & Communication",
      icon: <Users className="text-[#FFFF00]" size={24} />,
      skills: [
        "Technical Team Leadership",
        "Public Speaking & Student Mentoring",
        "Curriculum Development",
        "PR & Conference Organizing",
        "Broadcasting & Journalism",
        "Professional Scriptwriting"
      ],
      color: '#FFFF00'
    },
    {
      title: "Accounting & Business",
      icon: <Briefcase className="text-[#FF6B35]" size={24} />,
      skills: [
        "Financial Accounting & Finance",
        "Financial & Business Analysis",
        "Data Analysis & Risk Assessment",
        "Digital Marketing & Sales Management",
        "Supply Chain & Logistics Management",
        "Human Resources (HR)"
      ],
      color: '#FF6B35'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1C] via-[#0D1421] to-[#0A0F1C]" />
      <div className="absolute inset-0 cyber-grid opacity-10" />
      
      {/* Floating orbs */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20"
        style={{ 
          left: '10%', 
          top: '20%',
          background: 'radial-gradient(circle, rgba(0, 245, 255, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)'
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: `0 0 40px ${category.color}40`
              }}
              className="glass-strong p-6 rounded-lg border transition-all duration-300"
              style={{ borderColor: `${category.color}20` }}
            >
              <div className="flex items-center mb-4">
                <motion.div
                  className="w-12 h-12 glass rounded-lg flex items-center justify-center mr-4"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  style={{ borderColor: `${category.color}40`, borderWidth: 1 }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="text-lg text-white orbitron">{category.title}</h3>
              </div>
              
              <div className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (index * 0.1) + (skillIndex * 0.05) }}
                    className="flex items-center group"
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full mr-3 flex-shrink-0"
                      style={{ backgroundColor: category.color }}
                      whileHover={{ scale: 1.5 }}
                    />
                    <span className="text-gray-300 text-sm group-hover:text-[#E2E8F0] transition-colors fira-code">
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
