import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowRight,
  Search,
  Settings,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
  BarChart3,
  Database,
  Maximize2,
  Target,
  Zap,
  Sparkles,
  Layers,
  Globe,
  RefreshCw,
  Cpu,
  Waves,
  X,
  CheckCircle2,
  Cloud,
  Server,
  Workflow,
  Building2,
  ChevronDown,
  ChevronUp,
  FileText,
  Users,
  PhoneCall,
  Clock,
  Award,
  HelpCircle,
  Network,
  Bot,
  Boxes,
  Compass,
  Rocket,
  Gauge,
  Activity
} from 'lucide-react';
import { DigitalTransformationView } from '../../components/transformation/DigitalTransformationView';
import { RiseWithSapView } from '../../components/transformation/RiseWithSapView';
import { SapS4HanaView } from '../../components/transformation/SapS4HanaView';


interface SapS4HanaPageProps {
  onOpenContact: (topic?: string) => void;
  initialTab?: 'overview' | 'grow' | 'rise' | 'architecture' | 'capabilities' | string;
}

type TransformationDomainKey = 'sap-s4hana' | 'erp' | 'digital' | 'rise';

interface CloudDeploymentOption {
  edition: string;
  badge: string;
  program: string;
  tenancy: string;
  targetAudience: string;
  customizationModel: string;
  upgradeCadence: string;
  deploymentTimeline: string;
  keyStrengths: string[];
  accentColor: string;
}

interface MigrationPathway {
  id: string;
  name: string;
  tag: string;
  summary: string;
  bestFor: string;
  deliverables: string[];
  icon: React.ReactNode;
}

interface TransformationContent {
  id: TransformationDomainKey;
  tabLabel: string;
  categoryTag: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  ctaText: string;

  overviewHeading: string;
  overviewParagraph1: string;
  overviewParagraph2: string;
  overviewPills: { label: string; icon: React.ReactNode }[];

  cloudDeploymentOptions?: CloudDeploymentOption[];
  migrationPathways?: MigrationPathway[];

  approachHeading: string;
  approachCards: {
    title: string;
    description: string;
    bullets: string[];
    iconColor: string;
    iconBg: string;
    icon: React.ReactNode;
  }[];

  journeyHeading: string;
  journeySubtitle: string;
  journeySteps: {
    num: string;
    title: string;
    description: string;
    highlight?: string;
    image?: string;
  }[];

  benefitsHeading: string;
  benefitsSubtitle: string;
  benefitsCards: {
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];

  ctaBannerHeading: string;
  ctaBannerSubtext: string;
  ctaBannerButton: string;
}

const DEFAULT_JOURNEY_IMAGES = [
  'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
];

