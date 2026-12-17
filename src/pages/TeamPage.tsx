import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TeamCard } from '../components/TeamCard';
import { CONFIRMED_TEAM_MEMBERS } from '../data/confirmedData';
import { usePageMeta } from '../hooks/usePageMeta';
import { fetchPublicTeamMembers } from '../lib/dataService';
import type { TeamMember } from '../types';

export function TeamPage() {
  usePageMeta(
    'Our Team – CoreStack Digital',
    'Meet the confirmed leadership team guiding product development and operations at CoreStack Digital.'
  );

  const [members, setMembers] = useState<TeamMember[]>(CONFIRMED_TEAM_MEMBERS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchPublicTeamMembers()
      .then((data) => {
        if (active) setMembers(data);
      })
      .catch(() => {
        // Keep confirmed fallback roster
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#050B24] text-white py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-wider text-[#168BFF] uppercase">
            Our Team
          </p>
          <h1
            className="mt-3 font-display font-extrabold tracking-tight text-white max-w-3xl leading-[1.1]"
            style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
          >
            Leadership committed to building and operating real products.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            CoreStack Digital is led by hands-on builders and operations leadership focused on
            turning practical ideas into dependable technology.
          </p>
        </div>
      </section>

      {/* Dynamic Confirmed Team Grid */}
      <section className="bg-[#F5F8FF] py-20 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050B24] tracking-tight">
                Leadership Team
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Confirmed team members currently guiding product engineering and company operations.
              </p>
            </div>
            <p className="text-xs font-medium text-slate-500 tabular-nums">
              {members.length} confirmed {members.length === 1 ? 'member' : 'members'}
            </p>
          </div>

          {loading && members.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
              Loading team directory...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {members.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Growing With Contributors */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#050B24] tracking-tight">
              Interested in contributing to CoreStack Digital?
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              We are inviting dedicated volunteers and interns in growth, frontend engineering,
              UI/UX design, and business partnerships to build alongside us.
            </p>
          </div>
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Open Roles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
