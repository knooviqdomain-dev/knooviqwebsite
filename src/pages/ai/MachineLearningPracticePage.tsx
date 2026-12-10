import { ModuleImage } from '../../components/ModuleImage';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Brain,
  Cpu,
  Layers,
  Database,
  Workflow,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Lock,
  Network,
  Boxes,
  FileCheck,
  Server,
  Zap,
  BarChart3,
  TrendingUp,
  Activity,
  GitBranch,
  RefreshCw,
  Search,
  ChevronRight,
  Shield,
  Scale,
  Eye,
  Sliders,
  Clock,
  Globe2,
  Users,
  Compass,
  AlertTriangle,
  Play,
  Pause,
  CheckSquare,
  Sparkles
} from 'lucide-react';

interface MachineLearningPracticePageProps {
  onOpenContact?: (defaultTopic?: string) => void;
}

export const MachineLearningPracticePage: React.FC<MachineLearningPracticePageProps> = ({
  onOpenContact
}) => {
  // State for Section 2 Interactive Showcase
  const [activeJourneyStep, setActiveJourneyStep] = useState(0);

  // State for Section 4 Circular Chevron Wheel
  const [hoveredWheelIndex, setHoveredWheelIndex] = useState<number | null>(null);
  const [activeWheelIndex, setActiveWheelIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  // State for Section 7 Solution Category Filter
  const [activeSolutionCategory, setActiveSolutionCategory] = useState<string>('ALL');

  // State for Section 9 Interactive Model Sandbox
  const [activeDocTab, setActiveDocTab] = useState<'fraud' | 'demand' | 'maintenance'>('fraud');

  // Section 4: 8-Segment Cybernetic Cockpit Wheel Capabilities
  const wheelSegments = [
    {
      id: 'apl',
      shortTag: 'APL',
      title: 'In-Database SAP HANA APL Algorithms',
      desc: 'Executing classification, regression, and clustering directly inside SAP HANA Cloud in-memory tables',
      badge: 'IN-DATABASE ML',
      metric: 'Zero Data Extraction Latency',
      side: 'right',
      color: '#0070C0',
      textColor: 'text-sky-400',
      bgGlow: 'rgba(0, 112, 192, 0.35)',
      icon: Database
    },
    {
      id: 'features',
      shortTag: 'FEATURE',
      title: 'Centralized Semantic Feature Store',
      desc: 'Unified feature registry standardizing customer, transactional, and sensor metrics across training and inference',
      badge: 'FEATURE REPO',
      metric: 'Consistent Training-Serving Skew',
      side: 'right',
      color: '#0EA5E9',
      textColor: 'text-cyan-400',
      bgGlow: 'rgba(14, 165, 233, 0.35)',
      icon: Layers
    },
    {
      id: 'training',
      shortTag: 'TRAIN',
      title: 'Automated AutoML & Hyperparameter Tuning',
      desc: 'Distributed hyperparameter search optimizing model convergence, cross-validation, and ROC-AUC metrics',
      badge: 'DISTRIBUTED TRAINING',
      metric: 'Autonomous Model Optimization',
      side: 'right',
      color: '#10B981',
      textColor: 'text-emerald-400',
      bgGlow: 'rgba(16, 185, 129, 0.35)',
      icon: Cpu
    },
    {
      id: 'deployment',
      shortTag: 'DEPLOY',
      title: 'Shadow & Canary Model Deployments',
      desc: 'Low-latency containerized inference gateway enabling zero-downtime canary validation and A/B scoring',
      badge: 'CANARY MLOPS',
      metric: 'Sub-Second Scoring Endpoints',
      side: 'right',
      color: '#8B5CF6',
      textColor: 'text-purple-400',
      bgGlow: 'rgba(139, 92, 246, 0.35)',
      icon: Workflow
    },
    {
      id: 'drift',
      shortTag: 'DRIFT',
      title: 'Continuous Data & Concept Drift Sentinel',
      desc: 'Statistical Kolmogorov-Smirnov monitors alerting upon population shifts and triggering automated retraining',
      badge: 'DRIFT SENTINEL',
      metric: 'Proactive Quality Governance',
      side: 'left',
      color: '#F43F5E',
      textColor: 'text-rose-400',
      bgGlow: 'rgba(244, 63, 94, 0.35)',
      icon: AlertTriangle
    },
    {
      id: 'explainability',
      shortTag: 'SHAP',
      title: 'SHAP & Deterministic Model Explainability',
      desc: 'Calculating global and local Shapley feature attributions for transparent regulatory compliance and auditing',
      badge: 'EXPLAINABLE AI',
      metric: 'Transparent Feature Lineage',
      side: 'left',
      color: '#EC4899',
      textColor: 'text-pink-400',
      bgGlow: 'rgba(236, 72, 153, 0.35)',
      icon: Eye
    },
    {
      id: 'inference',
      shortTag: 'API',
      title: 'High-Throughput Real-Time Inference Gateway',
      desc: 'Microsecond scoring integrated into SAP S/4HANA CDS views, BAPIs, and event streams',
      badge: 'HIGH-THROUGHPUT',
      metric: 'Event-Driven Real-Time Scoring',
      side: 'left',
      color: '#06B6D4',
      textColor: 'text-teal-400',
      bgGlow: 'rgba(6, 182, 212, 0.35)',
      icon: Zap
    },
    {
      id: 'retrain',
      shortTag: 'RETRAIN',
      title: 'Automated Model Recalibration Pipelines',
      desc: 'Event-triggered retraining loops ingesting new ground truth labels and promoting verified models automatically',
      badge: 'AUTO RECALIBRATION',
      metric: 'Continuous Closed-Loop Learning',
      side: 'left',
      color: '#F59E0B',
      textColor: 'text-amber-400',
      bgGlow: 'rgba(245, 158, 11, 0.35)',
      icon: RefreshCw
    }
  ];

  // Helper calculation for interlocking circular chevron path
  const getChevronPath = (index: number) => {
    const cx = 250;
    const cy = 250;
    const rOut = 218;
    const rIn = 118;
    const rMid = 168;
    const totalSegments = 8;
    const degPerSeg = 360 / totalSegments;
    const startAngle = index * degPerSeg - 90;
    const endAngle = startAngle + degPerSeg;
    const rad = (d: number) => (d * Math.PI) / 180;
    const chevronIndent = 7.5;

    const p1 = { x: cx + rOut * Math.cos(rad(startAngle)), y: cy + rOut * Math.sin(rad(startAngle)) };
    const p2 = { x: cx + (rOut + 4) * Math.cos(rad(startAngle + degPerSeg * 0.5)), y: cy + (rOut + 4) * Math.sin(rad(startAngle + degPerSeg * 0.5)) };
    const p3 = { x: cx + rOut * Math.cos(rad(endAngle)), y: cy + rOut * Math.sin(rad(endAngle)) };
    const pTip = { x: cx + (rMid + 12) * Math.cos(rad(endAngle + chevronIndent)), y: cy + (rMid + 12) * Math.sin(rad(endAngle + chevronIndent)) };
    const p4 = { x: cx + rIn * Math.cos(rad(endAngle)), y: cy + rIn * Math.sin(rad(endAngle)) };
    const pIndent = { x: cx + (rMid + 12) * Math.cos(rad(startAngle + chevronIndent)), y: cy + (rMid + 12) * Math.sin(rad(startAngle + chevronIndent)) };
    const p5 = { x: cx + rIn * Math.cos(rad(startAngle)), y: cy + rIn * Math.sin(rad(startAngle)) };

    return `M ${p1.x} ${p1.y}
            A ${rOut} ${rOut} 0 0 1 ${p3.x} ${p3.y}
            L ${pTip.x} ${pTip.y}
            L ${p4.x} ${p4.y}
            A ${rIn} ${rIn} 0 0 0 ${p5.x} ${p5.y}
            L ${pIndent.x} ${pIndent.y}
            Z`;
  };

  const getChevronCenter = (index: number) => {
    const cx = 250;
    const cy = 250;
    const rMid = 168;
    const totalSegments = 8;
    const degPerSeg = 360 / totalSegments;
    const midAngle = index * degPerSeg - 90 + degPerSeg * 0.5;
    const rad = (d: number) => (d * Math.PI) / 180;
    return {
      x: cx + rMid * Math.cos(rad(midAngle)),
      y: cy + rMid * Math.sin(rad(midAngle))
    };
  };

  // Section 2: Journey Steps
  const journeySteps = [
    {
      id: 'features',
      label: 'Feature Engineering',
      sublabel: 'In-Memory CDS Views',
      desc: 'Aggregating normalized ERP transactional signals directly in SAP HANA without external data pipeline duplication.',
      tech: 'In-Database Feature Engine',
      icon: Database
    },
    {
      id: 'training',
      label: 'Automated Training',
      sublabel: 'HANA APL Algorithms',
      desc: 'Fitting high-performance gradient boosting, random forest, and time-series algorithms in memory.',
      tech: 'SAP HANA APL Engine',
      icon: Cpu
    },
    {
      id: 'validation',
      label: 'Model Validation',
      sublabel: 'Backtesting & ROC-AUC',
      desc: 'Rigorous cross-validation against holdout datasets verifying calibration curves and statistical significance.',
      tech: 'Automated Evaluation Suite',
      icon: ShieldCheck
    },
    {
      id: 'deployment',
      label: 'Canary Deployment',
      sublabel: 'Shadow Scoring API',
      desc: 'Deploying candidate models to shadow live production inference traffic, comparing prediction distributions safely.',
      tech: 'Zero-Downtime MLOps Gateway',
      icon: Workflow
    },
    {
      id: 'inference',
      label: 'Real-Time Inference',
      sublabel: 'S/4HANA Ledger Scored',
      desc: 'Serving microsecond predictive scores straight into financial postings, warehouse waves, and order clearances.',
      tech: 'Clean Core Inference Gateway',
      icon: Zap
    },
    {
      id: 'drift',
      label: 'Drift Monitoring',
      sublabel: 'Continuous Recalibration',
      desc: 'Real-time telemetry tracking distribution shifts, automatically triggering retraining when performance corridors drift.',
      tech: 'Kolmogorov-Smirnov Sentinel',
      icon: RefreshCw
    }
  ];

  // Section 3: ML Challenges & Bottlenecks
  const mlChallenges = [
    {
      icon: Database,
      tag: 'DATA MOVEMENT',
      title: 'Data Movement & ETL Latency',
      desc: 'Extracting gigabytes of ERP data to external data science clouds introduces synchronization lags and security vulnerabilities.',
      footer: 'In-Database In-Memory Scoring'
    },
    {
      icon: AlertTriangle,
      tag: 'MODEL DRIFT',
      title: 'Model Degradation & Concept Drift',
      desc: 'Static production models degrade over time as macroeconomic conditions, supplier timelines, and customer behaviors shift.',
      footer: 'Automated Recalibration Loops'
    },
    {
      icon: Server,
      tag: 'PRODUCTION SKEW',
      title: 'Training-Serving Skew',
      desc: 'Discrepancies between features computed in offline training notebooks and live runtime production pipelines.',
      footer: 'Centralized Semantic Feature Store'
    },
    {
      icon: Eye,
      tag: 'BLACK-BOX RISK',
      title: 'Explainability & Compliance Hurdles',
      desc: 'Opaque neural weights unable to provide audited explanations for loan approvals, fraud flags, or credit freezes.',
      footer: 'Deterministic SHAP Attributions'
    },
    {
      icon: Lock,
      tag: 'DATA GOVERNANCE',
      title: 'Data Sovereignty & Privacy Exposure',
      desc: 'Exposing confidential customer PII or financial transactions to third-party shared model hosting environments.',
      footer: 'Air-Gapped Sovereign Tenant Enclaves'
    },
    {
      icon: RefreshCw,
      tag: 'OPERATIONAL SILOS',
      title: 'Manual Retraining Overhead',
      desc: 'Data science teams bogged down manually re-running training jobs rather than relying on automated event triggers.',
      footer: 'Continuous GitOps MLOps CI/CD'
    }
  ];

  // Section 7: 9 Modular Enterprise Solutions (Exact Generative AI Card Format, NO images)
  const mlSolutions = [
    {
      title: 'Dynamic Cash Flow & Liquidity Predictor',
      tag: 'FINANCE',
      category: 'FINANCE',
      description: 'In-database regression models forecasting 90-day cash positions, customer default probabilities, and discount capture rates.',
      highlights: ['Predictive AR Clearance', 'Early Payment Capture', 'SAP FI Direct Grounding'],
      icon: BarChart3
    },
    {
      title: 'Intelligent Customer Churn Sentinel',
      tag: 'FINANCE',
      category: 'FINANCE',
      description: 'Supervised classification detecting early attrition patterns across order frequency, return rates, and payment delays.',
      highlights: ['Behavioral Pattern Clustering', 'Early Risk Flagging', 'Automated Retention Workflows'],
      icon: TrendingUp
    },
    {
      title: 'Multi-Echelon Demand Forecasting Engine',
      tag: 'SUPPLY CHAIN',
      category: 'SUPPLY CHAIN',
      description: 'Hierarchical time-series models generating SKU-level demand predictions factoring seasonality and promotional events.',
      highlights: ['Hierarchical Time-Series', 'Promotion Spike Adjustment', 'SAP IBP Plan Synchronization'],
      icon: Boxes
    },
    {
      title: 'Smart Freight & Delivery ETA Estimator',
      tag: 'SUPPLY CHAIN',
      category: 'SUPPLY CHAIN',
      description: 'Predictive logistics models factoring carrier performance, port congestion, and weather to estimate delivery timelines.',
      highlights: ['Carrier Reliability Scoring', 'Dynamic Buffer Allocation', 'SAP TM Route Adjustment'],
      icon: Network
    },
    {
      title: 'Predictive Equipment Failure Predictor',
      tag: 'MAINTENANCE',
      category: 'MAINTENANCE',
      description: 'Deep neural networks analyzing vibration, temperature, and acoustic sensor streams to predict machinery breakdown.',
      highlights: ['Sensor Telemetry Anomaly', 'Mean-Time-To-Failure Score', 'SAP PM Work Order Dispatch'],
      icon: Cpu
    },
    {
      title: 'Automated Supplier Lead-Time Forecaster',
      tag: 'SUPPLY CHAIN',
      category: 'SUPPLY CHAIN',
      description: 'Machine learning algorithms adjusting purchase order lead times based on historical vendor fulfillment variance.',
      highlights: ['Vendor Reliability Index', 'Dynamic Safety Stock Tuning', 'SAP MM Lead Time Updates'],
      icon: Clock
    },
    {
      title: 'Financial Anomaly & Fraud Detection Engine',
      tag: 'FINANCE',
      category: 'FINANCE',
      description: 'Unsupervised anomaly detection scoring journal entries, duplicate invoices, and suspicious procurement transactions.',
      highlights: ['Outlier Scoring Isolation', 'SoD Conflict Detection', 'Automated Payment Hold'],
      icon: ShieldCheck
    },
    {
      title: 'Inventory Stockout & Buffer Optimizer',
      tag: 'SUPPLY CHAIN',
      category: 'SUPPLY CHAIN',
      description: 'Probabilistic machine learning calculating optimal regional safety stock levels while minimizing working capital.',
      highlights: ['Working Capital Reduction', 'Service-Level Target Tuning', 'SAP EWM Rebalancing Orders'],
      icon: Layers
    },
    {
      title: 'Plant Asset Remaining Useful Life Analyzer',
      tag: 'MAINTENANCE',
      category: 'MAINTENANCE',
      description: 'Survival analysis models estimating asset wear curves and scheduling opportunistic overhaul windows.',
      highlights: ['Survival Curve Estimation', 'Overhaul Window Planning', 'Asset Lifecycle Tracking'],
      icon: Workflow
    }
  ];

  // Section 8: Enterprise Value & Architecture Pillars (ZERO numbers/percentages)
  const roiBenchmarks = [
    {
      status: 'IN-DATABASE',
      badge: 'ZERO DATA MOVEMENT',
      title: 'In-Memory HANA Cloud Execution',
      desc: 'Predictive models train and score directly on in-memory SAP HANA tables, completely eliminating ETL data movement latency.',
      icon: Database,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    },
    {
      status: 'REAL-TIME',
      badge: 'MICROSECOND INFERENCE',
      title: 'Sub-Second Ledger Scoring',
      desc: 'High-throughput scoring endpoints deliver immediate predictions during transactional posting without user lag.',
      icon: Zap,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    },
    {
      status: 'AUTOMATED',
      badge: 'CONTINUOUS MLOPS',
      title: 'Automated Model Recalibration',
      desc: 'Event-driven training pipelines automatically detect performance drift and deploy updated, verified weights.',
      icon: RefreshCw,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    },
    {
      status: 'SOVEREIGN',
      badge: 'AIR-GAPPED COMPUTE',
      title: 'Private Tenant Feature Enclaves',
      desc: 'All corporate training datasets, engineered features, and model weights remain strictly isolated within sovereign cloud boundaries.',
      icon: Lock,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    },
    {
      status: 'SCALABLE',
      badge: 'DISTRIBUTED ARCHITECTURE',
      title: 'Multi-Node Cluster Scaling',
      desc: 'Containerized inference clusters scale horizontally to process millions of daily transactional scoring requests.',
      icon: Server,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    },
    {
      status: 'VERIFIED',
      badge: 'EXPLAINABLE ML',
      title: 'SHAP Feature Attribution Lineage',
      desc: 'Every model output provides deterministic feature attributions, delivering full auditability for corporate governance.',
      icon: CheckSquare,
      borderColor: 'border-sky-200 hover:border-[#0070C0]'
    }
  ];

  // Section 9: Interactive ML Sandbox Data
  const auditDocuments = {
    fraud: {
      id: 'fraud-anomaly',
      title: 'Real-Time Financial Anomaly & Outlier Scoring Pipeline',
      tabLabel: 'Anomaly Detection',
      fileInfo: 'Target System: SAP S/4HANA Finance &bull; Model: IsolationForest_APL_v3',
      riskLevel: 'ANOMALY DETECTED & ISOLATED',
      riskBadgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
      recommendation: 'Invoice flagged for abnormal bank destination variance and amount outlier. Automated payment hold released only upon dual authorization.',
      findings: [
        {
          level: 'FLAGGED',
          levelColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
          borderColor: 'border-rose-500/40 hover:border-rose-400',
          title: 'Unusual Remittance Route Detected',
          desc: 'Beneficiary IBAN routing country deviated from historical vendor master profile recorded over 24-month horizon.',
          citation: 'Feature: VENDOR_IBAN_GEO_DELTA'
        },
        {
          level: 'EVALUATED',
          levelColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
          borderColor: 'border-cyan-500/40 hover:border-cyan-400',
          title: 'Amount Outlier Scored in HANA APL',
          desc: 'Transaction value exceeds expected moving median for vendor category by multiple standard deviations.',
          citation: 'Algorithm: SAP HANA APL Outlier Detection'
        },
        {
          level: 'ENFORCED',
          levelColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          borderColor: 'border-emerald-500/40 hover:border-emerald-400',
          title: 'Automated Payment Hold Applied',
          desc: 'Blocked document from automated payment run pending senior finance manager digital sign-off.',
          citation: 'Ledger: BKPF Payment Block Flag'
        }
      ]
    },
    demand: {
      id: 'demand-forecasting',
      title: 'Multi-Echelon Supply Chain Demand Prediction Model',
      tabLabel: 'Demand Forecasting',
      fileInfo: 'Target System: SAP IBP / S/4HANA &bull; Model: LightGBM_Quantile_v2',
      riskLevel: 'STOCKOUT RISK PREVENTED',
      riskBadgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
      recommendation: 'Probabilistic demand spike forecasted for regional hubs. Safety buffers dynamically recalibrated.',
      findings: [
        {
          level: 'PREDICTED',
          levelColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
          borderColor: 'border-cyan-500/40 hover:border-cyan-400',
          title: 'Promotional Demand Surge Sensed',
          desc: 'Quantile regression model detected upstream retail promotional campaign causing regional demand surge.',
          citation: 'Signal: IBP_DOWNSTREAM_REPOS'
        },
        {
          level: 'OPTIMIZED',
          levelColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          borderColor: 'border-emerald-500/40 hover:border-emerald-400',
          title: 'Safety Stock Buffer Recalculated',
          desc: 'Reorder points dynamically adjusted upwards across regional distribution centers to maintain service levels.',
          citation: 'CDS: I_MaterialStockQuantity'
        },
        {
          level: 'DISPATCHED',
          levelColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
          borderColor: 'border-purple-500/40 hover:border-purple-400',
          title: 'Replenishment Orders Triggered',
          desc: 'Automated purchase requisitions generated in ERP to prevent stockouts across high-velocity items.',
          citation: 'Order: PREQ-2026-90412'
        }
      ]
    },
    maintenance: {
      id: 'maintenance-prediction',
      title: 'Plant Machinery Remaining Useful Life & Failure Model',
      tabLabel: 'Predictive Maintenance',
      fileInfo: 'Target System: SAP PM / Asset Intelligence &bull; Model: LSTM_Spectral_RUL',
      riskLevel: 'EARLY FAULT INTERCEPTED',
      riskBadgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
      recommendation: 'Acoustic vibration spectrogram indicates early bearing spalling. Planned overhaul scheduled prior to unplanned line outage.',
      findings: [
        {
          level: 'DETECTED',
          levelColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          borderColor: 'border-amber-500/40 hover:border-amber-400',
          title: 'High-Frequency Vibration Harmonics Flagged',
          desc: 'Time-series recurrent network detected subtle harmonic resonance shifts indicative of bearing surface wear.',
          citation: 'Sensor: FFT_VIBRATION_HARMONIC'
        },
        {
          level: 'ESTIMATED',
          levelColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
          borderColor: 'border-cyan-500/40 hover:border-cyan-400',
          title: 'Remaining Useful Life Calculated',
          desc: 'Survival curve indicates high probability of operational degradation within next planned operating cycle.',
          citation: 'Model: Weibull_RUL_Estimator'
        },
        {
          level: 'SCHEDULED',
          levelColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          borderColor: 'border-emerald-500/40 hover:border-emerald-400',
          title: 'Preventive Overhaul Work Order Created',
          desc: 'Automated SAP PM work order dispatched with required replacement components reserved in inventory.',
          citation: 'PM Order: #MO-2026-3829'
        }
      ]
    }
  };

  // Auto-rotation timer for Wheel
  useEffect(() => {
    if (!isAutoRotating) return;
    const interval = setInterval(() => {
      setActiveWheelIndex((prev) => (prev + 1) % wheelSegments.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isAutoRotating, wheelSegments.length]);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#0070C0] selection:text-white font-sans antialiased overflow-x-hidden cloud-sora-scope">

      {/* =========================================================================
          SECTION 1: HERO SECTION (Image 1 of 4 - Ultra-Clean & Sleek 2-Column Showcase, NO Buttons)
          ========================================================================= */}
      {/* =========================================================================
          SECTION 1: HERO SECTION (Panoramic Full-Bleed Enterprise Showcase)
          ========================================================================= */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 min-h-[580px] lg:h-[660px] lg:min-h-[660px] flex items-center overflow-hidden">
        {/* Full-Screen Static Background Image with Localized Left Scrim (No Image Animation, Uncut from Above & Below) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/module-photos/database-review.webp"
            alt="Two systems engineers reading ordinary spreadsheet and terminal windows at a large office desk with normal monitors"
            className="w-full h-full object-cover object-[right_20%] lg:object-[right_20%]"
            style={{ imageRendering: '-webkit-optimize-contrast' }}
          />
        </div>

        {/* Mobile dark scrim overlay so content is 100% visible and readable with zero glare */}
        <div className="absolute inset-0 sm:hidden bg-gradient-to-b from-[#030712]/95 via-[#030712]/90 to-[#030712] pointer-events-none" />


        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl lg:max-w-4xl">
            {/* Glowing Pill Badge with Micro-Animation */}
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide bg-slate-900/90 border border-cyan-400/40 text-cyan-300 mb-5 backdrop-blur-md shadow-2xl transition-all cursor-default"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400 shadow-[0_0_8px_#00F0FF]"></span>
              </span>
              <span className="font-mono uppercase text-xs tracking-wider font-bold">Enterprise Machine Learning &amp; MLOps</span>
            </motion.div>

            {/* Main Headline with Clean, Crisp, Professional Enterprise Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6 drop-shadow-sm"
            >
              Enterprise <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-300 to-cyan-400">
                Machine Learning &amp; MLOps
              </span>
            </motion.h1>

            {/* Mobile Dedicated Hero Visual Card (Ensures the image is 100% visible and uncropped on mobile without any watermark or overlay) */}
            <div className="sm:hidden relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-slate-900 my-3">
              <img
                src="/images/module-photos/database-review.webp"
                alt="Two systems engineers reading ordinary spreadsheet and terminal windows at a large office desk with normal monitors"
                className="w-full h-full object-cover object-right scale-[1.38] origin-right"
              />
            </div>


            {/* Sub-headline with Smooth Fade-Up */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] mb-8 max-w-3xl"
            >
              In-database algorithms on SAP HANA Cloud, automated MLOps pipelines, and real-time model inference powering core enterprise decision intelligence.
            </motion.p>

            {/* Feature Highlight Pills with Staggered Entrance and Hover Float */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.38
                  }
                }
              }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3"
            >
              {[
                { label: 'In-Database SAP HANA APL', icon: CheckCircle2 },
                { label: 'Automated MLOps Pipelines', icon: ShieldCheck },
                { label: 'Zero Data Extraction Latency', icon: Database }
              ].map((pill, idx) => {
                const Icon = pill.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, y: 16, scale: 0.95 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
                      }
                    }}
                    whileHover={{
                      y: -3,
                      scale: 1.03,
                      boxShadow: '0 12px 28px -4px rgba(0, 240, 255, 0.25)'
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 border border-white/20 hover:border-cyan-400/50 shadow-xl backdrop-blur-md text-xs font-bold text-white transition-all cursor-default group"
                  >
                    <Icon className="h-4 w-4 text-emerald-400 group-hover:text-cyan-300 transition-colors drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
                    <span>{pill.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: EXECUTIVE PERSPECTIVE (Image 2 of 4 - Same Font & Layout as Generative AI)
          ========================================================================= */}
      <section className="py-12 sm:py-14 lg:py-16 bg-gradient-to-b from-white via-[#F8FBFE] to-white border-b border-slate-200 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left Column: Strategic Context & 3 High-Impact Pillars */}
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-300 text-xs font-mono font-bold uppercase tracking-wider text-[#0070C0]">
                <Activity className="w-3.5 h-3.5 text-[#0070C0]" />
                <span>EXECUTIVE ARCHITECTURE PERSPECTIVE</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight leading-tight">
                Operationalizing In-Database <span className="text-[#0070C0]">Machine Learning</span>
              </h2>

              <div className="border-l-4 border-[#0070C0] border-y border-r border-slate-300 pl-4 py-2 bg-gradient-to-r from-sky-50/80 via-sky-50/30 to-transparent rounded-r-xl">
                <p className="font-sora text-sm font-semibold text-slate-800 leading-relaxed italic">
                  &ldquo;Machine learning creates scalable enterprise value when algorithms run directly where transaction data lives, eliminating brittle ETL pipelines and latency overhead.&rdquo;
                </p>
              </div>

              <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] font-normal">
                Knooviq activates in-database machine learning via SAP HANA Automated Predictive Library (APL) and Predictive Analysis Integrator (PAi), embedding real-time predictive scores directly into operational business processes.
              </p>

              <div className="space-y-2.5 pt-1">
                <div className="p-4 rounded-2xl border-2 border-slate-200/90 bg-white shadow-xs hover:border-[#0070C0] hover:shadow-md transition-all flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0070C0] flex items-center justify-center shrink-0 border border-sky-200">
                    <Database className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sora text-sm sm:text-base font-medium text-slate-950">In-Database In-Memory Execution</h4>
                    <p className="font-sora text-[15px] sm:text-[16px] text-[#102A43] font-medium leading-[1.6]">
                      Training and scoring predictive algorithms directly inside SAP HANA Cloud without moving gigabytes of sensitive data.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border-2 border-slate-200/90 bg-white shadow-xs hover:border-[#0070C0] hover:shadow-md transition-all flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0070C0] flex items-center justify-center shrink-0 border border-sky-200">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sora text-sm sm:text-base font-medium text-slate-950">End-to-End MLOps Lifecycle</h4>
                    <p className="font-sora text-[15px] sm:text-[16px] text-[#102A43] font-medium leading-[1.6]">
                      Automated model registration, hyperparameter optimization, and shadow canary deployments maintaining model accuracy.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl border-2 border-slate-200/90 bg-white shadow-xs hover:border-[#0070C0] hover:shadow-md transition-all flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0070C0] flex items-center justify-center shrink-0 border border-sky-200">
                    <RefreshCw className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sora text-sm sm:text-base font-medium text-slate-950">Automated Drift Sentinel</h4>
                    <p className="font-sora text-[15px] sm:text-[16px] text-[#102A43] font-medium leading-[1.6]">
                      Continuous monitoring detecting concept and feature drift, triggering automated retraining before prediction degradation occurs.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Deep-Dive Visual Card (2nd Image) + Step Switcher */}
            <div className="lg:col-span-6 space-y-3.5">
              <div className="relative h-80 sm:h-96 lg:h-[430px] w-full rounded-2xl overflow-hidden border-2 border-slate-300 shadow-xl bg-slate-900 group">
                <ModuleImage
                  src="/images/module-localized/sap-business-ai-review.webp"
                  alt="A business analyst checking an ordinary report at a real desk with a laptop and several printed pages"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-slate-900/90 backdrop-blur-md border border-cyan-400/50 text-xs font-mono font-bold text-cyan-300 shadow-sm flex items-center gap-1.5">
                  <Brain className="w-3.5 h-3.5 text-cyan-400" />
                  <span>ACTIVE ARCHITECTURE: {journeySteps[activeJourneyStep].label.toUpperCase()}</span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white space-y-1">
                  <div className="text-xs sm:text-sm font-mono font-bold text-cyan-300">{journeySteps[activeJourneyStep].tech}</div>
                  <p className="font-sora text-[15px] sm:text-[16px] text-slate-100 font-medium line-clamp-2 leading-[1.6]">{journeySteps[activeJourneyStep].desc}</p>
                </div>
              </div>

              {/* 6 Step Switcher Buttons (Exact Same Font & Size as Generative AI) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {journeySteps.map((step, idx) => {
                  const isSelected = activeJourneyStep === idx;
                  const StepIcon = step.icon;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveJourneyStep(idx)}
                      className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${isSelected
                          ? 'bg-[#0070C0] text-white border-2 border-[#0070C0] shadow-md scale-[1.01]'
                          : 'bg-white text-slate-800 border-2 border-slate-200 hover:bg-sky-50 hover:border-[#0070C0]'
                        }`}
                    >
                      <StepIcon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-[#0070C0]'}`} />
                      <div className="min-w-0">
                        <div className="text-xs font-bold break-words leading-tight">{step.label}</div>
                        <div className={`text-[10px] font-mono break-words ${isSelected ? 'text-sky-100' : 'text-slate-500'}`}>
                          {step.sublabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: GOVERNANCE RISKS & BOTTLENECKS (Exact Same Font as Generative AI)
          ========================================================================= */}
      <section className="py-12 sm:py-14 lg:py-16 bg-[#F8FAFC] border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5 }} className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-mono font-bold uppercase tracking-wider text-rose-600">
              <Compass className="w-3.5 h-3.5 text-rose-600" />
              <span>CORE RISKS & HURDLES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
              Navigating Enterprise ML Deployment Hurdles
            </h2>
            <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] max-w-2xl mx-auto font-normal">
              Overcoming the architectural barriers that prevent enterprise machine learning models from scaling reliably in production.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {mlChallenges.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border-2 border-slate-200/90 shadow-sm hover:border-[#0070C0] hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#0070C0] border border-sky-200 flex items-center justify-center group-hover:bg-[#0070C0] group-hover:text-white group-hover:scale-105 transition-all shadow-xs">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-bold tracking-wider text-rose-600 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200 uppercase">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-sora text-lg font-medium text-slate-900 group-hover:text-[#0070C0] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="font-sora text-[15px] sm:text-[16px] text-[#102A43] leading-[1.6] font-medium">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center">
                    <div className="w-full px-3 py-2 rounded-xl bg-gradient-to-r from-sky-50 to-blue-50/80 border border-sky-200 text-xs font-mono font-bold text-[#0070C0] flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0070C0] shrink-0" />
                      <span className="truncate">{item.footer}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: CYBERNETIC COCKPIT RADIAL WHEEL
          ========================================================================= */}
      <section className="py-10 sm:py-12 lg:py-14 bg-[#040711] text-white border-b border-slate-800/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,112,192,0.12)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>COGNITIVE ML EXECUTION COCKPIT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Enterprise Machine Learning Engine
            </h2>
            <p className="font-sora text-slate-400 text-[15px] sm:text-[16px] leading-[1.6] max-w-2xl mx-auto font-normal">
              Continuous MLOps cycle balancing in-database algorithmic training, feature registration, and real-time model drift sentinels.
            </p>
          </div>

          {/* Central Radial Interlocking Chevron Visual Cockpit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

            {/* Left 4 Micro-Pods */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
              {wheelSegments.slice(4, 8).map((seg, idx) => {
                const globalIndex = idx + 4;
                const isSelected = activeWheelIndex === globalIndex;
                const SegIcon = seg.icon;
                return (
                  <div
                    key={seg.id}
                    onClick={() => setActiveWheelIndex(globalIndex)}
                    className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${isSelected
                        ? 'bg-slate-900/90 border-cyan-400/60 shadow-lg shadow-cyan-500/20 translate-x-1'
                        : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-900/60'
                      }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-mono font-bold tracking-wider ${seg.textColor}`}>
                        {seg.badge}
                      </span>
                      <SegIcon className={`w-3.5 h-3.5 ${seg.textColor}`} />
                    </div>
                    <div className="text-xs font-bold text-white truncate">{seg.title}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{seg.desc}</div>
                  </div>
                );
              })}
            </div>

            {/* Center Interlocking Chevron SVG Wheel */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
              <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] max-w-full">

                {/* SVG Radial Wheel */}
                <svg viewBox="0 0 500 500" className="w-full h-full transform transition-transform duration-700">
                  <circle cx="250" cy="250" r="235" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="4 6" />
                  <circle cx="250" cy="250" r="105" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

                  {wheelSegments.map((seg, idx) => {
                    const isSelected = activeWheelIndex === idx;
                    const pathD = getChevronPath(idx);
                    const centerPos = getChevronCenter(idx);

                    return (
                      <g
                        key={seg.id}
                        className="cursor-pointer transition-all duration-300"
                        onMouseEnter={() => setHoveredWheelIndex(idx)}
                        onMouseLeave={() => setHoveredWheelIndex(null)}
                        onClick={() => setActiveWheelIndex(idx)}
                      >
                        <path
                          d={pathD}
                          fill={isSelected ? seg.color : 'rgba(15, 23, 42, 0.75)'}
                          stroke={isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.18)'}
                          strokeWidth={isSelected ? '2.5' : '1'}
                          className="transition-all duration-300 hover:brightness-125"
                          style={{
                            filter: isSelected ? `drop-shadow(0 0 12px ${seg.color})` : 'none'
                          }}
                        />
                        <text
                          x={centerPos.x}
                          y={centerPos.y + 4}
                          textAnchor="middle"
                          fill={isSelected ? '#FFFFFF' : '#94A3B8'}
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="bold"
                          className="pointer-events-none select-none tracking-widest"
                        >
                          {seg.shortTag}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Center Hub Core Information */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-slate-950/95 border-2 border-cyan-400/50 flex flex-col items-center justify-center p-3 text-center shadow-2xl backdrop-blur-xl">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                      ML ENGINE
                    </span>
                    <span className="text-base sm:text-lg font-black text-white leading-tight mt-0.5">
                      {wheelSegments[activeWheelIndex].shortTag}
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 mt-1 uppercase tracking-tight line-clamp-1">
                      {wheelSegments[activeWheelIndex].badge}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right 4 Micro-Pods */}
            <div className="hidden lg:flex lg:col-span-3 flex-col gap-3">
              {wheelSegments.slice(0, 4).map((seg, idx) => {
                const isSelected = activeWheelIndex === idx;
                const SegIcon = seg.icon;
                return (
                  <div
                    key={seg.id}
                    onClick={() => setActiveWheelIndex(idx)}
                    className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${isSelected
                        ? 'bg-slate-900/90 border-cyan-400/60 shadow-lg shadow-cyan-500/20 -translate-x-1'
                        : 'bg-slate-950/50 border-slate-800/80 hover:bg-slate-900/60'
                      }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-mono font-bold tracking-wider ${seg.textColor}`}>
                        {seg.badge}
                      </span>
                      <SegIcon className={`w-3.5 h-3.5 ${seg.textColor}`} />
                    </div>
                    <div className="text-xs font-bold text-white truncate">{seg.title}</div>
                    <div className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{seg.desc}</div>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Mobile Segments Horizontal Pills */}
          <div className="lg:hidden mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {wheelSegments.map((seg, idx) => {
              const isSelected = activeWheelIndex === idx;
              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => setActiveWheelIndex(idx)}
                  className={`p-2 rounded-lg border text-left text-xs transition-colors ${isSelected
                      ? 'bg-slate-800 border-cyan-400 text-white'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400'
                    }`}
                >
                  <div className="font-mono text-[10px] font-bold text-cyan-400">{seg.shortTag}</div>
                  <div className="font-bold truncate text-white">{seg.title}</div>
                </button>
              );
            })}
          </div>

          {/* Telemetry Footer Bar */}
          <div className="mt-8 pt-4 border-t border-slate-800/80">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              <div className="px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/90 backdrop-blur-md flex items-center gap-2.5 hover:border-emerald-500/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <div className="min-w-0 text-left">
                  <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">HANA APL Ready</div>
                  <div className="text-[9.5px] text-slate-400 truncate">In-Memory Algorithms</div>
                </div>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/90 backdrop-blur-md flex items-center gap-2.5 hover:border-cyan-500/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
                <div className="min-w-0 text-left">
                  <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">Drift Sentinel</div>
                  <div className="text-[9.5px] text-slate-400 truncate">Real-Time KS Monitoring</div>
                </div>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/90 backdrop-blur-md flex items-center gap-2.5 hover:border-blue-500/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shrink-0" />
                <div className="min-w-0 text-left">
                  <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">SHAP Explainability</div>
                  <div className="text-[9.5px] text-slate-400 truncate">Transparent Lineage</div>
                </div>
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-900/60 border border-slate-800/90 backdrop-blur-md flex items-center gap-2.5 hover:border-purple-500/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shrink-0" />
                <div className="min-w-0 text-left">
                  <div className="text-[11px] font-mono font-bold text-white uppercase tracking-wider truncate">Sovereign Isolation</div>
                  <div className="text-[9.5px] text-slate-400 truncate">Private Tenant Enclave</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: CLEAN CORE ARCHITECTURE BLUEPRINT (Image 3 of 4 - Same Layout as Generative AI)
          ========================================================================= */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-bold uppercase tracking-wider text-[#0070C0]">
              <Layers className="w-3.5 h-3.5 text-[#0070C0]" />
              <span>PLATFORM ARCHITECTURE BLUEPRINT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
              Clean Core Machine Learning & MLOps Fabric
            </h2>
            <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] font-medium">
              In-database algorithmic execution, automated feature registry management, and zero-downtime canary inference within SAP HANA Cloud.
            </p>
          </div>

          {/* Architecture Neural Mesh Visual Card (Image 3 of 4) */}
          <div className="rounded-3xl overflow-hidden border-2 border-slate-200 bg-slate-950 shadow-xl relative group">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 relative h-72 sm:h-80 lg:h-96 overflow-hidden">
                <img
                  src="/images/machine_learning_architecture_mesh.jpg"
                  alt="Enterprise Machine Learning Architecture Blueprint"
                  className="w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-slate-950/90 hidden lg:block pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent lg:hidden pointer-events-none" />
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-cyan-400/40 text-xs font-mono font-bold text-cyan-300 shadow-sm flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span>MLOPS PIPELINE BLUEPRINT</span>
                </div>
              </div>
              <div className="lg:col-span-5 p-6 sm:p-8 space-y-4 text-white">
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest">
                  Clean Core MLOps Fabric
                </div>
                <h3 className="font-sora text-xl sm:text-2xl font-medium tracking-tight text-white leading-snug">
                  In-Database Predictive Engine & Feature Registry
                </h3>
                <p className="font-sora text-[15px] sm:text-[16px] text-slate-300 leading-[1.6] font-normal">
                  Eliminating external ETL data pipelines by running APL machine learning algorithms directly where transactions are committed. Real-time inference scored within microsecond windows.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-cyan-200">
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15">&check; In-Database APL</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15">&check; Automated MLOps CI/CD</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/10 border border-white/15">&check; Microsecond Scoring</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: MODULAR SOLUTIONS (3x3 Grid - EXACT Generative AI Card Format, NO Images)
          ========================================================================= */}
      <section id="ml-solutions" className="py-10 sm:py-12 lg:py-14 bg-[#F8FAFC] border-b border-slate-200 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-300 text-xs font-mono font-bold uppercase tracking-wider text-[#0070C0] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0070C0]" />
              <span>ENTERPRISE ML BLUEPRINTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              Modular Enterprise Machine Learning Solutions
            </h2>
            <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] max-w-2xl mx-auto font-normal">
              Production-ready predictive pipelines engineered to forecast demand, detect financial anomalies, and optimize plant assets.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-7 sm:mb-8">
            {[
              { id: 'ALL', label: 'All Solutions' },
              { id: 'FINANCE', label: 'Finance & Risk' },
              { id: 'SUPPLY CHAIN', label: 'Supply Chain & Logistics' },
              { id: 'MAINTENANCE', label: 'Plant Maintenance & IoT' }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveSolutionCategory(cat.id)}
                className={`industry-category-tab px-4 py-2 rounded-full transition-all duration-300 text-xs sm:text-sm font-semibold ${activeSolutionCategory === cat.id
                    ? 'bg-[#0070C0] text-white shadow-md shadow-[#0070C0]/25 scale-105'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-300 hover:border-slate-400 shadow-2xs'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 3x3 Card Grid (No Images, Exact Same Structure and Font as Generative AI) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {mlSolutions
              .filter((sol) => activeSolutionCategory === 'ALL' || sol.category === activeSolutionCategory)
              .map((sol) => {
                const IconComponent = sol.icon;
                return (
                  <div
                    key={sol.title}
                    className="p-6 sm:p-7 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-[#0070C0] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden space-y-4"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-mono font-bold text-[#0070C0] uppercase tracking-wider">
                          {sol.tag}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0070C0]/10 to-sky-100 text-[#0070C0] flex items-center justify-center border border-sky-200/60 group-hover:bg-[#0070C0] group-hover:text-white transition-all shadow-xs">
                          <IconComponent className="w-4 h-4" />
                        </div>
                      </div>

                      <h3 className="font-sora text-lg font-medium text-slate-950 group-hover:text-[#0070C0] transition-colors leading-snug">
                        {sol.title}
                      </h3>

                      <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] font-normal">
                        {sol.description}
                      </p>

                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        {sol.highlights.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0070C0] shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-600 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Clean Core Verified</span>
                      </div>
                      <span className="text-xs font-bold text-[#0070C0] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Explore <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: VALUE ARCHITECTURE SCORECARD (ZERO numbers/percentages)
          ========================================================================= */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-300 text-xs font-mono font-bold uppercase tracking-wider text-[#0070C0]">
              <TrendingUp className="w-3.5 h-3.5 text-[#0070C0]" />
              <span>MEASURABLE BUSINESS IMPACT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
              Enterprise Value Architecture Scorecard
            </h2>
            <p className="font-sora text-[#102A43] text-[15px] sm:text-[16px] leading-[1.6] max-w-2xl mx-auto font-normal">
              Core architectural foundations achieved when machine learning models are grounded directly inside SAP enterprise databases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {roiBenchmarks.map((item) => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`p-6 sm:p-7 rounded-2xl bg-white border-2 ${item.borderColor} shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden space-y-4`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-lg bg-sky-50 text-[#0070C0] text-xs font-mono font-black tracking-wider uppercase border border-sky-200">
                        {item.status}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#0070C0] border border-sky-200 flex items-center justify-center group-hover:bg-[#0070C0] group-hover:text-white transition-all shadow-xs">
                        <ItemIcon className="w-5 h-5" />
                      </div>
                    </div>

                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-slate-100 text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider">
                      {item.badge}
                    </span>

                    <h3 className="font-sora text-lg font-medium text-slate-900 leading-snug">
                      {item.title}
                    </h3>

                    <p className="font-sora text-[15px] sm:text-[16px] text-[#102A43] leading-[1.6] font-medium">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-mono font-bold text-[#0070C0]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Enterprise Verified Architecture</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: REAL-TIME INFERENCE & DRIFT SANDBOX (Image 4 of 4 - Zero Gap Above/Below)
          ========================================================================= */}
      <section className="py-5 sm:py-7 bg-gradient-to-b from-[#050C18] via-[#09152B] to-[#040A14] border-b border-slate-800 relative overflow-hidden text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="max-w-3xl mx-auto text-center mb-4 sm:mb-5 space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-400/50 text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-300">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>COGNITIVE ML INFERENCE & DRIFT SANDBOX</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Real-Time Model Inference & Drift Detection
            </h2>
            <p className="font-sora text-slate-300 text-[15px] sm:text-[16px] leading-[1.6] max-w-xl mx-auto font-normal">
              Observe in-database predictive models evaluate transactional parameters, score anomaly likelihoods, and track feature drift.
            </p>
          </div>

          {/* Interactive Document Analysis Command Pod */}
          <div className="rounded-xl border border-cyan-500/30 bg-slate-900/90 shadow-xl p-3 sm:p-4 backdrop-blur-xl relative overflow-hidden">

            {/* Top Header Row: Document Metadata & Live Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/10 pb-2.5 mb-3 gap-2">
              <div className="space-y-1 text-left">
                {/* Document Tabs Switcher */}
                <div className="flex flex-wrap gap-1.5">
                  {(['fraud', 'demand', 'maintenance'] as const).map((docKey) => {
                    const doc = auditDocuments[docKey];
                    const isSelected = activeDocTab === docKey;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => setActiveDocTab(docKey)}
                        className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all flex items-center gap-1.5 ${isSelected
                            ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-sm shadow-cyan-500/30'
                            : 'bg-white/10 text-slate-300 hover:text-white hover:bg-white/15 border border-white/10'
                          }`}
                      >
                        <Brain className="w-3 h-3" />
                        <span>{doc.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-0.5 flex flex-wrap items-center gap-2">
                  <h3 className="font-sora text-base sm:text-lg font-medium text-white">
                    {auditDocuments[activeDocTab].title}
                  </h3>
                  <span className="text-[11px] sm:text-xs text-slate-400">
                    &bull; {auditDocuments[activeDocTab].fileInfo}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-2 shrink-0">
                <div className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-bold flex items-center gap-1.5 shadow-sm ${auditDocuments[activeDocTab].riskBadgeColor}`}>
                  <AlertTriangle className="w-3 h-3 shrink-0" />
                  <span>{auditDocuments[activeDocTab].riskLevel}</span>
                </div>
              </div>
            </div>

            {/* Main Showcase Grid: Visual Image (Image 4 of 4) + Structured Extracted Findings */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

              {/* Left Column: Visual AI Document Scan (Image 4 of 4 - Zero Dead Space Above or Below) */}
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-cyan-400/40 shadow-lg group min-h-[260px] sm:min-h-[300px] lg:min-h-full">
                <ModuleImage
                  src="/images/module-sections/incident-response.webp"
                  alt="An operations team coordinating an incident response"
                  className="absolute inset-0 w-full h-full object-cover object-center transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-cyan-400/50 text-[10px] font-mono font-bold text-cyan-300 flex items-center gap-1.5 z-10 shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>In-Database Real-Time Scoring</span>
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 rounded-lg bg-black/85 backdrop-blur-md border border-white/15 text-white text-left z-10 space-y-0.5">
                  <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider block">
                    Zero Data Extraction
                  </span>
                  <div className="text-xs font-bold text-emerald-300">
                    Microsecond Latency with Statistical Confidence Attributions
                  </div>
                </div>
              </div>

              {/* Right Column: High-Visibility Extracted Intelligence Cards */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-2">

                {/* 3 Compact High-Contrast Findings Boxes */}
                <div className="space-y-1.5">
                  {auditDocuments[activeDocTab].findings.map((finding, fIdx) => (
                    <div
                      key={fIdx}
                      className={`p-2.5 sm:p-3 rounded-lg bg-black/70 border ${finding.borderColor} transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-sm`}
                    >
                      <div className="space-y-0.5 text-left flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-bold uppercase ${finding.levelColor}`}>
                            {finding.level}
                          </span>
                          <h4 className="font-sora text-xs sm:text-sm font-medium text-white">
                            {finding.title}
                          </h4>
                        </div>
                        <p className="font-sora text-[11px] sm:text-xs text-slate-300 line-clamp-2 font-normal leading-[1.6]">
                          {finding.desc}
                        </p>
                      </div>

                      <div className="text-left sm:text-right shrink-0">
                        <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-mono text-cyan-300 border border-white/10">
                          {finding.citation}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recommendation Box */}
                <div className="p-2.5 sm:p-3 rounded-lg bg-gradient-to-r from-cyan-950/80 to-blue-950/80 border border-cyan-500/30 text-left space-y-1 shadow-inner">
                  <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-cyan-300 uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                    <span>EXECUTIVE ACTION RECOMMENDATION</span>
                  </div>
                  <p className="font-sora text-xs text-white font-medium leading-[1.6]">
                    {auditDocuments[activeDocTab].recommendation}
                  </p>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 11: FINAL CTA (Identical to Generative AI Page)
          ========================================================================= */}
      <section className="relative py-20 sm:py-24 lg:py-28 overflow-hidden bg-gradient-to-r from-[#003B73] via-[#005B9E] to-[#0070C0] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono font-bold uppercase tracking-widest text-cyan-200 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>DEPLOY IN-DATABASE MACHINE LEARNING</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Ready to Accelerate In-Database Machine Learning?
          </h2>

          <p className="font-sora text-[15px] sm:text-[16px] text-sky-100 max-w-2xl mx-auto leading-[1.6] font-normal">
            Run algorithms directly on SAP HANA Cloud, eliminate ETL bottlenecks, and empower your enterprise with real-time predictive intelligence.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onOpenContact?.('Machine Learning Practice Consultation')}
              className="px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#003B73] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-2xl shadow-black/25 transition-all flex items-center gap-2 group"
            >
              <span>Consult Our Machine Learning Architects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#0070C0]" />
            </button>

            <Link
              to="/digital-intelligence/predictive-ai"
              className="px-8 py-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white text-xs sm:text-sm font-bold uppercase tracking-wider backdrop-blur-md transition-all flex items-center gap-2 group"
            >
              <span>Explore Predictive AI</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default MachineLearningPracticePage;