const TRANSFORMATION_DATA: Record<TransformationDomainKey, TransformationContent> = {
  'sap-s4hana': {
    id: 'sap-s4hana',
    tabLabel: 'SAP S/4HANA Transformation',
    categoryTag: 'BUSINESS TRANSFORMATION',
    heroTitle: 'SAP S/4HANA Enterprise Transformation',
    heroSubtitle: 'Transform your business with intelligent, scalable and future-ready SAP solutions.',
    heroImage: '/images/module-heroes/enterprise-erp.webp',
    ctaText: 'Talk to an Expert',

    overviewHeading: 'Transform Your Enterprise',
    overviewParagraph1: "SAP S/4HANA is more than just a system upgrade; it's a strategic transformation that helps you simplify processes, improve efficiency and unlock real-time insights. We help you move to SAP S/4HANA with minimal disruption and maximum value.",
    overviewParagraph2: 'Our Clean Core methodology decouples standard enterprise capabilities from bespoke innovation, ensuring your digital core remains pristine and continuously upgradeable while advanced capabilities thrive independently on the SAP Business Technology Platform.',
    overviewPills: [
      { label: 'Modern Platform', icon: <ShieldCheck className="w-4 h-4 text-[#00A3E0]" /> },
      { label: 'Real-time Insights', icon: <BarChart3 className="w-4 h-4 text-emerald-500" /> },
      { label: 'Future Ready', icon: <Zap className="w-4 h-4 text-amber-500" /> },
    ],

    approachHeading: 'Our S/4HANA Transformation Approach',
    approachCards: [
      {
        title: 'Assessment & Strategy',
        description: 'Analyze your current landscape, identify gaps and create a clear transformation roadmap.',
        bullets: ['System Readiness Audit', 'Custom Code Evaluation', 'Clean Core Architecture Blueprint', 'Target Operating Model'],
        iconColor: 'text-blue-500',
        iconBg: 'bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20',
        icon: <Search className="w-5 h-5 text-blue-500" />
      },
      {
        title: 'Migration & Implementation',
        description: 'Seamless migration to SAP S/4HANA with minimal disruption to your business.',
        bullets: ['Greenfield, Brownfield & Selective', 'Automated Data Cleansing', 'Near-Zero Downtime Cutover', 'Robust Quality Assurance'],
        iconColor: 'text-purple-500',
        iconBg: 'bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20',
        icon: <Workflow className="w-5 h-5 text-purple-500" />
      },
      {
        title: 'Process Optimization',
        description: 'Redesign and streamline processes for better efficiency and performance.',
        bullets: ['SAP Signavio Process Mining', 'Standard Practice Harmonization', 'Cycle Time Elimination', 'Continuous Performance Tracking'],
        iconColor: 'text-teal-500',
        iconBg: 'bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20',
        icon: <TrendingUp className="w-5 h-5 text-teal-500" />
      },
      {
        title: 'Continuous Innovation',
        description: 'Leverage new capabilities and innovations to stay ahead in the digital era.',
        bullets: ['SAP BTP Extension Framework', 'Embedded Enterprise AI', 'Automated Workflow Triggers', 'Ongoing Capability Enablement'],
        iconColor: 'text-amber-500',
        iconBg: 'bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20',
        icon: <Sparkles className="w-5 h-5 text-amber-500" />
      }
    ],

    journeyHeading: 'The Transformation Journey',
    journeySubtitle: 'A structured approach to ensure a smooth and successful transition.',
    journeySteps: [
      {
        num: '01',
        title: 'Discover',
        description: 'Understand your goals, challenges and opportunities.',
        highlight: 'Scoping & Readiness Check'
      },
      {
        num: '02',
        title: 'Plan',
        description: 'Design the right strategy and solution architecture.',
        highlight: 'Target Blueprinting'
      },
      {
        num: '03',
        title: 'Transform',
        description: 'Execute migration, implementation and testing.',
        highlight: 'Cutover & Dual-Run Sync'
      },
      {
        num: '04',
        title: 'Optimize',
        description: 'Drive continuous improvement and innovation.',
        highlight: 'Hypercare & Value Realization'
      }
    ],

    benefitsHeading: 'Key Benefits',
    benefitsSubtitle: 'Achieve more with SAP S/4HANA.',
    benefitsCards: [
      {
        title: 'Faster Business Processes',
        description: 'Reduce cycle times and increase productivity across operations.',
        icon: <Zap className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Real-time Insights',
        description: 'Make data-driven decisions, faster, using live transactional data.',
        icon: <BarChart3 className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Improved Efficiency',
        description: 'Optimize resources and reduce operational overheads seamlessly.',
        icon: <Gauge className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Scalable Architecture',
        description: 'Grow with a flexible and secure platform decoupled from core debt.',
        icon: <Layers className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Better Decision-Making',
        description: 'Gain complete visibility across your enterprise through unified truth.',
        icon: <Target className="w-5 h-5 text-[#00A3E0]" />
      }
    ],

    ctaBannerHeading: 'Ready to transform your business with SAP S/4HANA?',
    ctaBannerSubtext: "Let's build a smarter, more agile and future-ready enterprise together.",
    ctaBannerButton: 'Contact Us'
  },

  'erp': {
    id: 'erp',
    tabLabel: 'ERP Transformation',
    categoryTag: 'SAP PLATINUM PARTNER ECOSYSTEM • RISE & GROW METHODOLOGY',
    heroTitle: 'Next-Generation ERP Transformation',
    heroSubtitle: 'Modernize to an agile, clean-core digital backbone across modern deployment editions with pre-built industry accelerators, zero core modifications, and One Piece Flow delivery.',
    heroImage: '/images/module-heroes/enterprise-erp.webp',
    ctaText: 'Talk to an SAP Expert',

    overviewHeading: 'Modernize to an Autonomous, Clean-Core ERP Architecture',
    overviewParagraph1: 'Legacy on-premise ERP landscapes accumulate unsustainable technical debt, interface fragmentation, and high maintenance costs that restrict market adaptability. Our ERP Transformation practice equips forward-thinking enterprises with a pristine, standardized digital backbone designed for continuous agility and automated innovation.',
    overviewParagraph2: 'By decoupling bespoke extensions onto the SAP Business Technology Platform (BTP) and adopting pre-configured industry best practices, we ensure your digital core remains pristine, continuously upgradeable, and primed for autonomous AI workflows without disrupting day-to-day operations.',
    overviewPills: [
      { label: 'Clean Core Compliance', icon: <ShieldCheck className="w-4 h-4 text-[#00A3E0]" /> },
      { label: 'Fit-to-Standard Workflows', icon: <Target className="w-4 h-4 text-emerald-500" /> },
      { label: 'Automated Release Upgrades', icon: <RefreshCw className="w-4 h-4 text-amber-500" /> },
      { label: 'Embedded Joule & AI Agents', icon: <Sparkles className="w-4 h-4 text-cyan-400" /> },
    ],

    cloudDeploymentOptions: [
      {
        edition: 'SAP S/4HANA Cloud Public Edition',
        badge: 'Standardized SaaS',
        program: 'GROW with SAP',
        tenancy: 'Multi-Tenant Cloud Infrastructure',
        targetAudience: 'Mid-market leaders & rapid scale-ups prioritizing speed & standard processes',
        customizationModel: 'Side-by-side extensibility via SAP BTP (Zero core code modifications)',
        upgradeCadence: 'Continuous automated release upgrades managed directly by SAP',
        deploymentTimeline: 'Rapid Go-Live (4–8 Weeks accelerated Fit-to-Standard delivery)',
        keyStrengths: [
          'Ready-to-run pre-configured industry best practices',
          'Fixed-scope, transparent subscription economics',
          'Zero legacy technical debt & automatic maintenance',
          'Instant access to native SAP AI & analytics updates'
        ],
        accentColor: 'border-sky-400 bg-sky-500/10 text-sky-400'
      },
      {
        edition: 'SAP S/4HANA Cloud Private Edition',
        badge: 'Tailored Enterprise Cloud',
        program: 'RISE with SAP',
        tenancy: 'Dedicated Single-Tenant Hyperscaler (AWS, Azure, Google Cloud)',
        targetAudience: 'Global enterprises with complex legacy customizations & industry specificities',
        customizationModel: 'Full functional scope, custom code refactoring & clean-core governance',
        upgradeCadence: 'Controlled annual upgrade cycles aligned with enterprise roadmaps',
        deploymentTimeline: 'Phased Migration (Brownfield, Greenfield, or Selective Data Transition)',
        keyStrengths: [
          'Seamless conversion path from legacy SAP ECC environments',
          'Dedicated hyperscaler infrastructure with unified enterprise SLA',
          'Support for specialized partner add-ons and industry extensions',
          'Comprehensive business process intelligence via SAP Signavio'
        ],
        accentColor: 'border-cyan-400 bg-cyan-500/10 text-cyan-400'
      }
    ],

    migrationPathways: [
      {
        id: 'greenfield',
        name: 'Greenfield Implementation',
        tag: 'FRESH START',
        summary: 'Complete re-imagination of business processes using pre-configured SAP Best Practices, establishing a pristine, clean digital core with zero inherited baggage.',
        bestFor: 'Organizations looking to eliminate decades of custom code sprawl and adopt unified global standards.',
        deliverables: [
          'Fit-to-Standard Process Workshops',
          'Automated Data Cleansing & Extraction',
          'Clean Core BTP Extension Blueprint',
          'Accelerated Role-Based Enablement'
        ],
        icon: <Sparkles className="w-5 h-5 text-sky-400" />
      },
      {
        id: 'brownfield',
        name: 'Brownfield System Conversion',
        tag: 'CONTINUITY & SPEED',
        summary: 'Direct conversion of your existing SAP ECC 6.0 environment into SAP S/4HANA Cloud, preserving historical transaction records and proven business configurations.',
        bestFor: 'Enterprises prioritizing minimal disruption, rapid technical cutover, and protection of existing process investments.',
        deliverables: [
          'Readiness Check & Code Remediation',
          'Database Conversion to SAP HANA In-Memory',
          'Near-Zero Downtime Dual-Run Cutover',
          'Fiori UX Modernization'
        ],
        icon: <Server className="w-5 h-5 text-cyan-400" />
      },
      {
        id: 'selective',
        name: 'Selective Data Transition',
        tag: 'FLEXIBLE ARCHITECTURE',
        summary: 'A precision hybrid approach that migrates relevant business entities, harmonizes charts of accounts, and leaves behind outdated legacy clutter.',
        bestFor: 'Multi-entity enterprises undergoing divestitures, mergers, acquisitions, or multi-phase regional rollouts.',
        deliverables: [
          'Selective Entity Carve-Out Modeling',
          'Chart of Accounts Harmonization',
          'Phased Geographic Staging',
          'Cross-System Reconciliation'
        ],
        icon: <Workflow className="w-5 h-5 text-indigo-400" />
      }
    ],

    approachHeading: 'Our ERP Transformation Methodology',
    approachCards: [
      {
        title: 'Fit-to-Standard Discovery',
        description: 'Evaluate existing operational flows against standard SAP Best Practices to eliminate costly customization overhead.',
        bullets: ['SAP Best Practice Scoping', 'Process Gap Rationalization', 'Signavio Process Mining', 'Standard Operating Alignment'],
        iconColor: 'text-blue-500',
        iconBg: 'bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20',
        icon: <Compass className="w-5 h-5 text-blue-500" />
      },
      {
        title: 'Clean Core & BTP Architecture',
        description: 'Isolate customizations onto SAP Business Technology Platform (BTP) using event meshes and modern API gateways.',
        bullets: ['Side-by-Side Microservices', 'API-Led Integration Mesh', 'Custom Code Retirement', 'Continuous Upgradability'],
        iconColor: 'text-purple-500',
        iconBg: 'bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20',
        icon: <Layers className="w-5 h-5 text-purple-500" />
      },
      {
        title: 'Embedded AI & Predictive Analytics',
        description: 'Deploy embedded machine learning models, Joule AI assistants, and real-time operational telemetry.',
        bullets: ['SAP Joule Contextual Guidance', 'Automated Matching & Reconciliation', 'Predictive Supply Chain Signals', 'Real-Time Financial Close'],
        iconColor: 'text-teal-500',
        iconBg: 'bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20',
        icon: <Bot className="w-5 h-5 text-teal-500" />
      },
      {
        title: 'Dual-Run Cutover & 24/7 AMS',
        description: 'Orchestrate parallel-run reconciliations, near-zero downtime cutovers, and SLA-backed global hypercare.',
        bullets: ['Automated Data Reconciliation', 'Weekend Technical Cutover', 'Global Hypercare Command Center', 'Continuous Optimization Services'],
        iconColor: 'text-amber-500',
        iconBg: 'bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20',
        icon: <Clock className="w-5 h-5 text-amber-500" />
      }
    ],

    journeyHeading: 'The ERP Transformation Journey',
    journeySubtitle: 'A structured Fit-to-Standard methodology ensuring zero disruption and rapid business value.',
    journeySteps: [
      {
        num: '01',
        title: 'Readiness & Debt Audit',
        description: 'Comprehensive 4–6 week landscape evaluation, custom code audit, and cloud edition recommendation.',
        highlight: 'ECC Debt & Readiness Check',
        image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80'
      },
      {
        num: '02',
        title: 'Fit-to-Standard Blueprint',
        description: 'Interactive workshops mapping business requirements to standard cloud scopes and BTP extensions.',
        highlight: 'Standard Scope Mapping',
        image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80'
      },
      {
        num: '03',
        title: 'Execution & Cutover',
        description: 'Agile sprints, automated data migration, dual-run validation, and near-zero downtime cutover.',
        highlight: 'Dual-Run Sync & Cutover',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80'
      },
      {
        num: '04',
        title: 'Hypercare & Scaling',
        description: '24/7 post-go-live stabilization, ongoing release governance, and continuous value realization.',
        highlight: 'Hypercare & Continuous AMS',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
      }
    ],

    benefitsHeading: 'Enterprise Business Value',
    benefitsSubtitle: 'Tangible operational and financial outcomes delivered by ERP Transformation.',
    benefitsCards: [
      {
        title: 'Rapid Time-to-Value',
        description: 'Accelerate go-live schedules with pre-configured industry templates and standardized workflows.',
        icon: <Zap className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Zero Technical Debt',
        description: 'Maintain a pristine clean core that seamlessly adopts automated release updates without breaking customizations.',
        icon: <ShieldCheck className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Autonomous Financial Close',
        description: 'Automate bank reconciliations, accruals, and intercompany settlements with embedded intelligent agents.',
        icon: <BarChart3 className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Live Operational Telemetry',
        description: 'Achieve end-to-end transparency across supply chains, sales channels, and cost commitments.',
        icon: <Activity className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Predictable Cloud Economics',
        description: 'Transform heavy capital expenditures into flexible, SLA-backed operational subscription models.',
        icon: <Cloud className="w-5 h-5 text-[#00A3E0]" />
      }
    ],

    ctaBannerHeading: 'Ready for Your ERP Transformation?',
    ctaBannerSubtext: "Schedule an architecture evaluation to determine the optimal modernization roadmap for your enterprise.",
    ctaBannerButton: 'Request ERP Transformation Audit'
  },

  'digital': {
    id: 'digital',
    tabLabel: 'Digital Transformation',
    categoryTag: 'ENTERPRISE DIGITAL TRANSFORMATION • BTP & AUTONOMOUS AI ECOSYSTEM',
    heroTitle: 'Enterprise Digital Transformation',
    heroSubtitle: 'Reimagine enterprise operations with autonomous AI agents, cloud-native SAP BTP architectures, and connected edge portals, transforming fragmented workflows into an agile, predictive digital enterprise.',
    heroImage: '/images/module-heroes/business-planning.webp',
    ctaText: 'Talk to a Digital Expert',

    overviewHeading: 'Power the Intelligent Enterprise',
    overviewParagraph1: 'Digital transformation is not merely about adopting technology; it requires reimagining customer experiences, empowering workforce productivity through automation, and building predictive business models.',
    overviewParagraph2: 'Knooviq combines deep SAP enterprise expertise with artificial intelligence, cloud integration, and process intelligence to elevate your business into an autonomous, proactive digital leader in your industry.',
    overviewPills: [
      { label: 'Autonomous Intelligence', icon: <Sparkles className="w-4 h-4 text-[#00A3E0]" /> },
      { label: 'Connected Ecosystem', icon: <Cpu className="w-4 h-4 text-emerald-500" /> },
      { label: 'Agile Innovation', icon: <TrendingUp className="w-4 h-4 text-amber-500" /> },
    ],

    approachHeading: 'Our Digital Transformation Approach',
    approachCards: [
      {
        title: 'Digital Capability Mapping',
        description: 'Identify highest-impact opportunities across customer and employee journeys.',
        bullets: ['Value Stream Identification', 'Friction Point Eradication', 'Capability Prioritization', 'Digital Roadmapping'],
        iconColor: 'text-blue-500',
        iconBg: 'bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20',
        icon: <Compass className="w-5 h-5 text-blue-500" />
      },
      {
        title: 'Ecosystem Connectivity',
        description: 'Unify edge applications, partner networks, and smart devices with the core.',
        bullets: ['Real-Time Event Mesh', 'API Orchestration', 'Partner Portal Integration', 'Data Pipeline Unification'],
        iconColor: 'text-purple-500',
        iconBg: 'bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20',
        icon: <Network className="w-5 h-5 text-purple-500" />
      },
      {
        title: 'Intelligent Automation',
        description: 'Embed artificial intelligence into standard decision workflows and approvals.',
        bullets: ['Cognitive Document Processing', 'Autonomous Reconciliation', 'Predictive Supply Signals', 'Conversational AI'],
        iconColor: 'text-teal-500',
        iconBg: 'bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20',
        icon: <Cpu className="w-5 h-5 text-teal-500" />
      },
      {
        title: 'Continuous Capability Scaling',
        description: 'Establish agile governance to roll out new innovations across business units.',
        bullets: ['Innovation Sandboxing', 'Rapid Prototyping', 'Change Leadership', 'Continuous Value Realization'],
        iconColor: 'text-amber-500',
        iconBg: 'bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20',
        icon: <Rocket className="w-5 h-5 text-amber-500" />
      }
    ],

    journeyHeading: 'The Digital Transformation Journey',
    journeySubtitle: 'A structured approach to ensure a smooth and successful transition.',
    journeySteps: [
      {
        num: '01',
        title: 'Discover',
        description: 'Define digital ambition, high-value use cases, and operating goals.',
        highlight: 'Ambition & Visioning'
      },
      {
        num: '02',
        title: 'Plan',
        description: 'Architect integrated digital foundation connecting core and edge.',
        highlight: 'Digital Architecture'
      },
      {
        num: '03',
        title: 'Transform',
        description: 'Deploy AI agents, automated workflows, and connected portals.',
        highlight: 'Intelligent Rollout'
      },
      {
        num: '04',
        title: 'Optimize',
        description: 'Scale digital maturity across global operational footprints.',
        highlight: 'Autonomous Growth'
      }
    ],

    benefitsHeading: 'Key Benefits',
    benefitsSubtitle: 'Achieve more with Intelligent Digital Operations.',
    benefitsCards: [
      {
        title: 'Autonomous Workflows',
        description: 'Automate high-volume decision cycles with embedded enterprise AI.',
        icon: <Bot className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Predictive Market Agility',
        description: 'Anticipate demand shifts through connected live data streams.',
        icon: <TrendingUp className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Frictionless Experience',
        description: 'Deliver modern, unified digital touchpoints for customers and vendors.',
        icon: <Users className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Democratized Intelligence',
        description: 'Provide self-service analytics and actionable insights to every role.',
        icon: <BarChart3 className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Accelerated Time-to-Market',
        description: 'Launch digital capabilities and service offerings with rapid turnaround.',
        icon: <Rocket className="w-5 h-5 text-[#00A3E0]" />
      }
    ],

    ctaBannerHeading: 'Ready to build your intelligent digital enterprise?',
    ctaBannerSubtext: "Let's innovate together with AI, connected data, and agile cloud platforms.",
    ctaBannerButton: 'Contact Us'
  },

  'rise': {
    id: 'rise',
    tabLabel: 'RISE with SAP',
    categoryTag: 'SAP PLATINUM PARTNER ECOSYSTEM • BUSINESS TRANSFORMATION AS A SERVICE',
    heroTitle: 'RISE with SAP Transformation',
    heroSubtitle: 'A comprehensive, single-contract journey to the intelligent cloud, combining SAP S/4HANA Cloud, enterprise hyperscaler infrastructure, business process intelligence, and 24/7 managed services under one unified SLA.',
    heroImage: '/images/module-heroes/cloud-infrastructure.webp',
    ctaText: 'Talk to a RISE Expert',

    overviewHeading: 'Accelerate Cloud Agility with RISE',
    overviewParagraph1: 'RISE with SAP brings together everything your organization needs to transform business operations: cloud ERP software, hyperscaler infrastructure, business process intelligence, and technical managed services under one unified contract.',
    overviewParagraph2: 'Knooviq serves as your strategic transformation partner, orchestrating clean-core architectural advisory, database migration, side-by-side BTP extensions, and 24x7 enterprise governance to maximize your return on cloud investment.',
    overviewPills: [
      { label: 'One Unified Contract', icon: <Globe className="w-4 h-4 text-[#00A3E0]" /> },
      { label: 'Enterprise Cloud SLA', icon: <ShieldCheck className="w-4 h-4 text-emerald-500" /> },
      { label: 'Clean Core BTP', icon: <Layers className="w-4 h-4 text-amber-500" /> },
    ],

    approachHeading: 'Our RISE with SAP Transformation Approach',
    approachCards: [
      {
        title: 'RISE Readiness & Scoping',
        description: 'Evaluate technical landscape, hyperscaler options, and licensing structures.',
        bullets: ['Cloud TCO Modeling', 'Hyperscaler Alignment', 'Custom Code Readiness', 'Target Operating Model'],
        iconColor: 'text-blue-500',
        iconBg: 'bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20',
        icon: <Search className="w-5 h-5 text-blue-500" />
      },
      {
        title: 'Clean Core Conversion',
        description: 'Execute technical migration with rigorous clean-core governance.',
        bullets: ['Database & System Cutover', 'Data Volume Management', 'Standard Best Practices', 'Secure Cloud Architecture'],
        iconColor: 'text-purple-500',
        iconBg: 'bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20',
        icon: <ShieldCheck className="w-5 h-5 text-purple-500" />
      },
      {
        title: 'BTP Side-by-Side Innovation',
        description: 'Decouple customizations into cloud services maintaining core purity.',
        bullets: ['BTP Extension Deployment', 'Event-Mesh Integration', 'Custom Code Extraction', 'Continuous Compliance'],
        iconColor: 'text-teal-500',
        iconBg: 'bg-teal-50 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/20',
        icon: <Boxes className="w-5 h-5 text-teal-500" />
      },
      {
        title: 'Continuous Cloud Value',
        description: 'Manage 24x7 operations, process health monitoring, and release updates.',
        bullets: ['Signavio Process Mining', 'Quarterly Update Governance', 'Continuous Optimization', '24x7 Enterprise Support'],
        iconColor: 'text-amber-500',
        iconBg: 'bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20',
        icon: <Cloud className="w-5 h-5 text-amber-500" />
      }
    ],

    journeyHeading: 'The RISE Transformation Journey',
    journeySubtitle: 'A structured approach to ensure a smooth and successful transition.',
    journeySteps: [
      {
        num: '01',
        title: 'Discover',
        description: 'Align business strategy, hyperscaler selection, and cloud roadmap.',
        highlight: 'Strategy & Sizing'
      },
      {
        num: '02',
        title: 'Plan',
        description: 'Architect clean core conversion and cloud data strategy.',
        highlight: 'Architecture Blueprint'
      },
      {
        num: '03',
        title: 'Transform',
        description: 'Seamless migration to S/4HANA Cloud with near-zero outage.',
        highlight: 'Conversion & Cutover'
      },
      {
        num: '04',
        title: 'Optimize',
        description: 'Continuous process intelligence and BTP feature expansion.',
        highlight: 'Continuous Value'
      }
    ],

    benefitsHeading: 'Key Benefits',
    benefitsSubtitle: 'Achieve more with RISE with SAP.',
    benefitsCards: [
      {
        title: 'Simplified Cloud Governance',
        description: 'Single contract covering software, hyperscaler, and support SLA.',
        icon: <FileText className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Guaranteed Availability',
        description: 'Enterprise-grade uptime backed directly by SAP and cloud leaders.',
        icon: <ShieldCheck className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Process Intelligence',
        description: 'Identify operational bottlenecks in real time with SAP Signavio.',
        icon: <Activity className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Pristine Clean Core',
        description: 'Eliminate technical debt and maintain continuous upgradeability.',
        icon: <Layers className="w-5 h-5 text-[#00A3E0]" />
      },
      {
        title: 'Predictable Cloud Economics',
        description: 'Transform high capital expenditures into scalable operational costs.',
        icon: <Cloud className="w-5 h-5 text-[#00A3E0]" />
      }
    ],

    ctaBannerHeading: 'Ready to begin your RISE with SAP journey?',
    ctaBannerSubtext: "Let's architect your seamless transition to the cloud with Knooviq advisory.",
    ctaBannerButton: 'Contact Us'
  }
};


