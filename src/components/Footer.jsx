import {
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaWhatsapp,
  FaArrowUp,
} from 'react-icons/fa6';

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: <FaLinkedinIn />,
    href: 'https://www.linkedin.com/in/rahimahmed01',
  },
  {
    name: 'GitHub',
    icon: <FaGithub />,
    href: 'https://github.com/Rahim-Ahmed-10',
  },
  {
    name: 'Facebook',
    icon: <FaFacebookF />,
    href: 'https://www.facebook.com/profile.php?id=100071816113262',
  },
  {
    name: 'WhatsApp',
    icon: <FaWhatsapp />,
    href: 'https://wa.me/8801690123104',
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  const handleTopClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#0a0a0a] border-t border-white/[0.08] text-slate-400">
      {/* Subtle Top Accent Glow Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan-400/35 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left: Status & Copyright (Name Removed) */}
        <div className="flex items-center gap-3 text-xs font-mono tracking-wide text-slate-500">
          <span className="inline-flex items-center gap-2 text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>Available for work</span>
          </span>

          <span className="text-white/15 select-none">•</span>

          <span>&copy; {year} All rights reserved</span>
        </div>

        {/* Right: Pill Social Icons + Back to Top */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                className="w-8 h-8 rounded-full bg-white/[0.03] hover:bg-cyan-400/10 border border-white/10 hover:border-cyan-400/40 text-slate-400 hover:text-cyan-300 flex items-center justify-center text-xs transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <span aria-hidden="true" className="h-4 w-px bg-white/10 mx-1.5" />

          <button
            type="button"
            onClick={handleTopClick}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-cyan-400/10 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-slate-300 hover:text-cyan-300 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
          >
            <span>Top</span>
            <FaArrowUp className="text-[10px] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;