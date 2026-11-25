import React, { useState } from 'react';
// import { MANUFACTURING_FACILITIES } from '../data/content';
import { Factory, ShieldCheck, CheckCircle2, ArrowRight, MapPin, Gauge, ChevronRight } from 'lucide-react';

interface ManufacturingSectionProps {
  onOpenEnquiry: (topic?: string) => void;
}

export const ManufacturingSection: React.FC<ManufacturingSectionProps> = ({ onOpenEnquiry }) => {
  const [hoveredUnitId, setHoveredUnitId] = useState<string>('mfg-unit-1');

  return (
    <section id="manufacturing" className="py-16 sm:py-20 bg-[#061B33] text-white relative overflow-hidden border-b border-slate-800">
      {/* Subtle architectural grid pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header fitting cleanly into single-screen viewport */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-2.5 h-2.5 bg-[#159640] rounded-xs" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#159640]">
                Our Manufacturing Strength
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight mb-2.5">
              Four Specialized Production Facilities
            </h2>

            {/* Signature Gradient Accent Bar */}
            <div 
              className="h-1.5 w-24 rounded-full mb-3"
              style={{ backgroundImage: 'linear-gradient(90deg, #083260 0%, #159640 100%)' }}
            />

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              Spanning four interconnected plants across Maharashtra with 75,000+ MT combined annual throughput &mdash; featuring automated CNC roll forming, robotic seam welding, closed-loop hot-dip galvanising, and certified professionals
            </p>
          </div>

          {/* High-level Facility Summary Badges */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* <div className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200 flex items-center gap-2">
              <Factory className="w-3.5 h-3.5 text-[#159640]" />
              <span>4 Certified Plants</span>
            </div> */}
            <div className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200 flex items-center gap-2">
              <Gauge className="w-3.5 h-3.5 text-[#159640]" />
              <span>75,000+ MT Combined Capacity</span>
            </div>
            <div className="px-3.5 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#159640]" />
              <span>Khopoli | Badoda | Navi Mumbai</span>
            </div>
          </div>
        </div>

        {/* Interactive 4-Column Expanding Accordion / Flex Gallery (Smooth 60fps, Zero-jerk, Zero-glitch) */}
        {/* S */}
      </div>
    </section>
  );
};
