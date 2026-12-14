import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUp, ArrowUpRight, Loader2, CheckCircle2, Camera, UsersRound, Play, BriefcaseBusiness, AtSign } from 'lucide-react';
import { COMPANY_INFO } from '../data/knooviqData';
import { KnooviqLogo } from './KnooviqLogo';
import { subscribeNewsletter } from '../lib/supabase';
import { sanitizeInput, validateEmail } from '../lib/validation';

const SOCIAL_PROFILES = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/knooviq_industries_pvt.ltd?exln=YWMza3g1eGlhMTJi&utm_source=qr',
    icon: Camera,
    accent: 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-400/15 dark:text-fuchsia-200',
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61596080467082',
    icon: UsersRound,
    accent: 'bg-blue-100 text-blue-800 dark:bg-blue-400/15 dark:text-blue-200',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@KnooviqConnect',
    icon: Play,
    accent: 'bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/knooviq-industries/',
    icon: BriefcaseBusiness,
    accent: 'bg-sky-100 text-sky-800 dark:bg-sky-400/15 dark:text-sky-200',
  },
  {
    label: 'X',
    href: 'https://x.com/Knooviqindust',
    icon: AtSign,
    accent: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100',
  },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterStatus === 'submitting') return;

    const cleanEmail = sanitizeInput(newsletterEmail).toLowerCase();
    const emailErr = validateEmail(cleanEmail);
    if (emailErr) {
      setNewsletterStatus('error');
      setNewsletterMessage(emailErr);
      return;
    }

    setNewsletterStatus('submitting');
    setNewsletterMessage('');

    const res = await subscribeNewsletter(cleanEmail, 'WEBSITE_FOOTER');
    if (res.success) {
      setNewsletterStatus('success');
      setNewsletterMessage(res.error || 'Subscribed. Thank you for joining KNOOVIQ Insights.');
      setNewsletterEmail('');
    } else {
      setNewsletterStatus('error');
      setNewsletterMessage(res.error || 'Subscription failed. Please try again.');
    }
  };

  return (
    <footer className="site-footer relative bg-[#F4F8FC] dark:bg-[#070E1C] border-t border-slate-200 dark:border-white/10 pt-16 pb-12 pb-[max(3rem,calc(2rem+env(safe-area-inset-bottom,0px)))] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Row: Brand Logo on Left, Tagline in Center, Social Media Strip on Right */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/10">
          <Link to="/" onClick={scrollToTop} className="flex-shrink-0">
            <KnooviqLogo size="lg" />
          </Link>

          <p className="text-sm sm:text-base text-[#0F172A] dark:text-slate-100 font-semibold leading-[1.7] max-w-xl">
            Enterprise Core Modernization, Cloud Operations &amp; Digital Intelligence
          </p>

          <nav aria-label="Official social media profiles" className="w-full max-w-[28rem] lg:w-[25.5rem] lg:shrink-0">
            <p className="mb-2.5 text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-200">
              Follow KNOOVIQ
            </p>
            <ul className="grid grid-cols-2 gap-2 min-[440px]:grid-cols-3">
              {SOCIAL_PROFILES.map(({ label, href, icon: Icon, accent }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-12 items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/90 px-2 py-1.5 text-xs font-semibold text-slate-900 shadow-sm motion-safe:transition-colors hover:border-sky-400 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-sky-400"
                  >
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${accent}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {label}
                    <ArrowUpRight className="ml-auto h-3 w-3 shrink-0 text-slate-500 group-hover:text-sky-700 dark:text-slate-300 dark:group-hover:text-sky-200" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Navigation Columns: Exact Match to Header Dropdowns (6 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pt-8 pb-10">

          {/* Column 1: About */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              About
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/about/the-knooviq-story" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  The KnoovIQ Story
                </Link>
              </li>
              <li>
                <Link to="/about/visionary-leadership" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Visionary Leadership
                </Link>
              </li>
              <li>
                <Link to="/about/digital-sap-excellence" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Digital &amp; SAP Excellence
                </Link>
              </li>
              <li>
                <Link to="/about/our-global-network" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Our Global Network
                </Link>
              </li>
              <li>
                <Link to="/about/grow-with-us" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Grow With Us
                </Link>
              </li>
              <li>
                <Link to="/about/knooviq-connect" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  KnoovIQ Connect
                </Link>
              </li>
              <li>
                <Link to="/about/global-presence" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Global Presence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Products */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/exim" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Global Trade &amp; EXIM
                </Link>
              </li>
              <li>
                <Link to="/e-invoice" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  E-Invoicing Solutions
                </Link>
              </li>
              <li>
                <Link to="/eway-bill" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  E-Way Bill Management
                </Link>
              </li>
              <li>
                <Link to="/products/gst" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  GST &amp; Tax Compliance
                </Link>
              </li>
              <li>
                <Link to="/products/knooviq-ai-consultant" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Knooviq AI Consultant
                </Link>
              </li>
              <li>
                <Link to="/products/bank-statement-intelligence" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Bank Intelligence
                </Link>
              </li>
              <li>
                <Link to="/products/automation-suite" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Automation Suite
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Transformation */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              Transformation
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/transformation/sap-s4hana" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  SAP S/4HANA
                </Link>
              </li>
              <li>
                <Link to="/transformation/erp-transformation" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  ERP Transformation
                </Link>
              </li>
              <li>
                <Link to="/transformation/digital-transformation" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Digital Transformation
                </Link>
              </li>
              <li>
                <Link to="/transformation/rise-with-sap" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  RISE with SAP
                </Link>
              </li>
              <li>
                <Link to="/transformation/business-applications" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Business Applications
                </Link>
              </li>
              <li>
                <Link to="/transformation/system-conversion" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Clean Core Architecture
                </Link>
              </li>
              <li>
                <Link to="/transformation/greenfield" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Migration &amp; Modernization
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Cloud & Operations */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              Cloud &amp; Ops
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/cloud-operations/strategy" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Cloud Strategy
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/infrastructure" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Cloud Infrastructure
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/aws" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Hyperscalers (AWS/Azure/GCP)
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/application-operations" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Application Operations
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/monitoring-observability" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Monitoring &amp; APM
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/managed-operations" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  24×7 Managed Operations
                </Link>
              </li>
              <li>
                <Link to="/cloud-operations/security" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Security &amp; Resilience
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Digital Intelligence */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              Digital Intel
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/technology/sap-business-ai" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  SAP Business AI
                </Link>
              </li>
              <li>
                <Link to="/digital-intelligence/generative-ai" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Generative AI
                </Link>
              </li>
              <li>
                <Link to="/digital-intelligence/ai-agents" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Autonomous AI Agents
                </Link>
              </li>
              <li>
                <Link to="/technology/sap-analytics-cloud" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  SAP Analytics Cloud
                </Link>
              </li>
              <li>
                <Link to="/technology/sap-datasphere" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  SAP Datasphere
                </Link>
              </li>
              <li>
                <Link to="/digital-intelligence/process-automation" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Intelligent Automation
                </Link>
              </li>
              <li>
                <Link to="/digital-intelligence/decision-support" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Decision Intelligence
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 6: Industries */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm sm:text-[15px] font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
              Industries
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-[14.5px] leading-[1.7]">
              <li>
                <Link to="/industries/retail-ecommerce" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Retail &amp; Commerce
                </Link>
              </li>
              <li>
                <Link to="/industries/discrete-manufacturing" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/industries/automotive-mobility" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Automotive &amp; Mobility
                </Link>
              </li>
              <li>
                <Link to="/industries/hospitals-healthcare" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Health &amp; Life Sciences
                </Link>
              </li>
              <li>
                <Link to="/industries/power-utilities" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Energy &amp; Utilities
                </Link>
              </li>
              <li>
                <Link to="/industries/transportation-logistics" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Logistics &amp; Transport
                </Link>
              </li>
              <li>
                <Link to="/industries/banking" className="text-[#0F172A] dark:text-slate-100 font-medium hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors block text-sm sm:text-[14.5px] leading-[1.7]">
                  Banking &amp; Finance
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Contact Information & Corporate Credentials Strip (3 Cards matching Image 1) */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10">

          {/* 3 Contact Cards: CALL US | EMAIL US | HEAD OFFICE */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">

            {/* Card 1: CALL US */}
            <div className="footer-contact-card rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#071322] border border-slate-200 dark:border-cyan-500/20 shadow-xs flex items-center gap-4 transition-all hover:border-sky-300 dark:hover:border-cyan-500/40">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/30 text-[#0077CC] dark:text-cyan-400 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 block mb-0.5">
                  CALL US
                </span>
                <div className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white leading-[1.7]">
                  <a href="tel:+919892646003" className="hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors">
                    +91 9892646003
                  </a>
                  <span className="text-slate-400 mx-1">/</span>
                  <a href="tel:+919892014002" className="hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors">
                    +91 9892014002
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: EMAIL US */}
            <div className="footer-contact-card rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#071322] border border-slate-200 dark:border-cyan-500/20 shadow-xs flex items-center gap-4 transition-all hover:border-sky-300 dark:hover:border-cyan-500/40">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/30 text-[#0077CC] dark:text-cyan-400 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 block mb-0.5">
                  EMAIL US
                </span>
                <div className="text-sm sm:text-base font-semibold text-[#0F172A] dark:text-white leading-[1.7]">
                  <a href={`mailto:${COMPANY_INFO.contact.email}`} className="hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors break-all sm:break-normal">
                    {COMPANY_INFO.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: HEAD OFFICE */}
            <div className="footer-contact-card rounded-2xl p-4 sm:p-5 bg-slate-50 dark:bg-[#071322] border border-slate-200 dark:border-cyan-500/20 shadow-xs flex items-center gap-4 transition-all hover:border-sky-300 dark:hover:border-cyan-500/40">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/30 text-[#0077CC] dark:text-cyan-400 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 block mb-0.5">
                  HEAD OFFICE
                </span>
                <p className="text-sm sm:text-[14.5px] font-semibold text-[#0F172A] dark:text-white leading-relaxed">
                  1210, One World by Sanjar, Near NL College, SV Road, Malad West, Mumbai 400064
                </p>
              </div>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-6 rounded-2xl p-5 sm:p-6 bg-slate-50 dark:bg-[#071322] border border-slate-200 dark:border-cyan-500/20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="max-w-md">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 block mb-1">
                  KNOOVIQ INSIGHTS
                </span>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Monthly enterprise SAP, cloud and AI intelligence — no spam.
                </p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="flex w-full lg:w-auto gap-2" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">Email address</label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  disabled={newsletterStatus === 'submitting'}
                  className="w-full lg:w-72 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#0B1528] px-4 py-2.5 text-sm text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0077CC] dark:focus:border-cyan-400 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0077CC] dark:bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-white dark:text-[#040813] transition-colors hover:bg-[#0063A8] dark:hover:bg-cyan-400 disabled:opacity-60"
                >
                  {newsletterStatus === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
                  Subscribe
                </button>
              </form>
            </div>
            {newsletterMessage && (
              <p
                role="status"
                className={`mt-3 text-sm font-medium flex items-center gap-1.5 ${newsletterStatus === 'success' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
              >
                {newsletterStatus === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                {newsletterMessage}
              </p>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-6 mt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm leading-[1.7] text-[#0F172A] dark:text-slate-200">
          <p className="text-[#0F172A] dark:text-slate-200 text-center sm:text-left">
            &copy; {new Date().getFullYear()} <strong className="font-bold text-[#0F172A] dark:text-slate-100">Knooviq Industries Pvt Ltd</strong>. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#0F172A] dark:text-slate-200 hover:text-[#0077CC] dark:hover:text-cyan-400 transition-colors font-semibold cursor-pointer text-sm"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>

      </div>

    </footer>
  );
};
