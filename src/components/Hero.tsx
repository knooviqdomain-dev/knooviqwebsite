import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Layers, Brain, Globe2, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenContact?: (service?: string) => void;
  onExploreServices?: () => void;
}

const dynamicPhrases = [
  { text: 'Intelligent Technology', gradient: 'from-[#BAE6FD] via-[#38BDF8] to-[#00D2FF]' },
  { text: 'Clean Core SAP Systems', gradient: 'from-[#E0F2FE] via-[#00F0FF] to-[#38BDF8]' },
  { text: 'Autonomous AI Ecosystems', gradient: 'from-[#BAE6FD] via-[#00D2FF] to-[#60A5FA]' },
  { text: 'Next-Gen Cloud Architecture', gradient: 'from-[#E0F2FE] via-[#38BDF8] to-[#00F0FF]' },
];

const highlights = [
  {
    icon: Zap,
    title: 'Near-Zero Cutover',
    desc: 'Risk-Resilient Deployment',
    color: 'text-[#38BDF8]',
    border: 'hover:border-[#38BDF8]/50',
  },
  {
    icon: Layers,
    title: 'Clean Core Architecture',
    desc: 'SAP S/4HANA & BTP Governance',
    color: 'text-[#00D2FF]',
    border: 'hover:border-[#00D2FF]/50',
  },
  {
    icon: Brain,
    title: 'Autonomous AI Workflows',
    desc: 'Intelligent Enterprise Automation',
    color: 'text-[#60A5FA]',
    border: 'hover:border-[#60A5FA]/50',
  },
  {
    icon: Globe2,
    title: 'Global Delivery Mesh',
    desc: 'High-Availability Cloud Scaling',
    color: 'text-[#BAE6FD]',
    border: 'hover:border-[#BAE6FD]/50',
  },
];

