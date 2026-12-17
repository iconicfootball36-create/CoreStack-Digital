import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Handshake,
  Loader2,
  Mail,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitContactEnquiry } from '../lib/dataService';
import { EnquiryType, FIELD_LIMITS } from '../types';

interface ContactFormState {
  fullName: string;
  email: string;
  organization: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  fullName: '',
  email: '',
  organization: '',
  enquiryType: 'business',
  subject: '',
  message: '',
};

export function ContactPage() {
  usePageMeta(
    'Contact – CoreStack Digital',
    'Get in touch with CoreStack Digital for business enquiries, strategic partnerships, or recruitment information.'
  );

  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormState, string>> = {};
    if (form.fullName.trim().length < FIELD_LIMITS.FULL_NAME_MIN) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!FIELD_LIMITS.EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < FIELD_LIMITS.SUBJECT_MIN) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (form.message.trim().length < FIELD_LIMITS.MESSAGE_MIN) {
      nextErrors.message = 'Please enter at least 10 characters in your message.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const refId = await submitContactEnquiry(form);
      setSubmittedRef(refId);
      setForm(INITIAL_CONTACT);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not send your enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const socialEntries = [
    { name: 'LinkedIn', url: COMPANY_INFO.socialLinks.linkedin, envKey: 'VITE_LINKEDIN_URL' },
    { name: 'X (Twitter)', url: COMPANY_INFO.socialLinks.x, envKey: 'VITE_X_URL' },
    { name: 'GitHub', url: COMPANY_INFO.socialLinks.github, envKey: 'VITE_GITHUB_URL' },
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-[#050B24] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
            Contact Us
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            Start a conversation with CoreStack Digital.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Reach out for business enquiries, institutional or product partnerships, or questions
            about our product portfolio.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#F5F8FF] py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Channels, Partnerships, Recruitment */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <div className="flex items-center gap-2.5 text-[#0866F5]">
                <Mail className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-[#050B24]">
                  Official Company Email
                </h2>
              </div>
              {COMPANY_INFO.email ? (
                <p className="mt-3 text-sm text-slate-700">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#0866F5] hover:underline break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </p>
              ) : (
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Official corporate email address will be published here once configured via{' '}
                  <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                    VITE_COMPANY_EMAIL
                  </code>
                  . Meanwhile, please submit your enquiry directly using the form.
                </p>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <div className="flex items-center gap-2.5 text-[#0866F5]">
                <Handshake className="w-5 h-5" />
                <h2 className="font-display text-lg font-bold text-[#050B24]">
                  Partnership Enquiries
                </h2>
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                We collaborate with educational institutions, community organizations, and
                technology partners aligned with practical digital products such as Learnora and
                upcoming initiatives. Select &ldquo;Partnership Enquiry&rdquo; in the form to send
                a proposal.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <h2 className="font-display text-lg font-bold text-[#050B24]">Social Channels</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {socialEntries.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-4">
                    <span className="text-slate-700 font-medium">{item.name}</span>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0866F5] hover:underline font-medium"
                      >
                        <span>Visit profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">
                        Configurable ({item.envKey})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#050B24] text-white rounded-xl p-7">
              <h2 className="font-display text-lg font-bold">Looking to join the team?</h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Please submit applications through our dedicated Careers portal rather than the
                general contact form.
              </p>
              <Link
                to="/careers"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#168BFF] hover:text-white transition-colors"
              >
                <span>Go to Careers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Business & Partnership Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-[#050B24] tracking-tight">
                Business &amp; Partnership Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Messages submitted here are stored directly in our corporate enquiry system for
                leadership follow-up.
              </p>

              {submittedRef && (
                <div
                  role="status"
                  className="mt-6 bg-[#F5F8FF] border border-emerald-200 rounded-xl p-5 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-[#050B24]">
                      Enquiry received successfully
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Thank you for contacting CoreStack Digital. Our team will review your message
                      and respond via email.
                    </p>
                    <p className="text-xs text-slate-500 font-mono mt-1.5">
                      Reference ID: {submittedRef}
                    </p>
                  </div>
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="mt-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-red-700">{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#050B24] mb-1.5"
                    >
                      Full name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      maxLength={FIELD_LIMITS.FULL_NAME_MAX}
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#050B24] mb-1.5"
                    >
                      Email address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={FIELD_LIMITS.EMAIL_MAX}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@organization.com"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-sm font-medium text-[#050B24] mb-1.5"
                    >
                      Company / Organization (optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      maxLength={FIELD_LIMITS.ORGANIZATION_MAX}
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Organization name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-sm font-medium text-[#050B24] mb-1.5"
                    >
                      Enquiry type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-type"
                      value={form.enquiryType}
                      onChange={(e) =>
                        setForm({ ...form, enquiryType: e.target.value as EnquiryType })
                      }
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                    >
                      <option value="business">Business Enquiry</option>
                      <option value="partnership">Partnership Enquiry</option>
                      <option value="general">General Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#050B24] mb-1.5"
                  >
                    Subject <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.SUBJECT_MAX}
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Brief summary of your enquiry"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-600">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#050B24] mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    maxLength={FIELD_LIMITS.MESSAGE_MAX}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share context on how CoreStack Digital can work with you..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] disabled:opacity-60 rounded-lg transition-colors"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{submitting ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
