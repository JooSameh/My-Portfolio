import { Award, Eye, ShieldCheck, CheckCircle2, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CertificateModal, CertificateData } from './CertificateModal';

interface VerifyLink {
  label: string;
  url: string;
}

interface RawCertificate {
  id: string;
  title: string;
  issuer: string;
  category: string;
  color: string;
  defaultUrl: string;
  verifyLinks?: VerifyLink[];
  skills?: string[];
}

export function Certifications() {
  const [selectedCertId, setSelectedCertId] = useState<string | null>(null);

  // Preserve any custom attached images from localStorage (strictly validated against untrusted external URLs)
  const [customImages] = useState<Record<string, string>>(() => {
    const saved: Record<string, string> = {};
    const isSafeImageSrc = (src: string) =>
      /^\/[a-zA-Z0-9._/-]+$/.test(src) ||
      /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(src);
    try {
      for (let i = 1; i <= 23; i++) {
        const id = `cert-${i}`;
        const val = localStorage.getItem(`cert_image_${id}`);
        if (val && isSafeImageSrc(val)) saved[id] = val;
      }
    } catch (e) {
      console.error(e);
    }
    return saved;
  });

  const rawCertificates: RawCertificate[] = [
    {
      id: "cert-12",
      title: "Ethical Hacker",
      issuer: "Cisco Networking Academy",
      category: "Cybersecurity",
      color: "#00F5FF",
      defaultUrl: "/assets/aistudio/1794924520136_5395519f.jpeg",
      verifyLinks: [
        { label: "Credly", url: "https://www.credly.com/badges/ce7f9fc8-01c8-4289-a1d9-21bbcc284c80" }
      ],
      skills: [
        "Penetration Testing",
        "Ethical Hacking",
        "Vulnerability Assessment",
        "Exploiting Applications",
        "Exploiting Networks",
        "IoT Security",
        "Social Engineering",
        "Vulnerability Scanning",
        "Pentesting Tools",
        "Reporting"
      ]
    },
    {
      id: "cert-13",
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      category: "Networking",
      color: "#00F5FF",
      defaultUrl: "/assets/aistudio/1794923398893_fb0a9f2a.jpeg",
      verifyLinks: [
        { label: "Credly", url: "https://www.credly.com/badges/c310ccdf-3e4b-4ff0-b62f-e566116cf037" }
      ],
      skills: [
        "Protocols Standards",
        "IPv4 Addresses",
        "Application Layer Services",
        "Wireless Access",
        "Network Types",
        "Network Media"
      ]
    },
    {
      id: "cert-14",
      title: "OPSWAT Cybersecurity Fundamentals Associate (OCFA)",
      issuer: "OPSWAT Academy",
      category: "Cybersecurity",
      color: "#39FF14",
      defaultUrl: "/assets/aistudio/1789873405430_c1b4b886.jpeg",
      verifyLinks: [
        { label: "Credly", url: "https://www.credly.com/badges/f00a1e36-9779-40bc-ae88-d61162735153" },
        { label: "OPSWAT", url: "https://learn.opswatacademy.com/certificate/5Sog4llqtQ" }
      ],
      skills: [
        "Cybersecurity",
        "Operational Technology (OT) Security",
        "Ethical Hacking"
      ]
    },
    {
      id: "cert-15",
      title: "Introduction to Critical Infrastructure Protection (ICIP)",
      issuer: "OPSWAT Academy",
      category: "Cybersecurity",
      color: "#39FF14",
      defaultUrl: "/assets/aistudio/introduction_to_cip_e4c53b31.png",
      verifyLinks: [
        { label: "Credly", url: "https://www.credly.com/badges/917b32c1-77c5-4fb0-af54-680770de6bf8" },
        { label: "OPSWAT", url: "https://learn.opswatacademy.com/certificate/wnhJvWU3YQ" }
      ],
      skills: [
        "Critical Infrastructure Protection",
        "Critical Infrastructure"
      ]
    },
    {
      id: "cert-16",
      title: "Cyber Security — Level 3 (Advanced)",
      issuer: "PathLine Training Academy",
      category: "Cybersecurity",
      color: "#FF073A",
      defaultUrl: "/assets/aistudio/1795292621455_67dcdfec.png",
      verifyLinks: [
        { label: "PathLine Training Academy", url: "https://www.pathlineta.com/certificate/af283595-3cc1-457e-9bd7-b65a3567f2f8" }
      ],
      skills: [
        "Vulnerability Assessment and Penetration Testing (VAPT)",
        "Web Application Security",
        "SQL Injection",
        "XSS",
        "Red Teaming"
      ]
    },
    {
      id: "cert-17",
      title: "MINI MBA — Diploma of Proficiency (60 Hours, Excellent)",
      issuer: "American Board of Professional Studies (ABPS), USA",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-1.jpg"
    },
    {
      id: "cert-18",
      title: "Mini Master of Business Administration (Comprehensive Program)",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-6.jpg"
    },
    {
      id: "cert-19",
      title: "Mini MBA — Financial Management Diploma",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-2.jpg"
    },
    {
      id: "cert-20",
      title: "Mini MBA — Project Management Diploma",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-3.jpg"
    },
    {
      id: "cert-21",
      title: "Mini MBA — Marketing & Sales Management Diploma",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-4.jpg"
    },
    {
      id: "cert-22",
      title: "Mini MBA — Entrepreneurship Diploma",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-5.jpg"
    },
    {
      id: "cert-23",
      title: "Mini MBA — Human Resources Management Diploma",
      issuer: "Egyptian Science House (بيت العلم المصري)",
      category: "Business & MBA",
      color: "#FFD700",
      defaultUrl: "/cert-mba-7.jpg"
    },
    {
      id: "cert-1",
      title: "Financial Literacy Certificate",
      issuer: "Egyptian Banking System Model (EBSM) & E-Bank",
      category: "Banking",
      color: "#00F5FF",
      defaultUrl: "/cert-1.jpg"
    },
    {
      id: "cert-2",
      title: "Financial Literacy & Entrepreneurship",
      issuer: "Agricultural Bank of Egypt",
      category: "Banking",
      color: "#00F5FF",
      defaultUrl: "/cert-2.jpg"
    },
    {
      id: "cert-3",
      title: "Appreciation Certificate",
      issuer: "Akademia Akhbar Al Youm - Choral Team Performance",
      category: "Arts",
      color: "#FF073A",
      defaultUrl: "/cert-3.jpg"
    },
    {
      id: "cert-4",
      title: "Professional Media Diploma - Broadcasting",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-4.jpg"
    },
    {
      id: "cert-5",
      title: "Professional Media Diploma - Broadcasting & Television (2024)",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-5.jpg"
    },
    {
      id: "cert-6",
      title: "Professional Media Diploma - Scriptwriting",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-6.jpg"
    },
    {
      id: "cert-7",
      title: "Professional Media Diploma - Marketing",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-7.jpg"
    },
    {
      id: "cert-8",
      title: "Professional Media Diploma - Public Relations",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-8.jpg"
    },
    {
      id: "cert-9",
      title: "Professional Media Diploma - Broadcasting & Television (2023)",
      issuer: "Nile Media & Nile Today",
      category: "Media",
      color: "#B026FF",
      defaultUrl: "/cert-9.jpg"
    },
    {
      id: "cert-10",
      title: "Banking Awareness Forum",
      issuer: "EG Bank, OBM & Ministry of Youth & Sports",
      category: "Banking",
      color: "#00F5FF",
      defaultUrl: "/cert-10.jpg"
    },
    {
      id: "cert-11",
      title: "IT Foundations",
      issuer: "Academy of Scientific Research & Technology (ENSTINET)",
      category: "Technology",
      color: "#39FF14",
      defaultUrl: "/cert-11.jpg"
    }
  ];

  // Build active certificate data for modal
  const selectedCert = rawCertificates.find(c => c.id === selectedCertId);
  const activeModalData: CertificateData | null = selectedCert ? {
    id: selectedCert.id,
    title: selectedCert.title,
    issuer: selectedCert.issuer,
    category: selectedCert.category,
    color: selectedCert.color,
    imageUrl: customImages[selectedCert.id] || selectedCert.defaultUrl,
    skills: selectedCert.skills
  } : null;

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1C] via-[#0D1421] to-[#0A0F1C]" />
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl mb-4 text-white orbitron">
            Certificates <span className="neon-text-blue">Gallery</span>
          </h2>
          <div className="w-20 h-1 bg-[#00F5FF] mx-auto mb-6 neon-blue"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional certifications and verified credentials across offensive security, media broadcasting, technology, and banking
          </p>
        </motion.div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rawCertificates.map((cert) => {
            const hasCustomImage = !!customImages[cert.id];
            const displayImageUrl = customImages[cert.id] || cert.defaultUrl;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="glass-strong rounded-xl overflow-hidden border border-[#00F5FF]/20 hover:border-[#00F5FF]/60 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                onClick={() => setSelectedCertId(cert.id)}
              >
                {/* Showcase Header: Either Real Image Thumbnail OR Glowing Seal */}
                <div className="relative h-44 bg-gradient-to-b from-[#0D1421] via-[#0A0F1C] to-[#0D1421] flex flex-col items-center justify-center border-b border-[#00F5FF]/10 overflow-hidden">
                  {/* Cyber Grid pattern */}
                  <div className="absolute inset-0 cyber-grid opacity-15" />
                  
                  {hasCustomImage ? (
                    /* Display Attached Image Thumbnail with Protection Shield */
                    <div className="relative w-full h-full p-2 flex items-center justify-center select-none overflow-hidden">
                      <img
                        src={displayImageUrl}
                        alt={cert.title}
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                        className="max-h-full max-w-full object-contain rounded-lg border border-[#00F5FF]/30 shadow-lg group-hover:scale-105 transition-transform duration-300 pointer-events-none select-none"
                      />
                      {/* Transparent Shield Overlay to prevent image long-press / download */}
                      <div 
                        className="absolute inset-0 z-10 bg-transparent select-none image-shield" 
                        onContextMenu={(e) => e.preventDefault()}
                        onDragStart={(e) => e.preventDefault()}
                      />
                    </div>
                  ) : (
                    /* Glowing Emblem Placeholder */
                    <>
                      <div
                        className="absolute w-32 h-32 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                        style={{ backgroundColor: cert.color }}
                      />

                      <motion.div 
                        className="relative z-10 w-20 h-20 rounded-2xl glass-strong border flex items-center justify-center transition-all duration-300"
                        style={{ 
                          borderColor: `${cert.color}60`,
                          boxShadow: `0 0 25px ${cert.color}30`
                        }}
                        whileHover={{ rotate: [0, -5, 5, 0] }}
                      >
                        <Award size={42} style={{ color: cert.color }} />
                      </motion.div>

                      <div className="relative z-10 mt-3 flex items-center gap-1.5 text-xs text-gray-400 fira-code">
                        <CheckCircle2 size={13} className="text-[#39FF14]" />
                        <span>Verified Credential</span>
                      </div>
                    </>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span 
                      className="px-3 py-1 glass-strong rounded-full text-xs font-semibold fira-code border"
                      style={{ 
                        color: cert.color,
                        borderColor: `${cert.color}50`,
                        boxShadow: `0 0 10px ${cert.color}20`
                      }}
                    >
                      {cert.category}
                    </span>
                  </div>

                  {/* Quick View Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0A0F1C]/75 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                    <div className="px-4 py-2 glass-strong rounded-full border border-[#00F5FF]/60 text-[#00F5FF] text-xs fira-code flex items-center gap-2 neon-blue shadow-lg">
                      <Eye size={14} />
                      <span>View & Enlarge</span>
                    </div>
                  </div>
                </div>

                {/* Certificate Info & Footer */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-white mb-2 orbitron text-sm font-semibold leading-snug group-hover:text-[#00F5FF] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-[#94A3B8] text-xs fira-code mb-4">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#00F5FF]/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs text-[#39FF14] fira-code">
                      <ShieldCheck size={14} />
                      <span>Verified</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {cert.verifyLinks?.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs fira-code glass border border-[#39FF14]/40 text-[#39FF14] hover:bg-[#39FF14]/15 transition-colors"
                          title={`Verify credential on ${link.label}`}
                        >
                          <span>{link.label}</span>
                          <ExternalLink size={11} />
                        </a>
                      ))}

                      <div className="text-xs text-[#00F5FF] fira-code flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity ml-1">
                        <span>Details</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cyberpunk Lightbox / Modal Component */}
      <CertificateModal
        isOpen={selectedCertId !== null}
        onClose={() => setSelectedCertId(null)}
        certificate={activeModalData}
      />
    </section>
  );
}
