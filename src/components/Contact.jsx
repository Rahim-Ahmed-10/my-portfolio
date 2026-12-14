import { motion } from 'framer-motion';
import {
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
} from 'react-icons/fa6';
import { FaMapMarkerAlt } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import ContactForm from './ContactForm';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: <FaLinkedinIn className="text-[#0A66C2]" />,
    href: 'https://www.linkedin.com/in/rahimahmed01',
  },
  {
    name: 'GitHub',
    icon: <FaGithub className="text-slate-100" />,
    href: 'https://github.com/Rahim-Ahmed-10',
  },
  {
    name: 'Facebook',
    icon: <FaFacebookF className="text-[#1877F2]" />,
    href: 'https://www.facebook.com/profile.php?id=100071816113262',
  },
  {
    name: 'WhatsApp',
    icon: <FaWhatsapp className="text-[#25D366]" />,
    href: 'https://wa.me/8801690123104',
    onClick: () =>
      toast.success('Opening WhatsApp...', {
        style: {
          background: '#0f172a',
          color: '#e2e8f0',
          border: '1px solid rgba(148, 163, 184, 0.25)',
          fontSize: '13px',
        },
        iconTheme: {
          primary: '#22d3ee',
          secondary: '#0f172a',
        },
      }),
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      data-purpose="contact-section"
      className="py-20 sm:py-24 lg:py-28 px-4 sm:px-6 md:px-10 lg:px-12 max-w-7xl mx-auto scroll-mt-28"
    >
      <Toaster position="bottom-center" />

      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
        <div className="space-y-2.5">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
            Let&apos;s Work Together
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Open to frontend, Next.js, and full-stack developer roles, freelance builds, and technical collaborations.
          </p>
        </div>
        <div className="h-px flex-1 bg-white/10 hidden md:block mb-3 ml-8" />
      </div>

      {/* Dual-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Info & Socials Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-5 rounded-2xl bg-slate-950/85 border border-white/10 p-5 sm:p-7 flex flex-col justify-between space-y-7"
        >
          <div className="space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-100">
                Direct Channels
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Reach out directly by email or phone for quick responses regarding projects or interviews.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:rahimahmed01690@gmail.com"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center text-cyan-400 text-base shrink-0">
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Email
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors break-all">
                    rahimahmed01690@gmail.com
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/8801690123104"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center text-emerald-400 text-base shrink-0">
                  <FaPhone />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Phone / WhatsApp
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-cyan-300 transition-colors">
                    +880 1690-123104
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-900/80 border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center text-sky-400 text-base shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    Location
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-100">
                    Dhaka, Bangladesh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-5 border-t border-white/10">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block mb-3">
              Profiles &amp; Socials
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={link.onClick}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800/90 border border-white/10 hover:border-cyan-400/35 transition-colors text-xs sm:text-sm font-medium text-slate-200 hover:text-cyan-300"
                >
                  <span className="text-base shrink-0">{link.icon}</span>
                  <span className="truncate">{link.name}</span>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="lg:col-span-7"
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
