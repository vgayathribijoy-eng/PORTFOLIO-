import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import { contactInfo, personalInfo } from '../data/portfolioData';
import SectionHeading from './SectionHeading';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ onNotify }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedSubject.length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      onNotify?.({
        type: 'error',
        title: 'Please check the form fields',
        message: 'Correct the highlighted fields before sending your message.',
      });
      return;
    }

    setSubmittedData({ ...form });
    setForm(initialForm);
    setErrors({});
    onNotify?.({
      type: 'success',
      title: 'Message validated & prepared',
      message:
        'Thank you for reaching out! You can also launch your email app below to send directly.',
    });
  };

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(''), 2000);
      onNotify?.({
        type: 'success',
        title: `${label} copied`,
        message: `${value} copied to clipboard.`,
      });
    } catch {
      onNotify?.({
        type: 'info',
        title: label,
        message: value,
      });
    }
  };

  const handleSocialClick = (event, url, label) => {
    if (!url) {
      event.preventDefault();
      onNotify?.({
        type: 'info',
        title: `${label} — Placeholder`,
        message: `Update your ${label} URL in src/data/portfolioData.js.`,
      });
    }
  };

  const mailtoHref = submittedData
    ? `mailto:${contactInfo.email}?subject=${encodeURIComponent(
        `[Portfolio] ${submittedData.subject}`
      )}&body=${encodeURIComponent(
        `Hi ${personalInfo.name},\n\nFrom: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
      )}`
    : `mailto:${contactInfo.email}`;

  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect &"
          highlight="collaborate"
          description="Open to software engineering internships, technical collaborations, and IEEE student initiatives."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Info Cards */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Email {contactInfo.isEmailPlaceholder && '(Placeholder)'}
                    </p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="mt-1 block truncate text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('Email', contactInfo.email)}
                  aria-label="Copy email address"
                  className="rounded-lg border border-white/10 bg-slate-950/80 p-2 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
                >
                  {copiedField === 'Email' ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a
              href={contactInfo.linkedinUrl || '#contact'}
              target={contactInfo.linkedinUrl ? '_blank' : undefined}
              rel={contactInfo.linkedinUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) =>
                handleSocialClick(e, contactInfo.linkedinUrl, 'LinkedIn')
              }
              className="glass-card flex items-center gap-3.5 rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  LinkedIn {!contactInfo.linkedinUrl && '(Placeholder)'}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-white">
                  {contactInfo.linkedinHandle}
                </p>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={contactInfo.githubUrl || '#contact'}
              target={contactInfo.githubUrl ? '_blank' : undefined}
              rel={contactInfo.githubUrl ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, contactInfo.githubUrl, 'GitHub')}
              className="glass-card flex items-center gap-3.5 rounded-2xl p-5 transition hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                <Github className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  GitHub {!contactInfo.githubUrl && '(Placeholder)'}
                </p>
                <p className="mt-1 truncate text-sm font-medium text-white">
                  {contactInfo.githubHandle}
                </p>
              </div>
            </a>

            {/* Location Card */}
            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-slate-900 text-slate-300">
                <MapPin className="h-5 w-5 text-cyan-400" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-slate-200">
                  {contactInfo.location}
                </p>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="glass-card min-w-0 rounded-2xl p-6 sm:p-8 lg:col-span-7">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-white">
                  Message Ready to Send
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
                  Thank you, <span className="font-semibold text-white">{submittedData.name}</span>.
                  Since this portfolio runs as a static site without a backend server,
                  you can open your email client below with your message pre-filled.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="rounded-xl border border-white/15 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange('name')}
                      placeholder="Alex Johnson"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                        errors.name
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-cyan-400/60'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                        errors.email
                          ? 'border-rose-500/70 focus:border-rose-400'
                          : 'border-white/10 focus:border-cyan-400/60'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange('subject')}
                    placeholder="Software Engineering Internship Opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={`w-full rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.subject
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange('message')}
                    placeholder="Share details about an internship role, project collaboration, or question..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full resize-y rounded-xl border bg-slate-950/75 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none ${
                      errors.message
                        ? 'border-rose-500/70 focus:border-rose-400'
                        : 'border-white/10 focus:border-cyan-400/60'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-cyan-500/25 sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
