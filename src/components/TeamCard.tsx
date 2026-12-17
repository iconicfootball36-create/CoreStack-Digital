import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { TeamMember } from '../types';

export function TeamCard({ member }: { member: TeamMember }) {
  const [imageError, setImageError] = useState(false);

  const initials = member.fullName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const socialLinks = [
    { label: 'LinkedIn', url: member.linkedinUrl },
    { label: 'GitHub', url: member.githubUrl },
    { label: 'X', url: member.xUrl },
  ].filter((link): link is { label: string; url: string } => Boolean(link.url?.trim()));

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      <div className="aspect-[4/4.5] w-full bg-[#F5F8FF] overflow-hidden relative">
        {!imageError && member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={`${member.fullName}, ${member.position} at CoreStack Digital`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#050B24] text-white">
            <span className="font-display text-3xl font-bold tracking-tight">{initials}</span>
            <span className="text-xs text-slate-300 mt-1">{member.position}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-[#050B24] tracking-tight">
            {member.fullName}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span className="font-medium text-[#0866F5]">{member.position}</span>
            {member.identityTag && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600">{member.identityTag}</span>
              </>
            )}
          </div>
        </div>

        {socialLinks.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0866F5] transition-colors"
              >
                <span>{link.label}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
