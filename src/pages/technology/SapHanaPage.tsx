import { ModuleImage } from '../../components/ModuleImage';
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Database,
  Cpu,
  Zap,
  Layers,
  Server,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Compass,
  Activity,
  Search,
  Share2,
  MapPin,
  BarChart3,
  HardDrive,
  Network,
  Box,
  TrendingUp,
  Gauge,
  Sparkles
} from 'lucide-react';

interface TechnologyPageProps {
  onOpenContact: (defaultService?: string) => void;
}

export const SapHanaPage: React.FC<TechnologyPageProps> = ({ onOpenContact }) => {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">

      {/* =========================================================================
          SECTION 1: HERO SECTION (Full-Screen Widescreen In-Memory Analytics)
          ========================================================================= */}
      <section className="relative w-full min-h-[540px] lg:min-h-[600px] flex items-center pt-28 sm:pt-32 lg:pt-36 pb-16 overflow-hidden bg-black text-white">

        {/* Desktop-Only Full-Bleed 16:9 Background Image (Zero changes to desktop) */}
        <div className="hidden lg:block absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src="/images/module-photos/handheld-testing.webp"
            alt="Colleagues checking a tablet against a paper checklist"
            className="w-full h-full object-cover object-center select-none"
          />
        </div>

        {/* Top Hairline Accent */}
        <div className="absolute top-0 left-0 right-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#00A3E0]/80 to-transparent" />

        {/* Ambient Glow for Mobile */}
        <div className="lg:hidden absolute top-20 left-1/4 w-[550px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="lg:hidden absolute top-36 right-1/4 w-[500px] h-[350px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-2xl space-y-5 relative">
            {/* Desktop Seamless Soft Contrast Aura */}
            <div className="hidden lg:block absolute -inset-6 sm:-inset-10 bg-gradient-to-r from-black/85 via-black/50 to-transparent rounded-3xl blur-2xl -z-10 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="space-y-3"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono font-bold uppercase tracking-wider text-[#00A3E0] shadow-md">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <Cpu className="w-3.5 h-3.5 text-[#00A3E0]" />
                <span>IN-MEMORY SILICON COMPUTE &bull; SAP HANA CLOUD</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.15] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                Sub-Millisecond Speed with <br />
                <span className="text-[#00A3E0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">SAP HANA &amp; In-Memory Analytics</span>
              </h1>

              <p className="text-lg sm:text-xl font-bold text-white leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                Hybrid Transactional &amp; Analytical Processing (HTAP) at Scale.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 max-w-xl"
            >
              <p className="text-sm sm:text-base text-slate-200 font-normal leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                Eliminate disk I/O bottlenecks and redundant aggregate tables. SAP HANA processes mission-critical OLTP transactions and multi-billion-row analytical aggregations simultaneously in columnar DRAM with native Vector, Spatial, and Graph algorithms.
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white shadow-md">
                  <CheckCircle2 className="w-4 h-4 text-blue-300" />
                  <span>Columnar In-Memory Core</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white shadow-md">
                  <CheckCircle2 className="w-4 h-4 text-blue-300" />
                  <span>Multi-Model Spatial &amp; Graph</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs sm:text-sm font-semibold text-white shadow-md">
                  <CheckCircle2 className="w-4 h-4 text-blue-300" />
                  <span>Native GenAI Vector Engine</span>
                </span>
              </div>
            </motion.div>

            {/* Mobile-Only Showcase Card (Hidden on Desktop, Visible on Phone/Tablet) */}
            <div className="lg:hidden relative flex items-center justify-center pt-4 w-full">
              <div className="relative z-10 w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[480px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,112,192,0.2)] border border-slate-200/20 dark:border-cyan-500/30 bg-[#0B1528] dark:bg-[#071324] enterprise-showcase-card">
                <img
                  src="/images/module-photos/handheld-testing.webp"
                  alt="Colleagues checking a tablet against a paper checklist"
                  className="w-full h-auto object-contain block rounded-2xl sm:rounded-3xl enterprise-showcase-img"
                  loading="eager"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Hardware Telemetry Ribbon - Docked Cleanly Below Hero Banner */}
      <div className="bg-[#070E1A] border-y border-slate-800/80 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#00A3E0] uppercase">SCAN LATENCY</span>
              </div>
              <div className="text-lg font-bold text-white">Sub-Millisecond</div>
              <div className="text-xs text-slate-400 mt-0.5">Direct L3 Cache</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 mb-1">
                <HardDrive className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#00A3E0] uppercase">DISK WAIT</span>
              </div>
              <div className="text-lg font-bold text-white">0.0 ms Delay</div>
              <div className="text-xs text-slate-400 mt-0.5">Zero Spindle Lag</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#00A3E0] uppercase">VECTOR ENGINE</span>
              </div>
              <div className="text-lg font-bold text-white">Native SIMD</div>
              <div className="text-xs text-slate-400 mt-0.5">AVX-512 Powered</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 shadow-md">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-[#00A3E0] shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#00A3E0] uppercase">ACID DURABILITY</span>
              </div>
              <div className="text-lg font-bold text-white">100% Strict</div>
              <div className="text-xs text-slate-400 mt-0.5">Redo Log Backing</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 2: COLUMNAR VS ROW-STORE ARCHITECTURAL COMPARISON
          (Clean Blue & White Informative Grid - No Code)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 tracking-wider uppercase">
                <Compass className="w-3.5 h-3.5 text-[#00A3E0]" />
                <span>THE ARCHITECTURAL SHIFT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                Why Columnar In-Memory Defeats Traditional Disk Databases
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                In traditional relational databases, querying a single financial figure forces the engine to read entire physical disk blocks containing irrelevant customer strings and addresses. SAP HANA stores data contiguously by column vector, enabling dictionary compression and direct CPU register scans.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-md h-64">
                <ModuleImage
                  src="/images/module-heroes/data-analytics.webp"
                  alt="Analysts reviewing business data together"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">HIGH COMPRESSION RATIOS</div>
              <h3 className="text-base font-bold text-blue-950">Dictionary & Run-Length Encoding</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Repetitive values (e.g. Country Codes, Status Flags) are stored once in a dictionary and referenced by compact bit-integers, reducing data footprint by 3x to 5x.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">ZERO REDUNDANT AGGREGATES</div>
              <h3 className="text-base font-bold text-blue-950">Live Aggregations on The Fly</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Legacy systems required pre-calculated batch tables (e.g. monthly totals). SAP HANA computes real-time sums across 50 million records directly on base transactional data in milliseconds.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-blue-50/50 border border-blue-200 space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">HARDWARE ACCELERATION</div>
              <h3 className="text-base font-bold text-blue-950">SIMD Parallel CPU Registers</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Modern Intel and AMD processors execute Single Instruction Multiple Data (SIMD) vector instructions, evaluating dozens of numerical values simultaneously in a single processor clock cycle.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: NATIVE MULTI-MODEL ENGINES (Vector, Spatial, Graph, PAL)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-blue-50/40 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white border border-blue-200 text-xs font-mono font-bold uppercase tracking-wider text-blue-700">
              <Zap className="w-3.5 h-3.5 text-blue-600" />
              <span>POLYGLOT IN-DATABASE PROCESSING</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              One Unified Engine for Vectors, Spatial, Graph, and Machine Learning
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Eliminate costly ETL pipelines to external specialized databases. SAP HANA natively evaluates high-dimensional vector embeddings, geospatial polygons, and multi-tier supply chain relationship graphs within the exact same in-memory boundary.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* Card 1: Vector Engine */}
            <div className="rounded-2xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 w-full relative overflow-hidden">
                  <ModuleImage
                    src="/images/module-sections/data-controls.webp"
                    alt="Analysts checking a data report against a printed checklist"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-blue-900 text-[10px] font-mono text-white font-bold uppercase">
                    GENAI &bull; RAG
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900">
                    HANA Vector Engine
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Store high-dimensional vector embeddings directly alongside ERP master records. Executes Cosine Similarity and L2 Distance queries with sub-millisecond retrieval.
                  </p>
                  <div className="text-[11px] text-blue-700 font-semibold pt-1">
                    Grounded RAG with strict row-level security
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100">
                <span className="text-[10px] font-mono text-slate-500">Zero External Vector Store Needed</span>
              </div>
            </div>

            {/* Card 2: Spatial GIS */}
            <div className="rounded-2xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 w-full relative overflow-hidden">
                  <ModuleImage
                    src="/images/module-heroes/construction.webp"
                    alt="Civil engineers reviewing plans at a construction site"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-blue-900 text-[10px] font-mono text-white font-bold uppercase">
                    OGC STANDARD
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900">
                    Spatial GIS Engine
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Compute geographic freight corridors, delivery buffers, and geofencing boundaries directly in memory without middleware GIS mapping servers.
                  </p>
                  <div className="text-[11px] text-blue-700 font-semibold pt-1">
                    Points, Polygons & LineStrings (SRID 4326)
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100">
                <span className="text-[10px] font-mono text-slate-500">Sub-10ms Geofence Intersects</span>
              </div>
            </div>

            {/* Card 3: Property Graph */}
            <div className="rounded-2xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 w-full relative overflow-hidden">
                  <ModuleImage
                    src="/images/module-localized/order-billing-review.webp"
                    alt="A specialist checking an invoice and a standard tax document on an uncluttered desk with natural daylight"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-blue-900 text-[10px] font-mono text-white font-bold uppercase">
                    OPENCYPHER
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900">
                    Property Graph Engine
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Traverse deep 10-level nested Bill of Materials (BOM), supply chain component trees, and vendor fraud ring networks in nanoseconds using OpenCypher.
                  </p>
                  <div className="text-[11px] text-blue-700 font-semibold pt-1">
                    Dijkstra shortest-path topology
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100">
                <span className="text-[10px] font-mono text-slate-500">Zero Recursive SQL JOIN Overhead</span>
              </div>
            </div>

            {/* Card 4: PAL Machine Learning */}
            <div className="rounded-2xl bg-white border border-blue-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between">
              <div>
                <div className="h-44 w-full relative overflow-hidden bg-slate-950">
                  <ModuleImage
                    src="/images/module-card-photos/spreadsheet-review.webp"
                    alt="A data specialist comparing a printed chart to an ordinary spreadsheet on a laptop"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-blue-900 text-[10px] font-mono text-white font-bold uppercase">
                    IN-DATABASE ML
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-bold text-slate-900">
                    Predictive Analysis (PAL)
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Train and execute Random Forests, XGBoost, and Time-Series ARIMA directly inside memory without exporting sensitive enterprise data to external Python nodes.
                  </p>
                  <div className="text-[11px] text-blue-700 font-semibold pt-1">
                    120+ C++ native kernel algorithms
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-slate-100">
                <span className="text-[10px] font-mono text-slate-500">Zero Data Movement Modeling</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ENTERPRISE SIZING & HARDWARE ARCHITECTURE REFERENCE BENCHMARKS
          (Pure Informational Benchmark Table in Blue & White - No Interactive Sliders)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold uppercase tracking-wider text-blue-700">
                <Database className="w-3.5 h-3.5 text-blue-600" />
                <span>ENTERPRISE HARDWARE SIZING MATRIX</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                SAP HANA Certified Memory Sizing & S/4HANA Workload Benchmarks
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Hardware sizing for SAP HANA follows strict Quick Sizer methodologies. Columnar compression reduces raw relational database footprints by 3.5x on average, while Native Storage Extension (NSE) warm tiers save up to 40% on physical DRAM cost.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-md aspect-[16/9] w-full bg-slate-900">
                <ModuleImage
                  src="/images/module-photos/access-controls-workstation.webp"
                  alt="An analyst reviewing settings at a desktop workstation"
                  className="w-full h-full object-cover object-center select-none"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-blue-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50 text-blue-900 font-mono text-xs">
                  <th className="p-4 sm:p-5 font-bold uppercase">Enterprise Tier</th>
                  <th className="p-4 sm:p-5 font-bold uppercase">Source DB Footprint</th>
                  <th className="p-4 sm:p-5 font-bold uppercase text-blue-700">Recommended Physical DRAM</th>
                  <th className="p-4 sm:p-5 font-bold uppercase">NSE Warm Tier</th>
                  <th className="p-4 sm:p-5 font-bold uppercase">Certified Hyperscaler Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Mid-Market Tier</td>
                  <td className="p-4 sm:p-5">500 GB &ndash; 1.0 TB</td>
                  <td className="p-4 sm:p-5 font-bold text-blue-700 font-mono">512 GB RAM</td>
                  <td className="p-4 sm:p-5">200 GB Buffer Pool</td>
                  <td className="p-4 sm:p-5 text-xs font-mono">AWS r5b.16xlarge &bull; Azure E64s_v5</td>
                </tr>

                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Large Enterprise Tier</td>
                  <td className="p-4 sm:p-5">1.5 TB &ndash; 3.0 TB</td>
                  <td className="p-4 sm:p-5 font-bold text-blue-700 font-mono">1.0 TB &ndash; 2.0 TB RAM</td>
                  <td className="p-4 sm:p-5">800 GB Buffer Pool</td>
                  <td className="p-4 sm:p-5 text-xs font-mono">AWS u-3tb1.metal &bull; Azure M128ms</td>
                </tr>

                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Global Corporate Tier</td>
                  <td className="p-4 sm:p-5">4.0 TB &ndash; 8.0 TB</td>
                  <td className="p-4 sm:p-5 font-bold text-blue-700 font-mono">4.0 TB RAM</td>
                  <td className="p-4 sm:p-5">2.5 TB Buffer Pool</td>
                  <td className="p-4 sm:p-5 text-xs font-mono">AWS u-6tb1.metal &bull; Azure M208ms_v2</td>
                </tr>

                <tr className="hover:bg-blue-50/50 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-slate-900">Extreme Scale-Out Tier</td>
                  <td className="p-4 sm:p-5">10.0+ TB Data Lake</td>
                  <td className="p-4 sm:p-5 font-bold text-blue-700 font-mono">Multi-Node Cluster</td>
                  <td className="p-4 sm:p-5">Integrated Data Lake</td>
                  <td className="p-4 sm:p-5 text-xs font-mono">3+1 Node Active-Active Topology</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: IN-MEMORY PERFORMANCE ENGINEERING FRAMEWORK
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-blue-50/40 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white border border-blue-200 text-xs font-mono font-bold uppercase tracking-wider text-blue-700">
                <Gauge className="w-3.5 h-3.5 text-blue-600" />
                <span>PERFORMANCE ENGINEERING METHODOLOGY</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
                In-Memory Execution Architecture & Pushdown Standards
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Writing row-by-row procedural logic inside modern in-memory databases destroys throughput. Knooviq implements strict set-based declarative modeling that leverages parallel calculation trees directly in hardware cache.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-blue-100 shadow-md h-60">
                <ModuleImage
                  src="/images/module-card-photos/billing-records.webp"
                  alt="A billing analyst reviewing a small stack of invoices in a practical finance office"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-blue-100 shadow-sm space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">METHOD 1: SET-BASED VECTORIZATION</div>
              <h3 className="text-base font-bold text-slate-900">Declarative Calculation Pushdown</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Replaces slow iterative cursors with set-based operations. Pushes calculations down to the database kernel so millions of records aggregate in parallel across all CPU cores.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-blue-100 shadow-sm space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">METHOD 2: PROJECTION PRUNING</div>
              <h3 className="text-base font-bold text-slate-900">Dynamic Column Elimination</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Explicit column projection guarantees that unqueried fields are never touched in DRAM. Eliminates 90% of memory bus saturation compared to wildcard extractions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-blue-100 shadow-sm space-y-3">
              <div className="text-xs font-mono font-bold text-blue-700 uppercase">METHOD 3: ZERO-COPY FEDERATION</div>
              <h3 className="text-base font-bold text-slate-900">Smart Data Access (SDA)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connects heterogeneous data sources (Snowflake, BigQuery, AWS S3) via virtual tables. Queries execute in place with zero redundant data duplication or staging batch delays.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: HIGH AVAILABILITY & DISASTER RECOVERY TOPOLOGY
          (Pure Informative Presentation in Blue & White - No Simulation Gimmicks)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="max-w-3xl mb-12 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-mono font-bold uppercase tracking-wider text-blue-700">
              <Network className="w-3.5 h-3.5 text-blue-600" />
              <span>BUSINESS CONTINUITY ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Zero-Data-Loss SAP HANA System Replication (HSR) Topology
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              High Availability (HA) and Disaster Recovery (DR) models certified for sub-minute RTO and zero RPO enterprise mission-critical workloads.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="rounded-2xl p-6 border border-blue-200 bg-blue-50/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-700 uppercase">MODE 1: SYNCHRONOUS</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">RPO = 0</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Sync with Full Sync Safeguard</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Primary node transaction commits only after the secondary node confirms write into redo log. Guarantees zero transaction loss even during instantaneous power failure.
              </p>
              <div className="pt-2 border-t border-blue-100 text-[11px] font-mono text-slate-500">
                Target: Same Datacenter / Low Latency Multi-AZ
              </div>
            </div>

            <div className="rounded-2xl p-6 border border-blue-200 bg-blue-50/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-700 uppercase">MODE 2: SYNC-MEM</span>
                <span className="text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">Ultra-Low Latency</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Synchronous In-Memory Ack</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Primary commits as soon as secondary receives log buffer in physical RAM without waiting for disk flush. Near-zero impact on transactional application response times.
              </p>
              <div className="pt-2 border-t border-blue-100 text-[11px] font-mono text-slate-500">
                Target: High-Throughput High-Concurrency OLTP
              </div>
            </div>

            <div className="rounded-2xl p-6 border border-blue-200 bg-blue-50/30 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-blue-700 uppercase">MODE 3: ASYNCHRONOUS</span>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">Geographic DR</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Cross-Region Tertiary Replica</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Transmits redo log packets continuously across continental distances without stalling primary production operations. Provides full regional catastrophic isolation.
              </p>
              <div className="pt-2 border-t border-blue-100 text-[11px] font-mono text-slate-500">
                Target: Cross-Region Secondary Datacenter (&gt; 100km)
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: EXECUTIVE CTA SECTION (Enterprise Blue Theme)
          ========================================================================= */}
      <section className="py-16 sm:py-20 bg-blue-950 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/80 border border-blue-500/30 text-xs font-mono font-bold uppercase tracking-wider text-blue-300">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>BENCHMARK YOUR WORKLOADS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            Unlock Real-Time Enterprise Execution with SAP HANA
          </h2>

          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
            Eliminate batch jobs, accelerate financial close from days to minutes, and unlock high-dimensional vector search on your core ERP data.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onOpenContact('SAP HANA In-Memory Sizing & Architecture Assessment')}
              className="px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all flex items-center gap-2 cursor-pointer"
            >
              <span>Schedule Architecture Advisory</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <Link
              to="/technology/sap-btp"
              className="px-6 py-3.5 rounded-xl bg-blue-900/60 hover:bg-blue-900 border border-blue-700/50 text-white font-semibold text-sm transition-all"
            >
              <span>Explore SAP BTP Platform</span>
            </Link>
          </div>

          <div className="pt-8 border-t border-blue-900/60 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-blue-300">
            <div>&bull; Certified Sizing Audits</div>
            <div>&bull; Multi-Model Pushdown</div>
            <div>&bull; Zero-Downtime HSR Failover</div>
            <div>&bull; Cloud &amp; On-Premise</div>
          </div>

        </div>
      </section>

    </div>
  );
};
