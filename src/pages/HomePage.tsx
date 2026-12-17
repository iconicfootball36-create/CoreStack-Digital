import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { OFFICIAL_LOGO_URL } from '../components/BrandLogo';
import { GetItDoneVisual } from '../components/GetItDoneVisual';
import { TeamCard } from '../components/TeamCard';
import {
  COMPANY_INFO,
  CONFIRMED_PRODUCTS,
  CONFIRMED_TEAM_MEMBERS,
} from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchPublicProducts, fetchPublicTeamMembers } from '../lib/dataService';
import type { ProductListing, TeamMember } from '../types';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Product Engineering',
    description:
      'Architecting dependable web platforms with clean codebases, responsive interfaces, and scalable data foundations.',
  },
  {
    index: '02',
    title: 'Applied AI Solutions',
    description:
      'Integrating practical intelligence into everyday workflows—such as document-grounded study tools—where it delivers clear utility.',
  },
  {
    index: '03',
    title: 'Human-Centered Design',
    description:
      'Removing unnecessary complexity so students, everyday service seekers, and operators can complete tasks with confidence.',
  },
  {
    index: '04',
    title: 'Long-Term Product Ownership',
    description:
      'Building, owning, and steadily improving our own portfolio of digital products rather than shipping one-off client deliverables.',
  },
] as const;

const INNOVATION_STEPS = [
  {
    step: '01',
    title: 'Identify Real Friction',
    detail:
      'Every product starts by studying tangible bottlenecks people face in learning, coordination, or access to everyday services.',
  },
  {
    step: '02',
    title: 'Build Focused Software',
    detail:
      'We design around core utility first—avoiding bloated feature lists in favor of clear, dependable product experiences.',
  },
  {
    step: '03',
    title: 'Scale With Discipline',
    detail:
      'We release thoughtfully, listen to real users, and refine architecture and operations so each product can grow sustainably.',
  },
] as const;

