import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Database,
  Network,
  Cpu,
  Layers,
  Workflow,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Server,
  Zap,
  BarChart3,
  Compass,
  Boxes,
  Lock,
  GitMerge,
  Share2,
  RefreshCw,
  HardDrive,
  FileCode,
  Sliders,
  ChevronRight,
  Maximize2,
  Sparkles,
  X
} from 'lucide-react';

interface TechnologyPageProps {
  onOpenContact: (defaultService?: string) => void;
}

interface SourceNode {
  id: string;
  name: string;
  category: string;
  latency: string;
  protocol: string;
  description: string;
}

const DATA_SOURCES: SourceNode[] = [
  {
    id: 's4hana',
    name: 'SAP S/4HANA Cloud',
    category: 'Core Transactional ERP',
    latency: 'Sub-Second Live Virtualization',
    protocol: 'Native ABAP CDS View Tunnel',
    description: 'Direct semantic federation into universal ledger (ACDOCA), sales documents, and material management with active ERP security context.'
  },
  {
    id: 'snowflake',
    name: 'Snowflake Data Cloud',
    category: 'Cloud Data Warehouse',
    latency: 'Bidirectional Live Query',
    protocol: 'Open Data Partnership Connector',
    description: 'Federates third-party digital marketing and point-of-sale data stored in Snowflake with SAP ERP master data without physical replication.'
  },
  {
    id: 'databricks',
    name: 'Databricks Lakehouse',
    category: 'AI/ML & Data Engineering',
    latency: 'Delta Lake Direct Federation',
    protocol: 'Delta Sharing Protocol',
    description: 'Combines complex machine learning feature stores and telemetry from Databricks with SAP business entities for unified predictive modeling.'
  },
  {
    id: 'bigquery',
    name: 'Google Cloud BigQuery',
    category: 'Hyperscale Cloud Analytics',
    latency: 'Zero-Copy Query Pushdown',
    protocol: 'Google Cloud Cortex Framework',
    description: 'Enables high-performance cross-cloud federated joins between Google BigQuery web-scale data and SAP supply chain logistics.'
  },
  {
    id: 'bw',
    name: 'SAP BW/4HANA & Legacy BW',
    category: 'Enterprise Data Warehouse',
    latency: 'Automated Metadata Ingestion',
    protocol: 'SAP BW Bridge (HANA Native)',
    description: 'Reuses decades of existing BW InfoProviders, Bex queries, and custom extractors directly inside Datasphere with automated migration.'
  }
];

