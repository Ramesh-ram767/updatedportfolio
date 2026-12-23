import { useRef, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Copy, Mail, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { profile } from '../../data/profile';
import FoldSend from '../ui/FoldSend';
import { SectionHeading } from '../ui/SectionHeading';
import { SocialIcon } from '../ui/SocialIcon';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // honeypot
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid email address.';
  if (subject.length < 2) errors.subject = 'Please enter a subject.';
  if (message.length < 10) errors.message = 'Please enter at least 10 characters.';

  return errors;
}

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: null, message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const submitLockRef = useRef(false);

  const activeSocials = profile.socialLinks.filter((item) => Boolean(item.url));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status.type === 'error') {
      setStatus({ type: null, message: '' });
    }
  };

  // Called by FoldSend button — throws on validation/API error so FoldSend shows retry state
  const handleSend = async () => {
    if (submitLockRef.current) {
      throw new Error('Submission already in progress.');
    }

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fill out all required fields correctly.',
      });
      throw new Error('Validation failed');
    }

    submitLockRef.current = true;
    setSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors);
        const errorMessage =
          data?.error ||
          'Unable to send message right now. Please reach out directly via email.';
        setStatus({ type: 'error', message: errorMessage });
        throw new Error(errorMessage);
      }

      setForm(initialForm);
      setErrors({});
      setStatus({
        type: 'success',
        message:
          data.message ||
          "Thank you! Your message has been sent. I'll reply directly to your email soon.",
      });
    } finally {
      setSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const fieldClasses = (hasError) =>
    `theme-surface w-full rounded-xl border bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3fe9ff]/60 ${
      hasError
        ? 'border-rose-500/70 focus:border-rose-400'
        : 'border-[var(--border-subtle)] focus:border-[#3fe9ff]/70'
    }`;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative isolate overflow-hidden border-t border-[var(--border-subtle)] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="orb-float pointer-events-none absolute -right-28 top-1/4 z-0 h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-accent)' }}
      />
      <div
        aria-hidden="true"
        className="orb-float-delayed pointer-events-none absolute -left-24 bottom-12 z-0 h-72 w-72 rounded-full blur-[120px]"
        style={{ background: 'var(--glow-secondary)' }}
      />

      <div className="section-container relative z-10">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Get In Touch"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Direct Contact Details & Resume */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card theme-surface flex flex-col justify-between gap-8 rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                  Let&apos;s Connect
                </h3>
                <p className="font-seasons mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">
                  Reach out for internships, collaborations, hackathon teams, or project discussions.
                </p>
              </div>

              <div className="space-y-3">
                {/* Email row with Copy button */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/45 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--bg-secondary)] text-[#3fe9ff]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-medium text-[var(--text-primary)] hover:text-[#3fe9ff]"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors hover:border-[#3fe9ff] hover:text-[#3fe9ff] cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                {/* Location row */}
                <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/45 p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent-secondary)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Social Icons */}
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                  Social Profiles
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {activeSocials.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target={item.id === 'mail' ? undefined : '_blank'}
                      rel={item.id === 'mail' ? undefined : 'noopener noreferrer'}
                      aria-label={item.label}
                      title={item.label}
                      className="theme-surface inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] transition-transform duration-150 hover:scale-105 hover:border-[var(--border-accent)]"
                    >
                      <SocialIcon id={item.id} className="h-[19px] w-[19px]" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Download Resume with FoldSend */}
            <div>
              <FoldSend
                label="Download Resume"
                pendingLabel="Opening"
                successLabel="Opened"
                width={200}
                height={46}
                radius={14}
                onSend={() => {
                  window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
                }}
              />
            </div>
          </motion.aside>

          {/* RIGHT: Validated Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="glass-card theme-surface rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="space-y-4"
            >
              {/* Hidden honeypot field to deter spam bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange('website')}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-err' : undefined}
                    className={fieldClasses(Boolean(errors.name))}
                  />
                  {errors.name ? (
                    <p id="contact-name-err" className="mt-1 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-err' : undefined}
                    className={fieldClasses(Boolean(errors.email))}
                  />
                  {errors.email ? (
                    <p id="contact-email-err" className="mt-1 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Subject <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship opportunity, collaboration, or question"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
                  className={fieldClasses(Boolean(errors.subject))}
                />
                {errors.subject ? (
                  <p id="contact-subject-err" className="mt-1 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined}
                  className={`${fieldClasses(Boolean(errors.message))} resize-y`}
                />
                {errors.message ? (
                  <p id="contact-message-err" className="mt-1 text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {/* Status Banner */}
              {status.type ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {status.message}
                    {status.type === 'error' ? (
                      <>
                        {' '}
                        <a
                          href={`mailto:${profile.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Inquiry')}`}
                          className="underline hover:opacity-80"
                        >
                          Send via email app
                        </a>
                      </>
                    ) : null}
                  </span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <FoldSend
                  label="Send message"
                  pendingLabel="Sending"
                  successLabel="Sent"
                  retryLabel="Try again"
                  background="#1e1e22"
                  color="#fafafa"
                  successColor="#8cd8b6"
                  errorColor="#f29b91"
                  width={186}
                  height={50}
                  radius={15}
                  disabled={submitting}
                  onSend={handleSend}
                />

                <p className="text-xs text-[var(--text-secondary)]">
                  Replies sent directly to your email address.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
