import React from 'react';
import { Briefcase, Layers, Search, ShieldCheck } from 'lucide-react';

export function GetItDoneVisual() {
  return (
    <div className="w-full h-full min-h-[280px] bg-[#050B24] rounded-xl p-6 sm:p-8 flex flex-col justify-between text-white border border-slate-800/80 relative overflow-hidden">
      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #168BFF 1px, transparent 1px), linear-gradient(to bottom, #168BFF 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-4 pb-5 border-b border-white/10">
        <div>
          <p className="text-xs font-medium text-[#168BFF]">Concept Architecture</p>
          <p className="font-display text-lg font-bold tracking-tight text-white mt-0.5">
            GetItDone Marketplace Flow
          </p>
        </div>
        <span className="text-xs font-medium text-slate-300">In Development</span>
      </div>

      <div className="relative z-10 my-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-4">
          <Search className="w-4 h-4 text-[#168BFF] mb-2.5" />
          <p className="text-sm font-semibold text-white">1. Service Need</p>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Structured request posted by individuals or households.
          </p>
        </div>
        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-4">
          <Layers className="w-4 h-4 text-[#168BFF] mb-2.5" />
          <p className="text-sm font-semibold text-white">2. Local Matching</p>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Connects requests with relevant service providers nearby.
          </p>
        </div>
        <div className="bg-white/[0.04] border border-white/10 rounded-lg p-4">
          <ShieldCheck className="w-4 h-4 text-[#168BFF] mb-2.5" />
          <p className="text-sm font-semibold text-white">3. Clear Delivery</p>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Coordinated communication and service completion tracking.
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-white/10">
        <span className="inline-flex items-center gap-2">
          <Briefcase className="w-3.5 h-3.5 text-[#168BFF]" />
          Local Services Marketplace
        </span>
        <span>Pre-launch Blueprint</span>
      </div>
    </div>
  );
}