export const SapDataspherePage: React.FC<TechnologyPageProps> = ({ onOpenContact }) => {
  const [isFullscreenImageOpen, setIsFullscreenImageOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreenImageOpen(false);
    };
    if (isFullscreenImageOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isFullscreenImageOpen]);

  const [activeSourceId, setActiveSourceId] = useState<string>('s4hana');
  const [modelLayerTab, setModelLayerTab] = useState<'spaces' | 'data-builder' | 'business-builder'>('business-builder');

  const currentSource = DATA_SOURCES.find((s) => s.id === activeSourceId) || DATA_SOURCES[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-[#0070C0] selection:text-white">

      {/* =========================================================================
          SECTION 1: HERO SECTION (Cinematic Full-Screen Panoramic Background, Left Content - Dark Theme)
          ========================================================================= */}
      <section className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex items-center pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 overflow-hidden bg-black text-white">
        
        {/* Desktop-Only Full-Bleed 16:9 Panoramic Image (Zero changes to desktop) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <img
            src="/images/module-photos/operations-roundtable.webp"
            alt="Three company staff sitting in a plain office reviewing plans on paper at the start of a workday"
            className="w-full h-full object-cover object-right sm:object-[78%_center] lg:object-[center_25%] brightness-105 contrast-[1.02]"
          />
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00A3E0]/80 to-transparent" />
        </div>

        {/* Ambient Glow for Mobile */}
        <div className="lg:hidden absolute top-20 left-1/4 w-[550px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="lg:hidden absolute top-36 right-1/4 w-[500px] h-[350px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="lg:hidden absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00A3E0]/80 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl lg:max-w-xl space-y-6 relative">
            {/* Desktop Seamless Soft Contrast Aura */}
            <div className="hidden lg:block absolute -inset-6 sm:-inset-10 bg-gradient-to-r from-black/85 via-black/50 to-transparent rounded-3xl blur-2xl -z-10 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono font-bold uppercase tracking-wider text-[#00A3E0] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <Database className="w-3.5 h-3.5 text-[#00A3E0]" />
                <span>KNOOVIQ TECHNOLOGY PRACTICE &bull; SAP DATASPHERE</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15]">
                Unify Enterprise Data Without <br />
                <span className="text-[#00A3E0]">Moving A Single Physical Byte</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed pt-1">
                SAP Datasphere is the next generation of SAP Data Warehouse Cloud. A unified data fabric that harmonizes mission-critical SAP business semantics with non-SAP hyperscaler data lakes in real time.
              </p>
            </motion.div>

            {/* Badges */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="pt-1 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-cyan-200 shadow-lg">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Zero-Copy Virtualization</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-950/70 backdrop-blur-md border border-white/15 text-xs font-mono font-bold text-emerald-200 shadow-lg">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Native Business Semantics</span>
              </div>
            </motion.div>

            {/* Mobile-Only Showcase Card (Hidden on Desktop, Visible on Phone/Tablet) */}
            <div className="lg:hidden relative flex items-center justify-center pt-4 w-full">
              <div className="relative z-10 w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[480px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,112,192,0.2)] border border-slate-200/20 dark:border-cyan-500/30 bg-[#0B1528] dark:bg-[#071324] enterprise-showcase-card">
                <img
                  src="/images/module-photos/operations-roundtable.webp"
                  alt="Three company staff sitting in a plain office reviewing plans on paper at the start of a workday"
                  className="w-full h-auto object-contain block rounded-2xl sm:rounded-3xl enterprise-showcase-img"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: LIVE FABRIC FEDERATION CONTROLLER & INGESTION TOPOLOGY (Light Theme)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200 relative text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 tracking-wider uppercase mb-1">
              <Network className="w-3.5 h-3.5 text-[#00A3E0]" />
              <span>LIVE FEDERATION TOPOLOGY</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Interactive Multi-Source Federation Controller
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Experience real-time zero-copy querying across hyperscaler data lakes, legacy on-prem systems, and modern SaaS ecosystems.
            </p>
          </div>

          {/* Interactive Topology Visualizer */}
          <div className="max-w-5xl mx-auto rounded-2xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-xl shadow-slate-200/50">
            
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase text-[#0070C0] font-bold block">
                  FABRIC FEDERATION CONTROLLER
                </span>
                <span className="text-sm font-bold text-slate-900">Select Connected Ingestion Source:</span>
              </div>
              <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded bg-sky-50 text-[#0070C0] border border-sky-200">
                ZERO-COPY ARCHITECTURE
              </span>
            </div>

            {/* Source Node Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-6">
              {DATA_SOURCES.map((source) => {
                const isActive = activeSourceId === source.id;
                return (
                  <button
                    key={source.id}
                    onClick={() => setActiveSourceId(source.id)}
                    className={`p-3 rounded-xl text-left transition-all border ${
                      isActive
                        ? 'bg-sky-50/80 border-2 border-[#0070C0] text-slate-900 shadow-md ring-2 ring-[#0070C0]/20'
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    <span className={`text-[10px] font-mono block font-bold truncate ${isActive ? 'text-[#0070C0]' : 'text-slate-500'}`}>
                      {source.category}
                    </span>
                    <span className={`text-xs sm:text-sm font-bold block mt-0.5 truncate ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                      {source.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Node Architecture Deep-Dive */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSourceId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center p-6 rounded-xl bg-slate-50 border border-slate-200"
              >
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold text-[#0070C0] uppercase">
                      ACTIVE FEDERATION PROTOCOL: {currentSource.protocol}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {currentSource.name}: {currentSource.category}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {currentSource.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono">
                    <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                      Latency: {currentSource.latency}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#0070C0] font-semibold">
                      Security: SAP Authorization Inherited
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-4 p-5 rounded-xl bg-white border border-slate-200 shadow-sm text-xs space-y-2.5 text-slate-700">
                  <span className="text-[10px] font-mono uppercase text-[#0070C0] font-bold block tracking-wider">
                    BUSINESS FABRIC BENEFIT
                  </span>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium text-slate-800">Zero data duplication storage cost</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium text-slate-800">Preserves currency & unit conversion</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium text-slate-800">Lineage & cataloging out of the box</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ZERO-COPY VIRTUALIZATION VS TRADITIONAL ETL BENCHMARK (Light Theme)
          ========================================================================= */}
      <section className="py-20 bg-white border-b border-slate-200 text-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-bold uppercase text-[#0070C0] mb-3 shadow-sm">
              <HardDrive className="w-3.5 h-3.5" />
              <span>TECHNICAL BENCHMARK</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Zero-Copy Virtualization vs. Legacy ETL Ingestion
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              See why moving enterprise data into brittle, third-party data lakes introduces semantic debt, governance fragmentation, and massive cloud ingress/egress fees.
            </p>
          </div>

          {/* Benchmark Comparison Table (Desktop: 100% Untouched) */}
          <div className="hidden md:block overflow-x-auto rounded-2xl border-2 border-slate-200 shadow-xl shadow-slate-200/50">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs font-mono uppercase text-slate-700">
                <tr>
                  <th className="p-4 sm:p-5">Architectural Dimension</th>
                  <th className="p-4 sm:p-5 text-rose-700 bg-rose-50/50 border-l border-rose-100">Traditional Legacy ETL Pipelines</th>
                  <th className="p-4 sm:p-5 text-[#0070C0] bg-sky-50 border-l border-sky-200 font-bold">SAP Datasphere Business Fabric</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-normal text-slate-700">
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 font-mono bg-white">Data Freshness &amp; Latency</td>
                  <td className="p-4 sm:p-5 text-rose-800/90 bg-rose-50/30 border-l border-rose-100">Batch-dependent (6 to 24-hour lag behind ERP transactions)</td>
                  <td className="p-4 sm:p-5 text-emerald-700 font-semibold bg-sky-50/30 border-l border-sky-200">Instantaneous Sub-Second Pushdown Querying</td>
                </tr>
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 font-mono bg-white">Business Context &amp; Semantics</td>
                  <td className="p-4 sm:p-5 text-rose-800/90 bg-rose-50/30 border-l border-rose-100">Context stripped; requires thousands of hours to remodel hierarchies</td>
                  <td className="p-4 sm:p-5 text-emerald-700 font-semibold bg-sky-50/30 border-l border-sky-200">100% Preserved (Hierarchies, Multi-Currency, Language Keys)</td>
                </tr>
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 font-mono bg-white">Storage Footprint &amp; Duplication</td>
                  <td className="p-4 sm:p-5 text-rose-800/90 bg-rose-50/30 border-l border-rose-100">3x to 5x physical copies across raw, staging, and presentation lakes</td>
                  <td className="p-4 sm:p-5 text-emerald-700 font-semibold bg-sky-50/30 border-l border-sky-200">Zero Unnecessary Copies (Logical Semantic Layer)</td>
                </tr>
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 font-mono bg-white">Security &amp; Authorization</td>
                  <td className="p-4 sm:p-5 text-rose-800/90 bg-rose-50/30 border-l border-rose-100">Fragmented; manual recreation of complex SAP authorization profiles</td>
                  <td className="p-4 sm:p-5 text-emerald-700 font-semibold bg-sky-50/30 border-l border-sky-200">Inherited natively from SAP S/4HANA &amp; Cloud Identity</td>
                </tr>
                <tr className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900 font-mono bg-white">Clean Core Governance</td>
                  <td className="p-4 sm:p-5 text-rose-800/90 bg-rose-50/30 border-l border-rose-100">High violation risk due to direct database schema scraping</td>
                  <td className="p-4 sm:p-5 text-emerald-700 font-semibold bg-sky-50/30 border-l border-sky-200">Certified Clean Core Compliant via Released CDS Views</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Mobile-Only Responsive Comparison Cards (100% Content Visible with Zero Cut-Off) */}
          <div className="md:hidden space-y-4">
            {[
              {
                dimension: 'Data Freshness & Latency',
                legacy: 'Batch-dependent (6 to 24-hour lag behind ERP transactions)',
                datasphere: 'Instantaneous Sub-Second Pushdown Querying'
              },
              {
                dimension: 'Business Context & Semantics',
                legacy: 'Context stripped; requires thousands of hours to remodel hierarchies',
                datasphere: '100% Preserved (Hierarchies, Multi-Currency, Language Keys)'
              },
              {
                dimension: 'Storage Footprint & Duplication',
                legacy: '3x to 5x physical copies across raw, staging, and presentation lakes',
                datasphere: 'Zero Unnecessary Copies (Logical Semantic Layer)'
              },
              {
                dimension: 'Security & Authorization',
                legacy: 'Fragmented; manual recreation of complex SAP authorization profiles',
                datasphere: 'Inherited natively from SAP S/4HANA & Cloud Identity'
              },
              {
                dimension: 'Clean Core Governance',
                legacy: 'High violation risk due to direct database schema scraping',
                datasphere: 'Certified Clean Core Compliant via Released CDS Views'
              }
            ].map((row, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0070C0] shrink-0" />
                  <h4 className="font-bold text-sm text-slate-900 font-mono uppercase break-words">{row.dimension}</h4>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-700 mb-1 flex items-center justify-between">
                      <span>Traditional Legacy ETL Pipelines</span>
                      <span className="text-rose-500 font-normal">Legacy</span>
                    </div>
                    <div className="text-rose-900/90 font-medium leading-relaxed break-words">{row.legacy}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0070C0] mb-1 flex items-center justify-between">
                      <span>SAP Datasphere Business Fabric</span>
                      <span className="text-emerald-600 font-bold">Optimized</span>
                    </div>
                    <div className="text-emerald-800 font-semibold leading-relaxed break-words">{row.datasphere}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: THREE-TIER MODELING STUDIO (Spaces & Semantic Layer) (Light Theme)
          ========================================================================= */}
      <section className="py-20 bg-slate-50 border-b border-slate-200 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold uppercase text-blue-700 mb-3 shadow-sm">
              <Layers className="w-3.5 h-3.5" />
              <span>COLLABORATIVE MODELING ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Spaces, Data Builder &amp; Business Builder
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed max-w-2xl mx-auto">
              Empower business analysts to model KPIs and consumption stories independently while IT retains central control over security, quotas, and underlying tables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="p-7 rounded-2xl bg-white border-2 border-slate-200/80 hover:border-[#0070C0] hover:shadow-xl transition-all space-y-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#0070C0] border border-sky-200 flex items-center justify-center font-bold">
                <Boxes className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-[#0070C0] font-bold uppercase block tracking-wider">TIER 1 &bull; ISOLATION</span>
              <h3 className="text-xl font-bold text-slate-900">Datasphere Spaces</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Secure, isolated virtual collaborative environments allocated to specific business units (e.g., Global Treasury, Supply Chain, Human Capital) with dedicated compute, storage, and user access quotas.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border-2 border-slate-200/80 hover:border-blue-600 hover:shadow-xl transition-all space-y-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-bold">
                <FileCode className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-blue-600 font-bold uppercase block tracking-wider">TIER 2 &bull; TECHNICAL INTEGRATION</span>
              <h3 className="text-xl font-bold text-slate-900">Data Builder (IT Layer)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Empowers data engineers to combine physical and virtual tables, define SQL transformations, build graphical ETL data flows, and establish high-speed caching with HANA in-memory acceleration.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border-2 border-slate-200/80 hover:border-purple-600 hover:shadow-xl transition-all space-y-4 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center font-bold">
                <Workflow className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-purple-600 font-bold uppercase block tracking-wider">TIER 3 &bull; BUSINESS SEMANTICS</span>
              <h3 className="text-xl font-bold text-slate-900">Business Builder (Semantic Layer)</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Abstracts technical database column names into recognizable business entities, calculated measures (e.g. EBITDA, Net Sales Margin), and multi-level reporting hierarchies ready for SAC or PowerBI.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: CALL TO ACTION (Dark Theme)
          ========================================================================= */}
      <section className="py-20 bg-gradient-to-br from-[#061224] via-[#0A1A38] to-[#02050E] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono font-bold uppercase text-cyan-300">
            <Database className="w-3.5 h-3.5" />
            <span>BUSINESS DATA FABRIC PILOT</span>
          </span>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Deploy SAP Datasphere & <br />
            <span className="text-[#00A3E0]">Unify Your Enterprise Data Mesh</span>
          </h2>

          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Eliminate costly data silos. Connect SAP S/4HANA, Snowflake, and Databricks under a single governed semantic layer with Knooviq certified data architects.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenContact('SAP Datasphere Architecture Advisory')}
              className="px-8 py-4 rounded-xl font-bold text-sm bg-[#00A3E0] text-white hover:bg-[#008cc0] shadow-xl shadow-[#00A3E0]/30 transition-all flex items-center gap-2 group"
            >
              <span>Schedule Architecture Blueprint Call</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <Link
              to="/technology/intelligent-automation"
              className="px-6 py-4 rounded-xl font-semibold text-sm text-slate-300 hover:text-white border border-white/20 hover:border-white/40 transition-all"
            >
              <span>Explore Intelligent Automation &rarr;</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
