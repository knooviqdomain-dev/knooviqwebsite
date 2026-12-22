import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BookOpen, 
  Award, 
  Sparkles, 
  Globe2, 
  TrendingUp, 
  PhoneCall, 
  MapPin
} from 'lucide-react';

export const ABOUT_TABS = [
  { path: '/about/the-knooviq-story', altPath: '/about/story', label: 'The KNOOVIQ Story', icon: BookOpen },
  { path: '/about/visionary-leadership', altPath: '/about/leadership', label: 'Visionary Leadership', icon: Award },
  { path: '/about/digital-sap-excellence', altPath: '/about/excellence', label: 'Digital & SAP Excellence', icon: Sparkles },
  { path: '/about/our-global-network', altPath: '/about/network', label: 'Our Global Network', icon: Globe2 },
  { path: '/about/grow-with-us', altPath: '/about/grow', label: 'Grow With Us', icon: TrendingUp },
  { path: '/about/knooviq-connect', altPath: '/about/connect', label: 'KNOOVIQ Connect', icon: PhoneCall },
  { path: '/about/global-presence', altPath: '/about/presence', label: 'Global Presence', icon: MapPin },
];

export const AboutSubnav: React.FC<{ activeTabTitle?: string }> = ({ activeTabTitle }) => {
  const location = useLocation();

  const handleTabClick = () => {
    if ((window as any).__lenis) {
      (window as any).__lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <nav aria-label="About KNOOVIQ" className="border-y border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xl lg:sticky lg:top-[68px] lg:z-40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
        {ABOUT_TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = location.pathname === tab.path || location.pathname === tab.altPath;

          return (
            <Link
              key={tab.path}
              to={tab.path}
              onClick={handleTabClick}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-1.5 font-display text-xs font-bold leading-tight transition-colors last:col-span-2 last:justify-self-center ${isActive
                ? 'border-[#0A2540] bg-[#0A2540] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-[#0A2540]'
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
