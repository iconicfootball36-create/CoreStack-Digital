import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, CORE_VALUES } from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'About Us – CoreStack Digital',
    'Learn about CoreStack Digital, our product-led philosophy, mission, vision, and core engineering values.'
  );

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#050B24] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
            About CoreStack Digital
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            A product-led technology company building software that lasts.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            {COMPANY_INFO.positioning}
          </p>
        </div>
      </section>

      {/* Our Story & Philosophy */}
      <section className="bg-white py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050B24] tracking-tight">
              Built around long-term product ownership.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-base text-slate-700 leading-relaxed">
            <p>
              CoreStack Digital was established with a clear purpose: to build, own, and scale
              digital products that address practical challenges people encounter every day.
            </p>
            <p>
              We operate as a product-led technology company. Instead of measuring success by
              short-term client deliverables, we invest our engineering, design, and operational
              effort into platforms we steward over the long term—starting with Learnora in
              education technology and expanding thoughtfully into new markets such as local
              services coordination through GetItDone.
            </p>
            <p>
              Every product under CoreStack Digital is guided by clarity of purpose, honest
              execution, and continuous learning from real-world usage.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F5F8FF] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Our Mission
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#050B24] tracking-tight">
              Practical solutions for real challenges.
            </h2>
            <p className="mt-4 text-base text-slate-700 leading-relaxed">
              {COMPANY_INFO.mission}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Our Vision
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold text-[#050B24] tracking-tight">
              A multi-product technology portfolio.
            </h2>
            <p className="mt-4 text-base text-slate-700 leading-relaxed">
              {COMPANY_INFO.aboutVision}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">
              Core Values
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#050B24]">
              Principles that guide how we build and operate.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_VALUES.map((value) => (
              <div
                key={value.number}
                className="pt-6 border-t border-slate-200 flex flex-col gap-2.5"
              >
                <span className="font-display text-sm font-bold text-[#0866F5] tabular-nums">
                  {value.number}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#050B24] tracking-tight">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Step CTA */}
      <section className="bg-[#F5F8FF] py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#050B24] tracking-tight">
              Explore what we are building today.
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600">
              See our active software products and upcoming concepts across industries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Our Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#050B24] bg-white border border-slate-300 hover:border-[#0866F5] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Meet Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
