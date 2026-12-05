import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, ShieldCheck, CheckCircle2, FileImage, Sparkles } from 'lucide-react';

export interface CertificateData {
  id: string;
  title: string;
  issuer: string;
  category: string;
  color: string;
  imageUrl: string;
  skills?: string[];
}

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateData | null;
}

export function CertificateModal({ 
  isOpen, 
  onClose, 
  certificate
}: CertificateModalProps) {
  const [imageError, setImageError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isEnlarged, setIsEnlarged] = useState(false);

  // Reset image states when certificate changes or its imageUrl updates
  useEffect(() => {
    setImageError(false);
    setIsLoaded(false);
    setIsEnlarged(false);
  }, [certificate?.imageUrl, certificate?.id]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !certificate) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
          className="relative max-w-4xl w-full glass-strong rounded-2xl overflow-hidden border z-10 my-auto shadow-2xl flex flex-col max-h-[90vh]"
          style={{
            borderColor: `${certificate.color}60`,
            boxShadow: `0 0 60px ${certificate.color}25`
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-[#00F5FF]/15 flex items-start justify-between gap-4 bg-[#0A0F1C]/90">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold fira-code border"
                  style={{
                    color: certificate.color,
                    borderColor: `${certificate.color}50`,
                    backgroundColor: `${certificate.color}15`
                  }}
                >
                  {certificate.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-[#39FF14] fira-code">
                  <CheckCircle2 size={13} />
                  Verified Credential
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl text-white orbitron font-bold tracking-wide truncate">
                {certificate.title}
              </h3>
              <p className="text-[#00F5FF] fira-code text-xs sm:text-sm mt-1 truncate">
                Issuer: {certificate.issuer}
              </p>
            </div>

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="w-10 h-10 rounded-full glass-strong border border-[#FF073A]/40 text-[#FF073A] hover:bg-[#FF073A]/20 hover:border-[#FF073A] flex items-center justify-center transition-colors shrink-0"
              title="Close (Esc)"
            >
              <X size={20} />
            </motion.button>
          </div>

          {/* Body / Certificate Image Viewer + Verified Skills */}
          <div className="relative flex-1 overflow-auto bg-[#070B14] p-4 sm:p-6 flex flex-col items-center justify-center min-h-[350px]">
            {/* Cyber Grid background */}
            <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

            {!imageError ? (
              <div className="relative w-full flex flex-col items-center justify-center select-none">
                {/* Protected Image Container */}
                <div className="relative inline-flex items-center justify-center max-w-full select-none overflow-hidden rounded-lg">
                  {/* Image Display */}
                  <img
                    src={certificate.imageUrl}
                    alt={certificate.title}
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                    onLoad={() => setIsLoaded(true)}
                    onError={() => setImageError(true)}
                    className={`max-w-full object-contain rounded-lg border border-[#00F5FF]/20 shadow-2xl transition-all duration-300 pointer-events-none select-none ${
                      isEnlarged ? 'max-h-[78vh] scale-100' : 'max-h-[52vh]'
                    } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                  />

                  {/* Multi-Platform Transparent Touch & Right-Click Shield */}
                  <div 
                    className="absolute inset-0 z-20 bg-transparent select-none cursor-default image-shield"
                    onContextMenu={(e) => e.preventDefault()}
                    onDragStart={(e) => e.preventDefault()}
                  />

                  {/* Anti-Theft Watermark Holographic Overlay */}
                  <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-20 select-none overflow-hidden">
                    <div className="rotate-[-22deg] text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#00F5FF] text-center whitespace-nowrap bg-black/40 px-4 py-1 border border-[#00F5FF]/30 rounded">
                      CYBERSECURITY VERIFIED CREDENTIAL • NOT FOR DISTRIBUTION • PROTECTED VIEW
                    </div>
                  </div>
                </div>

                {/* Loading skeleton while image loads */}
                {!isLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <div className="w-12 h-12 border-2 border-[#00F5FF] border-t-transparent rounded-full animate-spin" />
                    <span className="text-xs text-gray-400 fira-code">Loading credential...</span>
                  </div>
                )}
              </div>
            ) : (
              /* Fallback view when image is loading or unavailable */
              <div className="text-center p-6 sm:p-8 max-w-lg flex flex-col items-center justify-center">
                <motion.div
                  className="w-24 h-24 rounded-3xl glass-strong border-2 flex items-center justify-center mb-6"
                  style={{
                    borderColor: certificate.color,
                    boxShadow: `0 0 35px ${certificate.color}40`
                  }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Award size={52} style={{ color: certificate.color }} />
                </motion.div>

                <h4 className="text-lg text-white orbitron mb-2 font-bold">
                  {certificate.title}
                </h4>
                <p className="text-sm text-gray-400 fira-code mb-4">
                  {certificate.issuer}
                </p>

                <div className="px-4 py-2 glass-strong rounded-xl border border-[#00F5FF]/30 text-xs fira-code text-[#00F5FF] flex items-center gap-2">
                  <FileImage size={15} />
                  <span>Official Accredited & Verified Credential</span>
                </div>
              </div>
            )}

            {/* Verified Skills Section inside Modal */}
            {certificate.skills && certificate.skills.length > 0 && (
              <div className="relative z-10 w-full max-w-3xl mt-5 pt-4 border-t border-white/10">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 fira-code mb-2.5">
                  <Sparkles size={13} style={{ color: certificate.color }} />
                  <span>Verified Skills & Competencies:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-xs fira-code border"
                      style={{
                        color: '#E2E8F0',
                        borderColor: `${certificate.color}40`,
                        backgroundColor: `${certificate.color}12`
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Bar */}
          <div className="p-4 bg-[#0A0F1C]/90 border-t border-[#00F5FF]/15 flex flex-wrap items-center justify-between gap-3 text-xs fira-code">
            <div className="flex items-center gap-2 text-[#39FF14]">
              <ShieldCheck size={16} />
              <span>Official Accreditation Verified • Protected Asset</span>
            </div>

            <div className="flex items-center gap-2.5">
              {!imageError && isLoaded && (
                <button
                  type="button"
                  onClick={() => setIsEnlarged(!isEnlarged)}
                  className="px-3.5 py-1.5 glass-strong rounded-lg border border-[#00F5FF]/40 text-[#00F5FF] hover:bg-[#00F5FF]/15 flex items-center gap-1.5 transition-colors cursor-pointer select-none"
                >
                  <ShieldCheck size={13} />
                  <span>{isEnlarged ? 'Standard Size' : 'Enlarge Preview'}</span>
                </button>
              )}

              <button
                onClick={onClose}
                className="px-4 py-1.5 glass rounded-lg border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
}
