import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FaLinkedinIn,
  FaGithub,
  FaFacebookF,
  FaWhatsapp,
  FaDownload,
  FaArrowUp,
} from 'react-icons/fa6';
import { resumeUrl } from '../data/config';

const SITEMAP_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    icon: <FaLinkedinIn />,
    href: 'https://www.linkedin.com/in/rahimahmed01',
    external: true,
  },
  {
    name: 'GitHub',
    icon: <FaGithub />,
    href: 'https://github.com/Rahim-Ahmed-10',
    external: true,
  },
  {
    name: 'Facebook',
    icon: <FaFacebookF />,
    href: 'https://www.facebook.com/profile.php?id=100071816113262',
    external: true,
  },
  {
    name: 'WhatsApp',
    icon: <FaWhatsapp />,
    href: 'https://wa.me/8801690123104',
    external: true,
  },
  {
    name: 'Resume',
    icon: <FaDownload />,
    href: resumeUrl,
    external: true,
  },
];

const formatDhakaTime = () => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '00:00';
  }
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const [dhakaTime, setDhakaTime] = useState(formatDhakaTime);

  useEffect(() => {
    setDhakaTime(formatDhakaTime());
    const timer = setInterval(() => {
      setDhakaTime(formatDhakaTime());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSectionLink = (e, href) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const id = href.slice(1);
    if (location.pathname !== '/') {
      navigate(id === 'hero' ? '/' : `/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 104;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0a0a0a] text-slate-300 pt-14 sm:pt-16 pb-8 px-4 sm:px-6 md:px-10 lg:px-12 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Top 3-Column Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pb-12 sm:pb-14">
          {/* Col 1: Sitemap */}
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-4">
              Sitemap
            </p>
            <ul className="space-y-2.5">
              {SITEMAP_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleSectionLink(e, item.href)}
                    className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    <span className="w-1 h-1 rounded-full bg-cyan-400/0 group-hover:bg-cyan-400 transition-colors" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: Elsewhere */}
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-4">
              Elsewhere
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  aria-label={social.name}
                  title={social.name}
                  className="w-9 h-9 rounded-full bg-slate-900/90 border border-white/15 hover:border-cyan-400/60 hover:bg-slate-800/90 text-slate-300 hover:text-cyan-300 flex items-center justify-center text-xs transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Right Now */}
          <div className="sm:text-right">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 mb-4">
              Right Now
            </p>
            <div className="inline-flex sm:flex-col sm:items-end items-center gap-2 sm:gap-1.5 text-xs">
              <div className="inline-flex items-center gap-2 text-slate-200 font-medium">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>
                  It&apos;s{' '}
                  <span className="font-mono text-slate-100">{dhakaTime}</span>{' '}
                  in Dhaka (UTC+6).
                </span>
              </div>
              <p className="text-slate-400">
                Open to full-stack &amp; remote roles.
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Display Wordmark */}
        <div className="border-y border-white/10 py-6 sm:py-8 select-none overflow-hidden">
          <div className="relative flex items-center justify-center">
            <div className="relative inline-block text-center font-sans font-extrabold uppercase tracking-[-0.045em] leading-[0.9] text-[clamp(3.2rem,17.5vw,13rem)] bg-gradient-to-b from-slate-100 via-slate-200 to-slate-500 bg-clip-text text-transparent">
              <span>RAHIM</span>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center align-super -ml-1 sm:-ml-2 w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full border border-cyan-400/70 bg-cyan-400/10"
              >
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-cyan-300" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500">
          <p>
            &copy; {currentYear} MD RAHIM MIAH
          </p>

          <a
            href="#hero"
            onClick={handleScrollTop}
            className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/70 border border-white/10 hover:border-cyan-400/40 text-slate-400 hover:text-cyan-300 transition-colors"
          >
            <span>Back to Top</span>
            <FaArrowUp className="text-[10px] transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;