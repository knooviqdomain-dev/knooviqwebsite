import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { IndustriesGlobe3D } from '../3d/IndustriesGlobe3D';

export const FeaturedSolutionsSection: React.FC<{ onOpenContact?: (service?: string) => void }> = ({ onOpenContact }) => (
  <section id="home-cta" className="site-section-tint bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="home-consultation mx-auto grid max-w-7xl gap-6 rounded-3xl px-4 py-8 text-white sm:px-10 sm:py-12 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-14">
      <div className="relative max-w-2xl px-2 sm:px-0">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to transform your enterprise?
        </h2>
        <p className="mt-3 text-sm text-[#d3ddf2] sm:text-base">
          Turn complex business challenges into intelligent, scalable digital solutions with Knooviq.
        </p>
        <button
          type="button"
          onClick={() => onOpenContact?.('Enterprise Consultation')}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#15224d] shadow-lg transition-colors hover:bg-sky-100"
        >
          Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </button>
      </div>
      <div className="relative isolate h-[300px] min-w-0 sm:h-[380px] lg:h-[420px]">
        <div aria-hidden="true" className="industry-globe-grid" />
        <IndustriesGlobe3D />
      </div>
    </div>
  </section>
);

export const HomeCtaSection = FeaturedSolutionsSection;
export default FeaturedSolutionsSection;