export const SapS4HanaPage: React.FC<SapS4HanaPageProps> = ({
  onOpenContact,
  initialTab = 'sap-s4hana'
}) => {
  const [searchParams] = useSearchParams();

  // Resolve active domain from searchParams, initialTab, or default to sap-s4hana
  const getInitialDomain = (): TransformationDomainKey => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['sap-s4hana', 'erp', 'digital', 'rise'].includes(tabParam)) {
      return tabParam as TransformationDomainKey;
    }
    if (initialTab === 'rise') return 'rise';
    if (initialTab === 'erp') return 'erp';
    if (initialTab === 'digital') return 'digital';
    return 'sap-s4hana';
  };

  const [activeDomain, setActiveDomain] = useState<TransformationDomainKey>(getInitialDomain());
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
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

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['sap-s4hana', 'erp', 'digital', 'rise'].includes(tabParam)) {
      setActiveDomain(tabParam as TransformationDomainKey);
    } else if (initialTab && ['sap-s4hana', 'erp', 'digital', 'rise'].includes(initialTab)) {
      setActiveDomain(initialTab as TransformationDomainKey);
    } else {
      setActiveDomain('sap-s4hana');
    }
  }, [searchParams, initialTab]);

  useEffect(() => {
    document.title = `${TRANSFORMATION_DATA[activeDomain].heroTitle} | Knooviq Enterprise Solutions`;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeDomain]);

  const currentData = TRANSFORMATION_DATA[activeDomain];

  // Headline rendering with brand accent matching SAP Fiori style
  const renderHeroHeadline = () => {
    switch (activeDomain) {
      case 'sap-s4hana':
        return (
          <>
            SAP S/4HANA <br />
            <span className="text-[#00A3E0]">Enterprise Transformation</span>
          </>
        );
      case 'erp':
        return (
          <>
            Next-Generation <br />
            <span className="text-[#00A3E0]">ERP Transformation</span>
          </>
        );
      case 'digital':
        return (
          <>
            Intelligent Clean-Core <br />
            <span className="text-[#00A3E0]">Digital Transformation</span>
          </>
        );
      case 'rise':
        return (
          <>
            Modernize with Speed: <br />
            <span className="text-[#00A3E0]">RISE with SAP Transformation</span>
          </>
        );
      default:
        return currentData.heroTitle;
    }
  };

  // Dynamic mobile background focal point so the key subject is clearly visible behind mobile text
  const getMobileHeroPosition = () => {
    switch (activeDomain) {
      case 'erp':
        return 'object-[85%_center]';
      case 'rise':
        return 'object-[58%_center]';
      case 'digital':
        return 'object-[45%_center]';
      case 'sap-s4hana':
      default:
        return 'object-[65%_center]';
    }
  };

  // Enterprise trust indicators matching SAP Fiori reference
  const domainTrustIndicators: Record<TransformationDomainKey, { icon: React.ReactNode; label: string; textClass: string }[]> = {
    'sap-s4hana': [
      { icon: <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />, label: '100% Clean Core Ready', textClass: 'text-blue-200' },
      { icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />, label: 'Near-Zero Downtime', textClass: 'text-emerald-200' },
      { icon: <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />, label: 'Universal Journal In-Memory', textClass: 'text-sky-200' },
    ],
    'erp': [
      { icon: <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />, label: 'Up to 40% Lower TCO', textClass: 'text-blue-200' },
      { icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />, label: 'Zero Legacy ABAP Debt', textClass: 'text-emerald-200' },
      { icon: <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />, label: 'Fit-to-Standard Best Practices', textClass: 'text-sky-200' },
    ],
    'digital': [
      { icon: <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />, label: 'Event-Driven SAP Mesh', textClass: 'text-blue-200' },
      { icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />, label: 'Autonomous Process AI', textClass: 'text-emerald-200' },
      { icon: <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />, label: 'Decoupled BTP Cloud Core', textClass: 'text-sky-200' },
    ],
    'rise': [
      { icon: <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />, label: 'Single Cloud SLA Contract', textClass: 'text-blue-200' },
      { icon: <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />, label: 'SAP Signavio Process Mining', textClass: 'text-emerald-200' },
      { icon: <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />, label: 'Dedicated Hyperscaler HA', textClass: 'text-sky-200' },
    ],
  };

  return (
    <div className="transformation-typography font-sora min-h-screen bg-[#F8FAFC] dark:bg-[#070E1C] text-slate-900 dark:text-slate-100 transition-colors duration-300">

      {/* =========================================================================
          SECTION 1: HERO (DESKTOP FULL-SCREEN BACKGROUND, MOBILE SHOWCASE CARD)
          ========================================================================= */}
      <section className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex items-center pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 overflow-hidden bg-black text-white">

        {/* Desktop-Only Full-Bleed 16:9 Background Image (Zero changes to desktop) */}
        <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
          <img
            src={currentData.heroImage || '/images/module-heroes/enterprise-erp.webp'}
            alt={currentData.heroTitle}
            className={`w-full h-full object-cover select-none brightness-105 contrast-[1.02] ${
              activeDomain === 'rise' 
                ? 'object-[right_top] lg:object-[right_top]' 
                : 'object-right lg:object-[center_25%]'
            }`}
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

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-mono font-bold uppercase tracking-wider text-[#00A3E0] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <Sparkles className="w-3.5 h-3.5 text-[#00A3E0]" />
                <span>{currentData.categoryTag}</span>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.12] drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]"
            >
              {renderHeroHeadline()}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-200 leading-relaxed font-normal max-w-2xl pt-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
            >
              {currentData.heroSubtitle}
            </motion.p>

            {/* Enterprise Trust Indicators */}
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="pt-1 flex flex-wrap items-center gap-3">
              {domainTrustIndicators[activeDomain].map((indicator, idx) => (
                <div key={idx} className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-white/15 text-xs font-mono font-bold ${indicator.textClass} shadow-lg`}>
                  {indicator.icon}
                  <span>{indicator.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Mobile-Only Showcase Card (Hidden on Desktop, Visible on Phone/Tablet) */}
            <div className="lg:hidden relative flex items-center justify-center pt-4 w-full">
              <div className="relative z-10 w-full max-w-[360px] xs:max-w-[400px] sm:max-w-[480px] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(0,112,192,0.2)] border border-slate-200/20 dark:border-cyan-500/30 bg-[#0B1528] dark:bg-[#071324] enterprise-showcase-card">
                <img
                  src={currentData.heroImage || '/images/module-heroes/enterprise-erp.webp'}
                  alt={currentData.heroTitle}
                  className="w-full h-auto object-contain block rounded-2xl sm:rounded-3xl enterprise-showcase-img"
                  loading="eager"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FULL WIDTH MAIN CONTENT SECTIONS (Spacious & Clean, Zero Cramping)
          ========================================================================= */}
      <div id="transformation-content-body" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-20">

        {activeDomain === 'erp' ? (
          /* =========================================================================
             Knooviq Industries Pvt Ltd-ALIGNED ENTERPRISE FORMAT FOR ERP TRANSFORMATION
             ========================================================================= */
          <>

            {/* 2. THE ENTERPRISE ADVANTAGE (4 Pillars) */}
            <section className="space-y-6">
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 mb-2">
                      <Award className="w-3.5 h-3.5 text-[#00A3E0]" />
                      <span>ENTERPRISE ADVISORY & GOVERNANCE</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                      The Enterprise Advantage: Discipline, Scale & Speed
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                    Measurable business outcomes, governance rigor, and certified SAP Platinum-level expertise delivered at speed.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00A3E0] flex items-center justify-center mb-5">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0A1931] dark:text-white mb-2">
                    Proven SAP Domain Depth
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Deep vertical experience across Manufacturing, Retail, Chemicals, Life Sciences, and Consumer Goods refined across enterprise transformations.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-5">
                    <Globe className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0A1931] dark:text-white mb-2">
                    Global Delivery Model
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Seamless onsite leadership paired with dedicated offshore center delivery ensuring cost efficiency, speed, and 24/7 global execution.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0A1931] dark:text-white mb-2">
                    Accelerated Implementations
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Pre-configured industry accelerators and the One Piece Flow methodology compress deployment cycles by up to 40% without compromising quality.
                  </p>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-500 flex items-center justify-center mb-5">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0A1931] dark:text-white mb-2">
                    Governance & Quality Control
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Structured PMO, risk management protocols, clean core compliance checks, and senior principal oversight on every engagement.
                  </p>
                </div>
              </div>
            </section>

            {/* 3. THE SIGNATURE Knooviq Industries Pvt Ltd SPLIT: "WHAT WE DELIVER" vs "KEY OUTCOMES" */}
            <section className="space-y-8">
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 border border-sky-500/20 mb-2">
                      <Layers className="w-3.5 h-3.5 text-sky-500" />
                      <span>CORE SERVICE ARCHITECTURE</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                      What We Deliver vs. Key Business Outcomes
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                    From strategic cloud advisory to post-go-live managed services, aligning engineering rigor with measurable business ROI.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Left Column: What We Deliver */}
                <div className="bg-white dark:bg-[#0B1528] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8 sm:p-10 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#00A3E0]/10 text-[#00A3E0] border border-[#00A3E0]/20">
                        CAPABILITY PORTFOLIO
                      </span>
                      <Workflow className="w-5 h-5 text-[#00A3E0]" />
                    </div>

                    <h3 className="text-2xl font-black text-[#0A1931] dark:text-white mb-2">
                      What We Deliver
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      Complete lifecycle capabilities covering every technical and functional phase of your ERP transformation:
                    </p>

                    <div className="space-y-4">
                      {[
                        { title: 'Hyperscaler Multi-Cloud Infrastructure', desc: 'Deploying SAP on AWS, Microsoft Azure, or GCP with high availability, automated backup, and strict SLA commitments.' },
                        { title: 'Public & Private Cloud S/4HANA Deployments', desc: 'Accelerated implementation of GROW with SAP (Public SaaS) and enterprise-tailored RISE with SAP (Private Cloud).' },
                        { title: 'Greenfield, Brownfield & Selective Migration', desc: 'Tailored transition roadmaps ensuring clean data cutover, code remediation, and zero historical data loss.' },
                        { title: 'Clean Core Strategy & SAP BTP Extensions', desc: 'Decoupling custom business logic to SAP Business Technology Platform to ensure zero modifications to standard code.' },
                        { title: 'Full Cross-Functional Module Localization', desc: 'Comprehensive module configuration across FI, CO, MM, SD, PP, WM, QM, PM with statutory tax and e-invoicing compliance.' },
                        { title: 'Process Mining & Signavio Intelligence', desc: 'Automated operational process discovery, bottleneck diagnostics, and continuous workflow optimization.' },
                        { title: 'Custom ABAP Code Remediation', desc: 'Comprehensive code audit, custom code retirement, and modernization into cloud-ready RESTful APIs.' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/50 dark:border-white/5">
                          <CheckCircle2 className="w-4 h-4 text-[#00A3E0] shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Key Outcomes */}
                <div className="bg-white dark:bg-[#0B1528] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8 sm:p-10 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        MEASURABLE IMPACT
                      </span>
                      <Target className="w-5 h-5 text-emerald-500" />
                    </div>

                    <h3 className="text-2xl font-black text-[#0A1931] dark:text-white mb-2">
                      Key Business Outcomes
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      Tangible operational outcomes delivered with speed, predictability, and sustained return on investment:
                    </p>

                    <div className="space-y-4">
                      {[
                        { title: 'Up to 40% Faster Go-Live Timelines', desc: 'Accelerated implementation cycles driven by pre-configured industry accelerators and the Knooviq Industries Pvt Ltd One Piece Flow methodology.' },
                        { title: 'Predictable, Optimized Cloud TCO', desc: 'Single transparent subscription economics eliminating surprise infrastructure costs and expensive hardware refreshes.' },
                        { title: 'Continuous Automated Innovation', desc: 'Direct, zero-disruption access to bi-annual SAP innovations without protracted regression testing cycles.' },
                        { title: 'Sub-Second Real-Time Analytics', desc: 'Instant enterprise-wide operational and financial insights powered by in-memory SAP HANA and embedded Joule AI.' },
                        { title: '100% Clean Core Agility', desc: 'Zero technical debt accumulation, ensuring the core remains pristine and ready for ongoing cloud innovations.' },
                        { title: 'Near-Zero Downtime Business Continuity', desc: 'Rigorous parallel-run reconciliations and high-fidelity cutover dry runs protecting critical factory and commercial operations.' },
                        { title: 'Comprehensive Regulatory Compliance', desc: 'Audit-ready segregation of duties (SOD), localized statutory ledgers, and automated e-way bill / GST integrations.' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/50 dark:border-white/5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* 4. CLOUD DEPLOYMENT TOPOLOGY: PUBLIC (GROW) vs PRIVATE (RISE) */}
            {currentData.cloudDeploymentOptions && currentData.cloudDeploymentOptions.length > 0 && (
              <section className="space-y-8">
                <div>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 mb-2">
                        <Cloud className="w-3.5 h-3.5 text-[#00A3E0]" />
                        <span>DEPLOYMENT TOPOLOGY</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                        ERP Deployment Architecture: Public vs. Private Edition
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                      Evaluating multi-tenant velocity against dedicated single-tenant hyperscaler control to match your compliance and architectural needs.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {currentData.cloudDeploymentOptions.map((opt, idx) => (
                    <div
                      key={idx}
                      className="relative bg-white dark:bg-[#0B1528] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8 sm:p-9 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                    >
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#00A3E0]/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:from-[#00A3E0]/20 transition-all duration-500" />

                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#0A1931] text-white dark:bg-[#0070C0] dark:text-white shadow-xs">
                            <span>{opt.program}</span>
                          </div>
                          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${opt.accentColor}`}>
                            {opt.badge}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-black text-[#0A1931] dark:text-white mb-2 leading-tight">
                          {opt.edition}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                          {opt.targetAudience}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 text-xs">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Infrastructure Tenancy</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{opt.tenancy}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Upgrade Cadence</span>
                            <span className="font-semibold text-slate-800 dark:text-slate-200">{opt.upgradeCadence}</span>
                          </div>
                          <div className="sm:col-span-2 pt-2 border-t border-slate-200/50 dark:border-white/5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Extensibility Framework</span>
                            <span className="font-medium text-slate-700 dark:text-slate-300">{opt.customizationModel}</span>
                          </div>
                        </div>

                        <div className="space-y-3 mb-6">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A1931] dark:text-slate-200">
                            Strategic Architectural Advantages
                          </h4>
                          <ul className="space-y-2.5">
                            {opt.keyStrengths.map((strength, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{strength}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between text-xs">
                        <span className="text-slate-500 dark:text-slate-400 font-medium">Implementation Profile:</span>
                        <span className="font-bold text-[#00A3E0]">{opt.deploymentTimeline}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 5. STRATEGIC MIGRATION PATHWAYS (Greenfield, Brownfield, Selective) */}
            {currentData.migrationPathways && currentData.migrationPathways.length > 0 && (
              <section className="space-y-8">
                <div>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-2">
                        <Workflow className="w-3.5 h-3.5 text-emerald-500" />
                        <span>TRANSITION METHODOLOGIES</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                        Strategic SAP S/4HANA Migration Pathways
                      </h2>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                      Tailoring your technical journey between complete clean-slate innovation, legacy investment protection, or selective modular carve-outs.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {currentData.migrationPathways.map((pathway, idx) => (
                    <div
                      key={idx}
                      className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                            {pathway.tag}
                          </span>
                          <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/10 flex items-center justify-center">
                            {pathway.icon}
                          </div>
                        </div>

                        <h3 className="text-lg font-black text-[#0A1931] dark:text-white mb-2 leading-snug">
                          {pathway.name}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                          {pathway.summary}
                        </p>

                        <div className="p-3.5 rounded-xl bg-sky-50/70 dark:bg-sky-500/5 border border-sky-200/60 dark:border-sky-500/10 mb-5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 block mb-1">
                            Ideal Fitment:
                          </span>
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                            {pathway.bestFor}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-white/10">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2.5">
                          Key Deliverables
                        </span>
                        <div className="space-y-2">
                          {pathway.deliverables.map((item, dIdx) => (
                            <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0] shrink-0" />
                              <span className="truncate font-medium">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 6. THE GLOBAL HYBRID DELIVERY MODEL (The 3 Pillars) */}
            <section className="space-y-8">
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 mb-2">
                      <Globe className="w-3.5 h-3.5 text-[#00A3E0]" />
                      <span>DELIVERY ORCHESTRATION</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                      The Global Hybrid Delivery Model
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                    Onsite + offshore delivery model ensuring cost efficiency, speed, governance, and 24/7 business continuity.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sky-50 dark:bg-sky-500/10 text-[#00A3E0] flex items-center justify-center mb-5">
                      <Users className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                      STRATEGIC GOVERNANCE
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-2">
                      Onsite Engagement
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Business analysts, solution architects, and project managers embedded directly at client headquarters for executive steering, change enablement, and organizational alignment.
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-slate-100 dark:border-white/10 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300">Program PMO</span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300">Change Management</span>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-5">
                      <Cpu className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                      ENGINEERING SCALE
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-2">
                      Offshore Delivery Centers
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Cost-effective centers of excellence in India executing rapid configuration, ABAP Cloud refactoring, unit testing, automated cutovers, and interface integrations.
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-slate-100 dark:border-white/10 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">Rapid Configuration</span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">ABAP Cloud Labs</span>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
                      <Clock className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300">
                      POST-GO-LIVE HYPERCARE
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-2">
                      24/7 MAXCare Managed Services
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      Round-the-clock application management, Basis & hyperscaler administration, proactive telemetry, and continuous improvement backed by binding enterprise SLAs.
                    </p>
                  </div>
                  <div className="pt-4 mt-6 border-t border-slate-100 dark:border-white/10 flex flex-wrap gap-2">
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300">SLA-Driven AMS</span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300">Continuous Support</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. Knooviq Industries Pvt Ltd ONE PIECE FLOW METHODOLOGY (5-Stage Visual Workflow) */}
            <section className="bg-white dark:bg-[#0B1528] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8 sm:p-12 shadow-sm space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-cyan-500 bg-cyan-500/10 border border-cyan-500/20 mb-2">
                  <Workflow className="w-3.5 h-3.5" />
                  <span>PROPRIETARY DELIVERY METHODOLOGY</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                  Knooviq Industries Pvt Ltd One Piece Flow Framework
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mt-1">
                  A transformation-led delivery framework engineered to compress time-to-value, eliminate operational disruption, and enforce clean core standards.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { step: '01', title: 'Readiness Diagnostic', desc: 'SAP Readiness Check, Signavio process mining, TCO analysis, and landscape simplification.' },
                  { step: '02', title: 'Fit-to-Standard', desc: 'Scoping standard SAP Best Practices and defining side-by-side BTP extension boundaries.' },
                  { step: '03', title: 'Code Remediation', desc: 'ABAP Cloud refactoring, automated data cleansing, and API integration development.' },
                  { step: '04', title: 'Dual-Run Cutover', desc: 'Parallel-run reconciliation, high-fidelity rehearsal, and near-zero downtime cutover.' },
                  { step: '05', title: 'MAXCare Evolution', desc: '24/7 SLA-backed hypercare, continuous feature activation, and embedded AI enablement.' }
                ].map((phase, idx) => (
                  <div key={idx} className="relative p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 flex flex-col justify-between">
                    <div>
                      <span className="text-2xl font-black text-[#00A3E0]/40 dark:text-cyan-400/30 block mb-2 font-mono">
                        {phase.step}
                      </span>
                      <h3 className="text-sm font-extrabold text-[#0A1931] dark:text-white mb-1.5 leading-snug">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {phase.desc}
                      </p>
                    </div>
                    <div className="pt-3 mt-4 border-t border-slate-200/50 dark:border-white/5 flex items-center justify-between text-[10px] font-mono font-semibold text-slate-400">
                      <span>PHASE {phase.step}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. REAL ENTERPRISE CASE STUDIES (Knooviq Industries Pvt Ltd Benchmark) */}
            <section className="space-y-8">
              <div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/20 mb-2">
                      <Award className="w-3.5 h-3.5" />
                      <span>PROVEN CLIENT RESULTS</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                      Real Results from Real Enterprises
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
                    Verified transformation milestones achieved across diversified industries and geographies.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-sky-50 dark:bg-sky-500/10 text-[#00A3E0]">
                      REAL ESTATE & INFRASTRUCTURE
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-1">
                      Adarsh Developers
                    </h3>
                    <p className="text-xs font-semibold text-[#00A3E0] mb-3">
                      S/4HANA Private Cloud Implementation
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      Rapid greenfield deployment uniting commercial leasing, project budgeting, and contracting under a unified real-time ledger.
                    </p>
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/60 dark:border-emerald-500/20 mb-4">
                      <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block">KEY MILESTONE</span>
                      <span className="text-base font-black text-emerald-700 dark:text-emerald-300">Go-Live in Record 23 Days</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenContact('Case Study - Adarsh Developers')}
                    className="text-xs font-bold text-[#00A3E0] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Transformation Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400">
                      FOOD & BEVERAGES / DISTRIBUTION
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-1">
                      Anjani Beverages
                    </h3>
                    <p className="text-xs font-semibold text-[#00A3E0] mb-3">
                      RISE with SAP Cloud Transformation
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      End-to-end multi-currency, multi-entity migration connecting manufacturing plants, warehousing hubs, and secondary distribution fleets.
                    </p>
                    <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-500/10 border border-purple-200/60 dark:border-purple-500/20 mb-4">
                      <span className="text-[10px] uppercase font-bold text-purple-600 dark:text-purple-400 block">KEY MILESTONE</span>
                      <span className="text-base font-black text-purple-700 dark:text-purple-300">Multi-Country Rollout Across Africa</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenContact('Case Study - Anjani Beverages')}
                    className="text-xs font-bold text-[#00A3E0] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Transformation Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-white dark:bg-[#0B1528] rounded-2xl border border-slate-200/80 dark:border-white/10 p-7 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-teal-50 dark:bg-teal-500/10 text-teal-600 dark:text-teal-400">
                      PRECISION MANUFACTURING
                    </span>
                    <h3 className="text-xl font-black text-[#0A1931] dark:text-white mt-3 mb-1">
                      Global Industrial Manufacturer
                    </h3>
                    <p className="text-xs font-semibold text-[#00A3E0] mb-3">
                      S/4HANA Greenfield Clean Core
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      Replacement of heavily customized legacy ERP with Clean Core S/4HANA Cloud, automated shop-floor MES integration, and MRP Live.
                    </p>
                    <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-500/10 border border-teal-200/60 dark:border-teal-500/20 mb-4">
                      <span className="text-[10px] uppercase font-bold text-teal-600 dark:text-teal-400 block">KEY MILESTONE</span>
                      <span className="text-base font-black text-teal-700 dark:text-teal-300">40% Reduction in Month-End Close</span>
                    </div>
                  </div>
                  <button
                    onClick={() => onOpenContact('Case Study - Global Manufacturer')}
                    className="text-xs font-bold text-[#00A3E0] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Transformation Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* 10. FREQUENTLY ASKED QUESTIONS (Knooviq Industries Pvt Ltd FAQ Accordion) */}
            <section className="bg-white dark:bg-[#0B1528] rounded-3xl border border-slate-200/80 dark:border-white/10 p-8 sm:p-12 shadow-sm space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#00A3E0] bg-[#00A3E0]/10 border border-[#00A3E0]/20 mb-2">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>ENTERPRISE ADVISORY FAQ</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0A1931] dark:text-white tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mt-1">
                  Key architectural and operational questions regarding ERP Transformation, RISE, and GROW implementations.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    q: 'What is the primary difference between RISE with SAP and GROW with SAP?',
                    a: 'GROW with SAP is tailored for high-growth mid-market organizations deploying SAP S/4HANA Cloud Public Edition (multi-tenant SaaS) utilizing standard pre-configured best practices and rapid implementation timelines. RISE with SAP is designed for larger enterprises with complex legacy customizations requiring SAP S/4HANA Cloud Private Edition on dedicated hyperscaler cloud infrastructure (AWS, Azure, GCP) with comprehensive business process intelligence via SAP Signavio.'
                  },
                  {
                    q: 'How long does an ERP Transformation implementation typically take?',
                    a: 'Utilizing our One Piece Flow delivery framework and pre-built industry accelerators, focused SAP S/4HANA Cloud Public Edition implementations can achieve go-live in 4 to 8 weeks. Larger enterprise rollouts and complex ECC brownfield conversions under RISE with SAP typically range from 3 to 9 months depending on scope, data volumes, and multi-country rollouts.'
                  },
                  {
                    q: 'Can our existing SAP ECC 6.0 system be directly converted without data loss?',
                    a: 'Yes. Through our Brownfield System Conversion and Selective Data Transition methodologies, we execute 1-to-1 database conversion to SAP HANA in-memory architecture while preserving historical transaction records, master data, and proven configurations. High-fidelity dry runs and parallel testing ensure near-zero cutover downtime.'
                  },
                  {
                    q: 'What is MAXCare Managed Services (AMS) and what does it include?',
                    a: 'MAXCare is our comprehensive SAP Application Management Services offering. It provides 24/7 SLA-driven functional and technical support, Basis administration, proactive cloud infrastructure monitoring, automated security patch testing, and continuous improvement advisory to ensure peak performance post-go-live.'
                  },
                  {
                    q: 'How does Clean Core compliance prevent future upgrade disruptions?',
                    a: 'Clean Core enforces decoupling all custom ABAP code and bespoke application logic from the underlying ERP kernel onto the SAP Business Technology Platform (BTP). Because the digital core remains untouched, SAP automated bi-annual release upgrades occur seamlessly without broken customizations or expensive re-testing.'
                  }
                ].map((faq, idx) => {
                  const isOpen = expandedFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200/70 dark:border-white/10 overflow-hidden transition-all bg-slate-50/50 dark:bg-white/[0.02]"
                    >
                      <button
                        onClick={() => setExpandedFaq(isOpen ? null : idx)}
                        className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-white/[0.04] transition-colors"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#0A1931] dark:text-white">
                          {faq.q}
                        </span>
                        <span className="p-1 rounded-lg bg-slate-200/60 dark:bg-white/10 text-slate-700 dark:text-slate-300 shrink-0">
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-white/5 pt-4">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        ) : activeDomain === 'digital' ? (
          /* =========================================================================
             Knooviq Industries Pvt Ltd-ALIGNED ENTERPRISE FORMAT FOR DIGITAL TRANSFORMATION
             ========================================================================= */
          <DigitalTransformationView onOpenContact={onOpenContact} />
        ) : activeDomain === 'rise' ? (
          /* =========================================================================
             Knooviq Industries Pvt Ltd-ALIGNED ENTERPRISE FORMAT FOR RISE WITH SAP
             ========================================================================= */
          <RiseWithSapView onOpenContact={onOpenContact} />
        ) : (
          /* =========================================================================
             Knooviq Industries Pvt Ltd-ALIGNED ENTERPRISE FORMAT FOR SAP S/4HANA TRANSFORMATION
             ========================================================================= */
          <SapS4HanaView onOpenContact={onOpenContact} />
        )}

      </div>

    </div>
  );
};

export default SapS4HanaPage;
