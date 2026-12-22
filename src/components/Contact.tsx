import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import { submitContactForm } from '../services/contactService';
import type { ContactFormPayload } from '../types/portfolio';
import { LeetCodeIcon } from './icons/LeetCodeIcon';
import { useToast } from './ToastProvider';
import { Reveal } from './Reveal';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: ContactFormPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const Contact: React.FC = () => {
  const { showToast } = useToast();
  const [values, setValues] = useState<ContactFormPayload>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const inFlightRef = useRef(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const validate = (data: ContactFormPayload): FormErrors => {
    const next: FormErrors = {};
    const name = data.name.trim();
    const email = data.email.trim();
    const subject = data.subject.trim();
    const message = data.message.trim();

    if (!name) next.name = 'Name is required.';
    else if (name.length < 2 || name.length > 100)
      next.name = 'Name must be between 2 and 100 characters.';

    if (!email) next.email = 'Email is required.';
    else if (!emailRegex.test(email) || email.length > 150)
      next.email = 'Please enter a valid email address.';

    if (!subject) next.subject = 'Subject is required.';
    else if (subject.length < 3 || subject.length > 150)
      next.subject = 'Subject must be between 3 and 150 characters.';

    if (!message) next.message = 'Message is required.';
    else if (message.length < 10 || message.length > 3000)
      next.message = 'Message must be between 10 and 3000 characters.';

    return next;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) setStatus(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.socials.email);
      setCopied(true);
      showToast('Email copied', personalInfo.socials.email, 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Email address', personalInfo.socials.email, 'info');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlightRef.current || submitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    setStatus(null);

    try {
      const result = await submitContactForm({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });

      if (result.success) {
        setStatus({ type: 'success', message: result.message });
        setValues(initialValues);
        setErrors({});
        showToast('Message sent', result.message, 'success');
      } else {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors as FormErrors);
        }
        setStatus({ type: 'error', message: result.message });
      }
    } finally {
      setSubmitting(false);
      inFlightRef.current = false;
    }
  };

  const inputBase =
    'w-full rounded-lg border bg-[#101010] px-4 py-3 text-sm text-white placeholder-[#6B6B6B] transition-all duration-200 focus:border-[#E50914] focus:outline-none focus:ring-2 focus:ring-[#E50914]/30 disabled:opacity-60';

  const socialCards = [
    {
      label: 'LinkedIn',
      sublabel: 'in/siddheshkatale',
      href: personalInfo.socials.linkedin,
      icon: Linkedin,
    },
    {
      label: 'GitHub',
      sublabel: '@siddhesh1215',
      href: personalInfo.socials.github,
      icon: Github,
    },
    {
      label: 'LeetCode',
      sublabel: 'SiddheshKatale',
      href: personalInfo.socials.leetcode,
      icon: LeetCodeIcon,
    },
  ];

  return (
    <section id="contact" className="relative bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-[440px] w-[440px] rounded-full bg-[#E50914]/[0.09] blur-[150px]"
      />

      <div className="section-container relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="section-eyebrow">
                <Mail className="h-3.5 w-3.5" />
                <span>Get In Touch</span>
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
                Let&apos;s Create Something Extraordinary.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#B3B3B3]">
                Open to software engineering opportunities, backend architecture collaborations, and impactful AI-powered builds.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="mt-8 space-y-3.5">
              <div className="cinema-card-hover flex items-center justify-between gap-3 rounded-xl p-4">
                <a
                  href={`mailto:${personalInfo.socials.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E50914]/40 bg-[#E50914]/12 text-[#E50914]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#B3B3B3]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-white">
                      {personalInfo.socials.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#B3B3B3] transition-colors hover:border-[#E50914]/60 hover:text-white"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#E50914]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {socialCards.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Open ${social.label} Profile`}
                      className="cinema-card-hover flex items-center justify-between gap-2.5 rounded-xl p-3.5 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-[#101010] text-[#E50914]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white">
                            {social.label}
                          </p>
                          <p className="truncate font-mono text-[10px] text-[#B3B3B3]">
                            {social.sublabel}
                          </p>
                        </div>
                      </div>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#7A7A7A] xl:hidden" />
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.14}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-cinema rounded-2xl p-6 sm:p-8"
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-white">
                    Send a Message
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E50914]/35 bg-[#E50914]/10 px-2.5 py-1 font-mono text-[10px] text-[#FF4D55]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E50914]" />
                    <span>Spring Boot Mail API</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[#E5E5E5]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      disabled={submitting}
                      placeholder="Your name"
                      value={values.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      className={`${inputBase} ${
                        errors.name ? 'border-[#E50914]' : 'border-white/12'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#FF4D55]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium text-[#E5E5E5]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={150}
                      disabled={submitting}
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBase} ${
                        errors.email ? 'border-[#E50914]' : 'border-white/12'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#FF4D55]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-[#E5E5E5]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    disabled={submitting}
                    placeholder="Project collaboration, internship, or inquiry"
                    value={values.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    className={`${inputBase} ${
                      errors.subject ? 'border-[#E50914]' : 'border-white/12'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-[#FF4D55]">{errors.subject}</p>
                  )}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[#E5E5E5]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={3000}
                    disabled={submitting}
                    placeholder="Tell me about your idea or project..."
                    value={values.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    className={`${inputBase} resize-none ${
                      errors.message ? 'border-[#E50914]' : 'border-white/12'
                    }`}
                  />
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    {errors.message ? (
                      <p className="text-xs text-[#FF4D55]">{errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <span className="font-mono text-[10px] text-[#7A7A7A]">
                      {values.message.length}/3000
                    </span>
                  </div>
                </div>

                {status && (
                  <div
                    role={status.type === 'error' ? 'alert' : 'status'}
                    className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                      status.type === 'success'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                        : 'border-[#E50914]/45 bg-[#E50914]/12 text-red-100'
                    }`}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D55]" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="font-mono text-[11px] text-[#7A7A7A]">
                    POST <span className="text-[#B3B3B3]">/api/contact</span>
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
