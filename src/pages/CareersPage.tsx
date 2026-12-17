import React, { useEffect, useState } from 'react';
import { AlertCircle, ArrowDown, CheckCircle2, Info, Loader2 } from 'lucide-react';
import { CONFIRMED_JOB_OPENINGS } from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchPublicJobOpenings, submitCareerApplication } from '../lib/dataService';
import { FIELD_LIMITS, JobOpening } from '../types';

interface FormState {
  fullName: string;
  email: string;
  whatsappNumber: string;
  location: string;
  position: string;
  relevantSkills: string;
  portfolioUrl: string;
  linkedinUrl: string;
  motivation: string;
  additionalInfo: string;
  consentAccepted: boolean;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  whatsappNumber: '',
  location: '',
  position: CONFIRMED_JOB_OPENINGS[0].title,
  relevantSkills: '',
  portfolioUrl: '',
  linkedinUrl: '',
  motivation: '',
  additionalInfo: '',
  consentAccepted: false,
};

export function CareersPage() {
  usePageMeta(
    'Careers – CoreStack Digital',
    'Join CoreStack Digital as an early-stage volunteer or intern contributor across growth, frontend development, design, and partnerships.'
  );

  const [jobs, setJobs] = useState<JobOpening[]>(CONFIRMED_JOB_OPENINGS);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicJobOpenings()
      .then((data) => {
        if (active && data.length > 0) {
          setJobs(data);
          setForm((prev) => ({
            ...prev,
            position: data.some((j) => j.title === prev.position)
              ? prev.position
              : data[0].title,
          }));
        }
      })
      .catch(() => {
        // Retain confirmed openings if Firestore read fails
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSelectRole = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, position: roleTitle }));
    const el = document.getElementById('application-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (form.fullName.trim().length < FIELD_LIMITS.FULL_NAME_MIN) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!FIELD_LIMITS.EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.whatsappNumber.trim().length < FIELD_LIMITS.WHATSAPP_MIN) {
      nextErrors.whatsappNumber = 'Please enter a valid WhatsApp number.';
    }
    if (form.location.trim().length < FIELD_LIMITS.LOCATION_MIN) {
      nextErrors.location = 'Please enter your city and country.';
    }
    if (!form.position.trim()) {
      nextErrors.position = 'Please select a position.';
    }
    if (form.relevantSkills.trim().length < FIELD_LIMITS.SKILLS_MIN) {
      nextErrors.relevantSkills = 'Please list your relevant skills or tools.';
    }
    if (form.portfolioUrl.trim().length < FIELD_LIMITS.URL_MIN) {
      nextErrors.portfolioUrl = 'Please provide a portfolio, GitHub, or work sample URL.';
    }
    if (form.motivation.trim().length < FIELD_LIMITS.MOTIVATION_MIN) {
      nextErrors.motivation =
        'Please share at least a brief paragraph on why you want to join CoreStack Digital.';
    }
    if (!form.consentAccepted) {
      nextErrors.consentAccepted =
        'You must confirm consent to submit your application details.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    try {
      const refId = await submitCareerApplication({
        fullName: form.fullName,
        email: form.email,
        whatsappNumber: form.whatsappNumber,
        location: form.location,
        position: form.position,
        relevantSkills: form.relevantSkills,
        portfolioUrl: form.portfolioUrl,
        linkedinUrl: form.linkedinUrl,
        motivation: form.motivation,
        additionalInfo: form.additionalInfo,
        consentAccepted: form.consentAccepted,
      });
      setSubmittedRef(refId);
      setForm({ ...INITIAL_FORM, position: jobs[0]?.title ?? INITIAL_FORM.position });
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'We could not submit your application right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#050B24] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
            Careers & Early-Stage Contributors
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            Build the Future With CoreStack Digital.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            We&apos;re looking for passionate, creative and committed individuals who want to
            contribute to meaningful technology projects and grow alongside an ambitious
            technology company.
          </p>
          <div className="mt-8">
            <a
              href="#application-form"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#168BFF] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Apply Now</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Transparent Disclosure */}
      <section className="bg-[#F5F8FF] py-14 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white border border-slate-200 rounded-xl p-8">
            <div className="flex items-start gap-3.5">
              <Info className="w-5 h-5 text-[#0866F5] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-display text-lg font-bold text-[#050B24]">
                  Important Disclosure: Volunteer &amp; Internship Opportunities
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
                  Transparency is foundational to how we work. Before applying, please review and
                  confirm that you understand the nature of our current openings:
                </p>
                <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 text-sm text-slate-700 list-disc pl-5">
                  <li>Current positions are unpaid volunteer or internship opportunities.</li>
                  <li>
                    Applicants should understand the early-stage nature of CoreStack Digital.
                  </li>
                  <li>
                    Future paid roles may become available as the company grows, though they are
                    not guaranteed.
                  </li>
                  <li>
                    Contributors are given clearly defined responsibilities and reasonable
                    expectations.
                  </li>
                  <li>Every application is reviewed directly by CoreStack Digital leadership.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-white py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Current Opportunities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#050B24] tracking-tight">
              Open contributor roles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="bg-[#F5F8FF] border border-slate-200 rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-[#0866F5] font-semibold">{job.department}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.commitmentType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl font-bold text-[#050B24] tracking-tight">
                    {job.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{job.summary}</p>
                  {job.responsibilities.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                      {job.responsibilities.map((resp) => (
                        <li key={resp}>{resp}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => handleSelectRole(job.title)}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-[#050B24] hover:bg-[#0866F5] rounded-lg transition-colors whitespace-nowrap"
                  >
                    Apply for {job.title}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="bg-[#F5F8FF] py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Application Portal
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#050B24] tracking-tight">
              Submit your application
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              All submissions are stored securely in CoreStack Digital&apos;s recruitment database
              for leadership review.
            </p>
          </div>

          {submittedRef && (
            <div
              role="status"
              className="mb-8 bg-white border border-emerald-200 rounded-xl p-6 flex items-start gap-3.5"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-bold text-[#050B24]">
                  Application submitted successfully
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  Thank you for applying to CoreStack Digital. Your application has been received
                  and will be reviewed by our leadership team.
                </p>
                <p className="mt-2 text-xs text-slate-500 font-mono">
                  Reference ID: {submittedRef}
                </p>
              </div>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="mb-8 bg-white border border-red-200 rounded-xl p-5 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-800">Submission failed</p>
                <p className="text-xs text-red-700 mt-1">{submitError}</p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="app-fullName"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  Full name <span className="text-red-600">*</span>
                </label>
                <input
                  id="app-fullName"
                  type="text"
                  required
                  maxLength={FIELD_LIMITS.FULL_NAME_MAX}
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="app-email"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  Email address <span className="text-red-600">*</span>
                </label>
                <input
                  id="app-email"
                  type="email"
                  required
                  maxLength={FIELD_LIMITS.EMAIL_MAX}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="app-whatsapp"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  WhatsApp number <span className="text-red-600">*</span>
                </label>
                <input
                  id="app-whatsapp"
                  type="tel"
                  required
                  maxLength={FIELD_LIMITS.WHATSAPP_MAX}
                  value={form.whatsappNumber}
                  onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                  placeholder="+234 800 000 0000"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
                {errors.whatsappNumber && (
                  <p className="mt-1 text-xs text-red-600">{errors.whatsappNumber}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="app-location"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  Location <span className="text-red-600">*</span>
                </label>
                <input
                  id="app-location"
                  type="text"
                  required
                  maxLength={FIELD_LIMITS.LOCATION_MAX}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="City, Country"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="app-position"
                className="block text-sm font-medium text-[#050B24] mb-1.5"
              >
                Position applying for <span className="text-red-600">*</span>
              </label>
              <select
                id="app-position"
                value={form.position}
                onChange={(e) => setForm({ ...form, position: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title} ({job.commitmentType})
                  </option>
                ))}
              </select>
              {errors.position && (
                <p className="mt-1 text-xs text-red-600">{errors.position}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="app-skills"
                className="block text-sm font-medium text-[#050B24] mb-1.5"
              >
                Relevant skills <span className="text-red-600">*</span>
              </label>
              <textarea
                id="app-skills"
                rows={3}
                required
                maxLength={FIELD_LIMITS.SKILLS_MAX}
                value={form.relevantSkills}
                onChange={(e) => setForm({ ...form, relevantSkills: e.target.value })}
                placeholder="Summarize your core skills, tools, frameworks, or relevant experience..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
              />
              {errors.relevantSkills && (
                <p className="mt-1 text-xs text-red-600">{errors.relevantSkills}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="app-portfolio"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  Portfolio or GitHub URL <span className="text-red-600">*</span>
                </label>
                <input
                  id="app-portfolio"
                  type="url"
                  required
                  maxLength={FIELD_LIMITS.URL_MAX}
                  value={form.portfolioUrl}
                  onChange={(e) => setForm({ ...form, portfolioUrl: e.target.value })}
                  placeholder="https://github.com/username"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
                {errors.portfolioUrl && (
                  <p className="mt-1 text-xs text-red-600">{errors.portfolioUrl}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="app-linkedin"
                  className="block text-sm font-medium text-[#050B24] mb-1.5"
                >
                  LinkedIn URL (optional)
                </label>
                <input
                  id="app-linkedin"
                  type="url"
                  maxLength={FIELD_LIMITS.URL_MAX}
                  value={form.linkedinUrl}
                  onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="app-motivation"
                className="block text-sm font-medium text-[#050B24] mb-1.5"
              >
                Why do you want to join CoreStack Digital? <span className="text-red-600">*</span>
              </label>
              <textarea
                id="app-motivation"
                rows={4}
                required
                maxLength={FIELD_LIMITS.MOTIVATION_MAX}
                value={form.motivation}
                onChange={(e) => setForm({ ...form, motivation: e.target.value })}
                placeholder="Tell us what draws you to CoreStack Digital and how you hope to contribute..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
              />
              {errors.motivation && (
                <p className="mt-1 text-xs text-red-600">{errors.motivation}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="app-additional"
                className="block text-sm font-medium text-[#050B24] mb-1.5"
              >
                Additional information (optional)
              </label>
              <textarea
                id="app-additional"
                rows={3}
                maxLength={FIELD_LIMITS.ADDITIONAL_INFO_MAX}
                value={form.additionalInfo}
                onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                placeholder="Weekly availability, timezone, or anything else you would like us to know..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0866F5] focus:ring-1 focus:ring-[#0866F5]"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.consentAccepted}
                  onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-[#0866F5] focus:ring-[#0866F5]"
                />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  I understand that current openings are unpaid volunteer/internship roles at an
                  early-stage company, and I consent to CoreStack Digital storing and reviewing
                  my submitted application details. <span className="text-red-600">*</span>
                </span>
              </label>
              {errors.consentAccepted && (
                <p className="mt-1.5 text-xs text-red-600">{errors.consentAccepted}</p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] disabled:opacity-60 rounded-lg transition-colors"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? 'Submitting Application...' : 'Submit Application'}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
