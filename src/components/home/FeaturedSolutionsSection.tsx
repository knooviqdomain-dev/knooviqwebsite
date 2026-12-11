import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const FeaturedSolutionsSection: React.FC<{ onOpenContact?: (service?: string) => void }> = ({ onOpenContact }) => (
  <section id="home-cta" className="site-section-tint bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
    <div className="home-consultation mx-auto flex max-w-7xl flex-col items-start gap-7 rounded-3xl px-6 py-8 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14">
      <div className="relative max-w-2xl">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to transform your enterprise?
        </h2>
        <p className="mt-3 text-sm text-[#d3ddf2] sm:text-base">
          Turn complex business challenges into intelligent, scalable digital solutions with Knooviq.
        </p>
      </div>
      <button
        type="button"
        onClick={() => onOpenContact?.('Enterprise Consultation')}
        className="relative inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#15224d] shadow-lg transition-colors hover:bg-sky-100"
      >
        Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  </section>
);

export const HomeCtaSection = FeaturedSolutionsSection;
export default FeaturedSolutionsSection;