export function HomePage() {
  usePageMeta(
    'CoreStack Digital – Building Digital Solutions That Scale',
    'CoreStack Digital builds, owns, and scales digital products designed to solve real problems, improve experiences, and create lasting impact.'
  );

  const [products, setProducts] = useState<ProductListing[]>(CONFIRMED_PRODUCTS);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(CONFIRMED_TEAM_MEMBERS);
  const [learnoraImageError, setLearnoraImageError] = useState(false);

  useEffect(() => {
    let active = true;
    fetchPublicProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(() => {
        // Keep confirmed fallback data on transient fetch error
      });
    fetchPublicTeamMembers()
      .then((data) => {
        if (active) setTeamMembers(data);
      })
      .catch(() => {
        // Keep confirmed fallback data on transient fetch error
      });
    return () => {
      active = false;
    };
  }, []);

  const learnora = products.find((p) => p.slug === 'learnora') ?? CONFIRMED_PRODUCTS[0];
  const getitdone = products.find((p) => p.slug === 'getitdone') ?? CONFIRMED_PRODUCTS[1];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#050B24] text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #168BFF 1px, transparent 1px), linear-gradient(to bottom, #168BFF 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
        <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="mb-8 inline-flex items-center gap-4 bg-white rounded-xl p-2.5 pr-5 shadow-sm border border-white/20">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="CoreStack Digital official logo"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-lg shrink-0"
                />
                <div className="text-[#050B24]">
                  <p className="font-display text-lg sm:text-xl font-extrabold tracking-tight">
                    CoreStack Digital
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#0866F5] mt-0.5">
                    {COMPANY_INFO.tagline}
                  </p>
                </div>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
              >
                Building Technology That Solves Real Problems.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                We build digital products and technology solutions designed to simplify
                experiences, empower people and create lasting value.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#168BFF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050B24]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-white/50 hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050B24]"
                >
                  <span>Join Our Team</span>
                </Link>
              </div>
            </div>

            {/* Asymmetric Hero Focal Panel */}
            <div className="lg:col-span-5">
              <div className="bg-white/[0.04] border border-white/15 rounded-xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <p className="text-xs font-medium text-[#168BFF]">Product Ecosystem</p>
                    <p className="font-display text-base font-bold text-white mt-0.5">
                      {COMPANY_INFO.tagline}
                    </p>
                  </div>
                  <Link
                    to="/products"
                    className="text-xs font-medium text-slate-300 hover:text-white inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>View all</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="rounded-lg overflow-hidden border border-white/10 bg-[#0A1336]">
                    {!learnoraImageError && learnora.imageUrl ? (
                      <img
                        src={learnora.imageUrl}
                        alt="Learnora AI academic companion workspace"
                        referrerPolicy="no-referrer"
                        onError={() => setLearnoraImageError(true)}
                        className="w-full h-44 object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-44 flex items-center justify-center bg-[#0A1336] text-slate-300 text-sm">
                        Learnora Workspace Preview
                      </div>
                    )}
                    <div className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-display font-bold text-white text-sm">
                          {learnora.name}
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          {learnora.category} · {learnora.status}
                        </p>
                      </div>
                      {learnora.websiteUrl && (
                        <a
                          href={learnora.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#168BFF] hover:text-white whitespace-nowrap"
                        >
                          <span>Launch</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-display font-bold text-white text-sm">
                        {getitdone.name}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {getitdone.category} · Planned / In Development
                      </p>
                    </div>
                    <Link
                      to="/products#getitdone"
                      className="text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
                    >
                      Concept details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-[#F5F8FF] border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
                Who We Are
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
                A product-led technology company built for long-term impact.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-slate-700 leading-relaxed">
              <p>{COMPANY_INFO.positioning}</p>
              <p>
                Our vision is clear: {COMPANY_INFO.vision.charAt(0).toLowerCase()}
                {COMPANY_INFO.vision.slice(1)} Rather than operating as a temporary agency, we
                focus on identifying practical problems, engineering dependable software, and
                growing each product with deliberate operational discipline.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866F5] hover:text-[#050B24] transition-colors"
                >
                  <span>Read our story, mission and values</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-white py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              What We Do
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
              From problem discovery to scalable digital products.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {CAPABILITIES.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-slate-200 flex flex-col gap-3"
              >
                <span className="font-display text-sm font-bold text-[#0866F5] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#050B24] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-[#F5F8FF] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
                Featured Products
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
                Software designed around real user needs.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866F5] hover:text-[#050B24] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore all products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            {/* Product 1: Learnora */}
            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-[#0866F5] font-semibold">{learnora.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{learnora.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#050B24] tracking-tight">
                    {learnora.name}
                  </h3>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {learnora.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {learnora.features.map((feature) => (
                      <li
                        key={feature}
                        className="inline-flex items-center gap-2 text-sm text-[#050B24]"
                      >
                        <Check className="w-4 h-4 text-[#0866F5] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4">
                  {learnora.websiteUrl && (
                    <a
                      href={learnora.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>Explore Learnora</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <Link
                    to="/products"
                    className="text-sm font-medium text-slate-600 hover:text-[#050B24] transition-colors"
                  >
                    View product overview
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#F5F8FF] border-t lg:border-t-0 lg:border-l border-slate-200 p-6 sm:p-8 flex items-center justify-center">
                {!learnoraImageError && learnora.imageUrl ? (
                  <img
                    src={learnora.imageUrl}
                    alt="Learnora academic workspace interface"
                    referrerPolicy="no-referrer"
                    onError={() => setLearnoraImageError(true)}
                    className="w-full rounded-lg border border-slate-200 shadow-sm object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full aspect-video rounded-lg bg-[#050B24] text-white flex items-center justify-center text-sm font-medium">
                    Learnora AI Study Workspace
                  </div>
                )}
              </div>
            </article>

            {/* Product 2: GetItDone */}
            <article className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between order-2 lg:order-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="text-[#0866F5] font-semibold">{getitdone.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Planned / In Development</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#050B24] tracking-tight">
                    {getitdone.name}
                  </h3>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {getitdone.description}
                  </p>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    Currently in active concept design and product planning. Launch timelines will
                    be announced once development milestones are validated.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100">
                  <Link
                    to="/products#getitdone"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866F5] hover:text-[#050B24] transition-colors"
                  >
                    <span>Read concept overview</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#F5F8FF] border-b lg:border-b-0 lg:border-l border-slate-200 p-6 sm:p-8 flex items-center order-1 lg:order-2">
                <GetItDoneVisual />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Our Approach to Innovation */}
      <section className="bg-white py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Our Approach to Innovation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
              Disciplined execution over hype.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {INNOVATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#F5F8FF] border border-slate-200/80 rounded-xl p-7 flex flex-col gap-3"
              >
                <span className="font-display text-sm font-bold text-[#0866F5] tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-bold text-[#050B24] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="bg-[#F5F8FF] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
                Leadership
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
                The team behind CoreStack Digital.
              </h2>
            </div>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0866F5] hover:text-[#050B24] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Meet our team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Careers & Contact CTAs */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#050B24] text-white rounded-xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
                  Careers
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Build the Future With CoreStack Digital.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                  We welcome dedicated early-stage contributors across growth, frontend engineering,
                  design, and partnerships through transparent volunteer and internship roles.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#168BFF] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>View Open Opportunities</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="bg-[#F5F8FF] border border-slate-200 rounded-xl p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
                  Contact & Partnerships
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#050B24]">
                  Connect With Our Team.
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Whether you are exploring a strategic partnership, institutional collaboration, or
                  a general business enquiry, reach out directly through our contact portal.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#050B24] bg-white border border-slate-300 hover:border-[#0866F5] hover:text-[#0866F5] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Send an Enquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
