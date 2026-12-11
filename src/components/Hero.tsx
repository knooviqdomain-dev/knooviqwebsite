import React from 'react';
import { ArrowDown, ArrowUpRight, Brain, Globe2, Layers, Zap } from 'lucide-react';
import { IndustriesGlobe3D } from './3d/IndustriesGlobe3D';

interface HeroProps {
  onOpenContact: (service?: string) => void;
}

const highlights = [
  { icon: Zap, title: 'Near-Zero Cutover', description: 'Risk-resilient deployment', accent: 'text-sky-300 bg-sky-400/10' },
  { icon: Layers, title: 'Clean Core Architecture', description: 'SAP S/4HANA & BTP governance', accent: 'text-teal-300 bg-teal-400/10' },
  { icon: Brain, title: 'Autonomous AI Workflows', description: 'Intelligent enterprise automation', accent: 'text-violet-300 bg-violet-400/10' },
  { icon: Globe2, title: 'Global Delivery Mesh', description: 'High-availability cloud scaling', accent: 'text-amber-300 bg-amber-400/10' },
];

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => (
  <section id="hero" className="home-hero relative isolate overflow-hidden bg-[#080e24] pt-24 text-white sm:pt-32">
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="min-w-0 pt-3 lg:pb-6">
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[1.04] tracking-[-0.045em] text-white">
            Transform your enterprise <span className="home-hero-accent block">with intelligent technology</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#cad6ec] sm:text-base lg:mt-6 lg:text-lg">
            Modernize SAP, scale across clouds, and automate work with AI built for enterprise operations.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-8">
            <button
              type="button"
              onClick={() => onOpenContact('Enterprise Consultation')}
              className="btn-primary-gradient inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-semibold text-white sm:gap-2 sm:px-6 sm:text-sm"
            >
              Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </button>
            <a
              href="#what-knooviq-does"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/25 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:gap-2 sm:px-5 sm:text-sm"
            >
              Explore services <ArrowDown aria-hidden="true" className="h-4 w-4 text-teal-200" />
            </a>
          </div>
        </div>

        <div className="relative isolate h-[330px] min-w-0 min-[450px]:h-[400px] lg:h-[480px] xl:h-[520px]">
          <div aria-hidden="true" className="home-hero-grid" />
          <IndustriesGlobe3D />
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-[#a5b5f4]/20 lg:mt-10 lg:grid-cols-4">
        {highlights.map(({ icon: Icon, title, description, accent }) => (
          <li key={title} className="flex items-start gap-2.5 bg-[#111b35] p-3 sm:items-center sm:gap-3 sm:p-4">
            <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg sm:mt-0 sm:h-10 sm:w-10 ${accent}`}>
              <Icon aria-hidden="true" className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-xs font-semibold leading-snug text-white sm:text-sm">{title}</h2>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-300 sm:text-xs">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <div aria-hidden="true" className="mt-9 h-px bg-gradient-to-r from-transparent via-indigo-300/60 to-transparent sm:mt-12" />
  </section>
);

export default Hero;
