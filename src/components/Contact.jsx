import React, { useState } from 'react';
import { personalData } from '../data/portfolioData';
import { AtSign, Copy, Check, Github, Linkedin, Mail, Send, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '6a17ccce-ae4c-4387-8e66-58b56e871d83';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(formData) {
  const errors = {};
  if (!formData.get('name')?.trim()) errors.name = 'Please enter your name.';

  const email = formData.get('email')?.trim() || '';
  if (!email) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(email))
    errors.email = 'Please enter a valid email address (e.g. name@example.com).';

  if (!formData.get('subject')?.trim()) errors.subject = 'Please enter a subject.';
  if (!formData.get('message')?.trim()) errors.message = 'Please enter a message.';
  return errors;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.emails.primary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable */
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    if (formData.get('botcheck')) return;

    const errors = validateForm(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus('error');
      setErrorMsg('Please fix the highlighted fields and try again.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Portfolio Contact: ${formData.get('subject') || 'New message'}`,
      from_name: formData.get('name'),
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      const body = `Name: ${payload.name}%0D%0AEmail: ${payload.email}%0D%0A%0D%0A${encodeURIComponent(
        formData.get('message') || ''
      )}`;
      window.location.href = `mailto:${personalData.emails.primary}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${body}`;
      setStatus('success');
      setFieldErrors({});
      form.reset();
      setTimeout(() => setStatus('idle'), 6000);
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setStatus('success');
        setFieldErrors({});
        form.reset();
        confetti({ particleCount: 70, spread: 55, origin: { y: 0.7 } });
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      setStatus('error');
      setErrorMsg(
        'Something went wrong sending your message. Please email me directly at ' +
          personalData.emails.primary
      );
    }
  };

  const handleFieldChange = (e) => {
    const { name } = e.target;
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <section id="contact" className="py-12 md:py-16 bg-[#0e1117]" aria-labelledby="contact-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={<span id="contact-heading">Contact</span>}
          description="I am open to software engineering internships, full-stack roles and collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={personalData.socials.emailPrimary}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-dev-accent hover:bg-dev-accentHover text-white text-sm font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Email me
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : `Copy email address ${personalData.emails.primary}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dev-borderStrong text-sm font-semibold text-dev-text hover:bg-dev-elevated transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-dev-green" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a href={personalData.socials.emailSecondary} className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dev-borderStrong text-sm font-semibold text-dev-text hover:bg-dev-elevated transition-colors">
                <AtSign className="w-4 h-4" aria-hidden="true" />
                Second email
              </a>
              <a href={personalData.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dev-borderStrong text-sm font-semibold text-dev-text hover:bg-dev-elevated transition-colors">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a href={personalData.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-dev-borderStrong text-sm font-semibold text-dev-text hover:bg-dev-elevated transition-colors">
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </Reveal>

          {/* Right Column: Web3Forms Contact Form */}
          <Reveal className="lg:col-span-7 dev-card p-6 sm:p-8 rounded-xl" delay={80}>
            <h3 className="text-lg font-bold text-white mb-5">Send a message</h3>

            {status === 'success' ? (
              <div
                className="p-8 rounded-xl bg-[#0d1117] border border-dev-green/40 text-center space-y-3 animate-fadeIn"
                role="status"
                aria-live="polite"
              >
                <div className="w-11 h-11 rounded-full bg-dev-green/15 text-dev-green flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>
                <h4 className="text-base font-bold text-white">Message sent</h4>
                <p className="text-dev-muted text-sm">
                  Thank you for reaching out. I will get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono text-dev-muted mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="e.g. Alex Smith"
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d1117] border border-dev-border text-white placeholder-slate-400 text-sm focus:outline-none focus:border-dev-accent"
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs text-red-400" role="alert">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono text-dev-muted mb-1.5"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="alex@company.com"
                      onChange={handleFieldChange}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d1117] border border-dev-border text-white placeholder-slate-400 text-sm focus:outline-none focus:border-dev-accent"
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs text-red-400" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-dev-muted mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Project or internship enquiry"
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d1117] border border-dev-border text-white placeholder-slate-400 text-sm focus:outline-none focus:border-dev-accent"
                  />
                  {fieldErrors.subject && (
                    <p id="contact-subject-error" className="mt-1 text-xs text-red-400" role="alert">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-dev-muted mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Hello Qadees, I'd like to discuss..."
                    onChange={handleFieldChange}
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#0d1117] border border-dev-border text-white placeholder-slate-400 text-sm focus:outline-none focus:border-dev-accent"
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-red-400" role="alert">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {status === 'error' && (
                  <div
                    className="flex items-start gap-2 p-3 rounded-lg bg-red-950/40 border border-red-500/40 text-red-300 text-xs"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-lg bg-dev-accent hover:bg-dev-accentHover text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-dev-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-dev-muted">
          <p>&copy; {new Date().getFullYear()} Qadees Asghar · UET Lahore</p>
        </footer>
      </div>
    </section>
  );
}