export const Hero: React.FC<HeroProps> = () => {
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Rotating dynamic heading timer (changes smoothly every 3.2s)
  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % dynamicPhrases.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Video autoplay for both desktop background and mobile/tablet showcase
  useEffect(() => {
    const videos = [desktopVideoRef.current, mobileVideoRef.current].filter(Boolean) as HTMLVideoElement[];
    const cleanupFns: Array<() => void> = [];

    videos.forEach((video) => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;

      const attemptPlay = () => {
        const promise = video.play();
        if (promise !== undefined) {
          promise.catch((err) => {
            console.warn('Autoplay waiting for buffer or user gesture:', err);
            const handleCanPlay = () => {
              video.play().catch(() => { });
              video.removeEventListener('canplay', handleCanPlay);
            };
            video.addEventListener('canplay', handleCanPlay);
          });
        }
      };

      const handleWaiting = () => {
        const resumePlay = () => {
          video.play().catch(() => { });
          video.removeEventListener('canplaythrough', resumePlay);
        };
        video.addEventListener('canplaythrough', resumePlay, { once: true });
      };

      video.addEventListener('waiting', handleWaiting);
      cleanupFns.push(() => video.removeEventListener('waiting', handleWaiting));

      if (video.readyState >= 3) {
        attemptPlay();
      } else {
        const handleReady = () => {
          attemptPlay();
          video.removeEventListener('canplay', handleReady);
        };
        video.addEventListener('canplay', handleReady, { once: true });
        // Fallback if canplay already fired
        attemptPlay();
      }
    });

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, [isDesktop]);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#020617] flex items-center justify-center select-none pt-[72px] sm:pt-[80px] lg:pt-[84px] min-h-[540px] sm:min-h-[640px] lg:h-[100dvh] lg:min-h-[680px] lg:max-h-[1080px]"
    >
      {/* 100% Screen Cover Background Video for Laptops & Desktops - Only mounted on desktop to eliminate duplicate mobile payload */}
      {isDesktop && (
        <video
          ref={desktopVideoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none"
          style={{
            willChange: 'transform',
            imageRendering: '-webkit-optimize-contrast',
            filter: 'contrast(1.03) brightness(1.07)',
          }}
        >
          <source src="/videos/hero-video.webm" type="video/webm" />
          <source src="/videos/hero-video-web.mp4" type="video/mp4" />
          <source src="/videos/hero-video.mp4" type="video/mp4" />
          <source src="/videos/hero-4k-uhd.mp4" type="video/mp4" />
          <source src="/videos/gemini_generated_video_eb43d9cd.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Clean Subtle Contrast Shade: Preserves 100% Video Clarity Without Any Fog or Grid Distortion */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/40 via-[#020617]/15 to-[#020617]/20 z-10 pointer-events-none" />

      {/* Hero Foreground Content: Dynamic Heading, Subtitle & Interactive Telemetry Highlights */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 sm:py-10 lg:py-16 flex flex-col justify-center items-start text-left">

        {/* Live Status Pill with Pulsing Indicator */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/70 border border-[#48C8F5]/35 text-[#48C8F5] text-xs font-semibold tracking-wide backdrop-blur-md mb-4 sm:mb-6 shadow-[0_0_20px_rgba(72,200,245,0.25)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#48C8F5] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#48C8F5]" />
          </span>
          <span className="font-mono uppercase tracking-wider text-[10px] sm:text-[11px] text-[#48C8F5]">
            Active Enterprise Platform
          </span>
          <span className="text-[#B8C7D9]">•</span>
          <Sparkles className="w-3 h-3 text-[#48C8F5]" />
          <span className="font-mono text-[10px] sm:text-[11px] text-[#B8C7D9] hidden sm:inline">
            Real-Time Intelligence
          </span>
        </div>

        {/* Dynamic Changing Headline: Transforms Smoothly Between Core Domains */}
        <h1 className="text-[26px] min-[375px]:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-display tracking-tight text-[#FFFFFF] leading-[1.22] sm:leading-[1.18] pb-1 sm:pb-2 max-w-5xl drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] overflow-visible">
          Transforming Enterprises Through{' '}
          <span className="inline-block relative min-h-[1.25em] overflow-visible pb-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={phraseIndex}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(6px)' }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className={`inline-block pb-2.5 sm:pb-3.5 -mb-2.5 sm:-mb-3.5 pr-2 overflow-visible bg-gradient-to-r ${dynamicPhrases[phraseIndex].gradient} bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.98)] drop-shadow-[0_0_35px_rgba(0,210,255,0.75)]`}
              >
                {dynamicPhrases[phraseIndex].text}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        {/* Supporting Subheading */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg lg:text-xl text-[#E2EAF4] max-w-3xl font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
          Empowering global businesses through SAP solutions, enterprise transformation, intelligent automation and next-generation digital technologies to accelerate innovation and sustainable growth.
        </p>

        {/* Mobile & Tablet Dedicated Showcase Video: Only mounted on mobile/tablet screens */}
        {!isDesktop && (
          <div className="w-full max-w-4xl mx-auto my-6 sm:my-8 rounded-2xl sm:rounded-3xl overflow-hidden border border-cyan-500/35 shadow-[0_0_35px_rgba(0,163,224,0.22)] bg-slate-950 relative aspect-video">
            <video
              ref={mobileVideoRef}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              className="w-full h-full object-contain bg-slate-950"
              style={{
                willChange: 'transform',
                imageRendering: '-webkit-optimize-contrast',
                filter: 'contrast(1.03) brightness(1.07)',
              }}
            >
              <source src="/videos/hero-mobile.mp4" type="video/mp4" />
              <source src="/videos/hero-video-web.mp4" type="video/mp4" />
              <source src="/videos/hero-video.mp4" type="video/mp4" />
              <source src="/videos/gemini_generated_video_eb43d9cd.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        )}

        {/* Floating Enterprise Telemetry Highlights Strip (Fills Space with High-Credibility Architecture Metrics) */}
        <div className="mt-2 sm:mt-4 lg:mt-8 xl:mt-12 w-full grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5 pointer-events-auto">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`group flex items-center gap-3 p-2.5 sm:p-3.5 rounded-2xl bg-[#061530]/65 hover:bg-[#0A224A]/80 backdrop-blur-md border border-sky-300/20 ${item.border} transition-all duration-300 shadow-xl hover:shadow-sky-500/20 hover:-translate-y-0.5 cursor-default`}
              >
                <div className={`p-2 rounded-xl bg-white/5 border border-white/10 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight truncate font-display">
                    {item.title}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-[#B8C7D9] truncate font-mono">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Subtle bottom edge gradient so video flows cleanly into page */}
      <div className="absolute inset-x-0 bottom-0 h-10 sm:h-16 pointer-events-none bg-gradient-to-t from-[#020617] to-transparent z-10" />
    </section>
  );
};

export default Hero;
