import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';

const ContactForm = () => {
  const formRef = useRef(null);
  const timeoutRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: null, message: '' });

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form) return;

    const name = form.from_name?.value.trim() || '';
    const email = form.from_email?.value.trim() || '';
    const message = form.message?.value.trim() || '';

    if (!name || !email || !message) {
      setStatus({
        type: 'error',
        message: 'Please fill out your name, email address, and message.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_ub2eh3g';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_ue2drh2';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'AHR6j1QuXodw1nf78';

    emailjs
      .sendForm(serviceId, templateId, form, publicKey)
      .then(
        () => {
          setStatus({
            type: 'success',
            message: 'Message sent successfully. I will get back to you soon.',
          });
          form.reset();
          setIsSubmitting(false);

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          timeoutRef.current = setTimeout(() => {
            setStatus({ type: null, message: '' });
          }, 5000);
        },
        (error) => {
          console.error('EmailJS Error:', error?.status || '', error?.text || error);
          setStatus({
            type: 'error',
            message: 'Could not send message right now. Please try again or email directly.',
          });
          setIsSubmitting(false);
        }
      );
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/85 border border-white/10 p-5 sm:p-7">
      <div className="mb-6">
        <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-1">
          Get In Touch
        </p>
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-100">
          Send a Message
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Have a full-stack project, freelance inquiry, or role opportunity? Drop a note below.
        </p>
      </div>

      {/* Status Banner */}
      <AnimatePresence mode="wait">
        {status.type && (
          <motion.div
            key={status.type}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className={`mb-5 flex items-center gap-3 p-3.5 rounded-xl border text-xs sm:text-sm ${
              status.type === 'success'
                ? 'bg-emerald-950/50 border-emerald-500/30 text-emerald-300'
                : 'bg-rose-950/50 border-rose-500/30 text-rose-300'
            }`}
          >
            {status.type === 'success' ? (
              <FaCheckCircle className="text-base shrink-0 text-emerald-400" />
            ) : (
              <FaExclamationCircle className="text-base shrink-0 text-rose-400" />
            )}
            <p className="font-medium leading-snug">{status.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <form ref={formRef} onSubmit={sendEmail} noValidate className="space-y-4 sm:space-y-5 text-left">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="from_name"
              className="block text-xs font-medium text-slate-300"
            >
              Your Name
            </label>
            <input
              type="text"
              name="from_name"
              id="from_name"
              required
              placeholder="Md Rahim Miah"
              className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-sm text-slate-100 placeholder:text-slate-500 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="from_email"
              className="block text-xs font-medium text-slate-300"
            >
              Email Address
            </label>
            <input
              type="email"
              name="from_email"
              id="from_email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-sm text-slate-100 placeholder:text-slate-500 transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="message"
            className="block text-xs font-medium text-slate-300"
          >
            Message
          </label>
          <textarea
            name="message"
            id="message"
            required
            rows={4}
            placeholder="Tell me about your project timeline, stack requirements, or team..."
            className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 text-sm text-slate-100 placeholder:text-slate-500 transition-colors resize-y min-h-[110px]"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 sm:h-12 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <FaSpinner className="text-sm animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <FaPaperPlane className="text-xs" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
