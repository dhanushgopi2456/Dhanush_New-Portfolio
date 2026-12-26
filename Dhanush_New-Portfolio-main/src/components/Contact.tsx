import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Check, Copy } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const mailtoUrl = `mailto:${RESUME_DATA.personal.email}?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
      formData.name
    )}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`;
    window.open(mailtoUrl, '_blank');

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 section-rule">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
                Contact
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-slate-400 leading-relaxed max-w-[42ch]">
                Open to full-time software engineering, full-stack, and applied GenAI roles. The fastest way to reach me is email.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 py-3 border-b border-white/[0.08]">
                <a
                  href={`mailto:${RESUME_DATA.personal.email}`}
                  className="inline-flex items-center gap-3 text-slate-200 hover:text-white transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="truncate">{RESUME_DATA.personal.email}</span>
                </a>
                <button
                  onClick={() => handleCopy(RESUME_DATA.personal.email, 'email')}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-md text-slate-500 hover:text-slate-200 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 py-3 border-b border-white/[0.08]">
                <a
                  href={`tel:${RESUME_DATA.personal.phone}`}
                  className="inline-flex items-center gap-3 text-slate-200 hover:text-white transition-colors font-mono text-xs sm:text-sm tnum"
                >
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>{RESUME_DATA.personal.phone}</span>
                </a>
                <button
                  onClick={() => handleCopy(RESUME_DATA.personal.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="p-1.5 rounded-md text-slate-500 hover:text-slate-200 transition-colors cursor-pointer shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3 py-3 border-b border-white/[0.08] text-slate-300">
                <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                <span>{RESUME_DATA.personal.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1 text-sm">
              <a
                href={RESUME_DATA.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={RESUME_DATA.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right direct email form */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleSubmit}
            className="lg:col-span-7 glass-surface rounded-2xl p-6 sm:p-8 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs text-slate-400 mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.1] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs text-slate-400 mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.1] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs text-slate-400 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="Role details, project scope, or a quick note..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg bg-[#090a0f] border border-white/[0.1] text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-sky-400 transition-colors leading-relaxed resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-500">
                Opens a pre-filled draft in your email client.
              </p>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-100 hover:bg-white text-slate-950 text-sm font-medium transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send email</span>
              </button>
            </div>

            {submitted && (
              <p className="text-xs text-emerald-400 font-mono pt-1">
                Email client opened. Thanks for reaching out.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};
