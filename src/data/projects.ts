export type ProjectFilterCategory = 'all' | 'implemented' | 'research' | 'concept';

export interface ProjectStat {
  value: number;
  label: string;
}

export interface ProjectScreenshot {
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  approach: string[];
  limitations: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectFilterCategory, 'all'>;
  status: string;
  featured?: boolean;
  description: string;
  bullets?: string[];
  tags: string[];
  disclaimer?: string;
  externalUrl?: string;
  externalLabel?: string;
  githubUrl?: string;
  stats?: {
    items: ProjectStat[];
    footnote: string;
  };
  screenshots?: ProjectScreenshot[];
  caseStudy?: ProjectCaseStudy;
  previewKind:
    | 'netsaviour'
    | 'bugnivo'
    | 'notes'
    | 'aegis'
    | 'servicewatch'
    | 'phishlens'
    | 'recoveryready';
}

export const PROJECT_FILTERS: { id: ProjectFilterCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'implemented', label: 'Implemented' },
  { id: 'research', label: 'Research in progress' },
  { id: 'concept', label: 'Proposed concepts' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'netsaviour-x',
    title: 'NETSAVIOUR X',
    subtitle: 'Explainable Campus Network Investigation & Recovery Simulator',
    category: 'implemented',
    status: 'Implemented academic prototype',
    featured: true,
    description:
      'Network operators must distinguish expected usage spikes, suspicious behavior and genuine faults. NetSaviour X brings network topology, event-aware assessment, machine learning and virtual recovery into a single offline research workspace.',
    bullets: [
      'Explainable ML inference and network health evidence',
      'Incident review, root-cause investigation and service prioritization',
      'Administrator-approved digital-twin recovery',
      'Offline accounts, role checks and durable records',
    ],
    tags: ['Python', 'FastAPI', 'React', 'SQLite', 'Scikit-learn'],
    githubUrl: 'https://github.com/ChAlyan1122/NETSAVIOUR-X-FYP',
    disclaimer:
      'Application screenshots show simulated telemetry. The prototype is not a deployed real-network defense system.',
    stats: {
      items: [
        { value: 112, label: 'Backend tests' },
        { value: 9, label: 'Frontend tests' },
        { value: 27, label: 'Browser checks' },
      ],
      footnote: 'Reported in final-year proposal, not independently rerun.',
    },
    screenshots: [
      {
        label: 'Overview',
        src: '/images/netsaviour.webp',
        alt: 'NetSaviour X network overview interface displaying simulated campus telemetry',
        caption: 'Network overview — simulated telemetry workspace',
      },
      {
        label: 'Forecast',
        src: '/images/forecast.webp',
        alt: 'NetSaviour X forecast evidence panel showing explainable evaluation signals',
        caption: 'Forecast evidence — explainable traffic & event assessment',
      },
      {
        label: 'Digital twin',
        src: '/images/recovery.webp',
        alt: 'NetSaviour X digital-twin recovery simulation view comparing routing options',
        caption: 'Digital-twin recovery — isolated virtual path verification',
      },
      {
        label: 'Dashboard',
        src: '/images/netsaviour-overview.webp',
        alt: 'NetSaviour X original network status dashboard prototype view',
        caption: 'Network investigation dashboard — simulated status signals',
      },
    ],
    caseStudy: {
      problem:
        'On a campus network, expected academic demand, suspicious traffic and connectivity faults can produce confusing operational signals. Operators need repeatable observations, clear explanations and a safe way to evaluate candidate responses.',
      solution:
        'NetSaviour X combines an offline scenario runner, campus topology graph, guarded logistic-regression inference, service health rules, event-aware assessment, incident review and a digital-twin recovery sandbox.',
      approach: [
        'Generate labeled simulated campus network observations.',
        'Evaluate supported flow features and service health evidence.',
        'Match institutional event context and explain the assessment.',
        'Compare candidate recovery paths in an isolated virtual graph.',
        'Require administrator approval and preserve durable investigation logs.',
      ],
      limitations:
        'Implemented academic prototype. The 112 backend tests, 9 frontend tests and 27 browser checks were reported in the final-year proposal and are not independently rerun by this static portfolio. Simulated telemetry does not establish effectiveness on live production networks.',
    },
    previewKind: 'netsaviour',
  },
  {
    id: 'bugnivo',
    title: 'BugNivo',
    subtitle: 'Web project',
    category: 'implemented',
    status: 'Implemented web project, developed with my involvement',
    description:
      'Implemented web project developed with my involvement. Visit the project website directly to explore the live web experience.',
    tags: ['Web project', 'Collaboration'],
    externalUrl: 'https://bugnivo.site/',
    externalLabel: 'Visit BugNivo',
    previewKind: 'bugnivo',
  },
  {
    id: 'offline-study-notes',
    title: 'Offline Study Notes Extension',
    subtitle: 'Software prototype',
    category: 'implemented',
    status: 'Implemented',
    description:
      'A browser extension prototype for local study-note capture, search and export without an API key, cloud account or server.',
    tags: ['JavaScript', 'HTML/CSS', 'Manifest V3'],
    caseStudy: {
      problem:
        'Students capturing study notes locally while reading often do not need external cloud accounts, API keys, or remote servers just to save, search, and export notes.',
      solution:
        'A Manifest V3 browser extension prototype centered on local study-note capture, keyword search, and offline export without an API key, cloud account, or server.',
      approach: [
        'Capture study notes directly in local browser storage.',
        'Search saved study notes offline without remote services.',
        'Export captured notes locally without an API key or cloud account.',
      ],
      limitations:
        'Implemented software prototype without cloud sync, external API keys, or remote backend services.',
    },
    previewKind: 'notes',
  },
  {
    id: 'aegis-x',
    title: 'AEGIS-X',
    subtitle: 'Independent IT research initiative',
    category: 'research',
    status: 'Research in progress',
    description:
      'Independent IT research initiative centered on structured documentation, research planning and evidence-led development.',
    tags: ['Research', 'Architecture', 'Validation'],
    disclaimer:
      'Illustrative portfolio concept, not a screenshot of a finished product.',
    caseStudy: {
      problem:
        'Early-stage security and IT architecture work often jumps straight to tooling before documenting threat assumptions, scope boundaries, and verification criteria.',
      solution:
        'AEGIS-X structures research planning around traceable hypotheses, transparent evidence criteria, and incremental prototype validation.',
      approach: [
        'Define clear research boundaries and non-goals before implementation.',
        'Document architectural assumptions and repeatable test criteria.',
        'Maintain clear separation between illustrative research mockups and working artifacts.',
      ],
      limitations:
        'Research in progress. Visual preview represents an illustrative portfolio concept, not a finished or deployed product.',
    },
    previewKind: 'aegis',
  },
  {
    id: 'servicewatch',
    title: 'ServiceWatch',
    subtitle: 'Proposed research concept',
    category: 'concept',
    status: 'Proposed research concept',
    description:
      'Lightweight service monitoring for schools and small businesses.',
    tags: ['Networking', 'Monitoring', 'Python'],
    disclaimer:
      'Proposed research concept using illustrative views, not a completed application.',
    caseStudy: {
      problem:
        'Schools and small organizations often rely on ad-hoc checks to discover whether local portals, DNS, or internal tools are down.',
      solution:
        'A proposed lightweight service monitor emphasizing clear outage evidence, service priorities, and practical escalation cues.',
      approach: [
        'Track reachability checks across critical local and web services.',
        'Rank outages by institutional impact and priority.',
        'Present plain-language diagnostics suitable for small IT teams.',
      ],
      limitations:
        'Proposed research concept only; not yet implemented or connected to live infrastructure.',
    },
    previewKind: 'servicewatch',
  },
  {
    id: 'phishlens',
    title: 'PhishLens',
    subtitle: 'Proposed research concept',
    category: 'concept',
    status: 'Proposed research concept',
    description:
      'A privacy-friendly phishing-awareness tool that explains suspicious signals instead of relying on a black-box risk label.',
    tags: ['Cybersecurity', 'NLP', 'Explainability'],
    disclaimer:
      'Proposed research concept only; no live message collection, trained model, or accuracy claims.',
    caseStudy: {
      problem:
        'Opaque black-box risk labels rarely explain which concrete signals make a message look suspicious.',
      solution:
        'A proposed privacy-friendly phishing-awareness concept focused on explaining suspicious signals clearly rather than relying on a black-box risk score.',
      approach: [
        'Keep phishing-awareness inspection privacy-friendly.',
        'Present human-readable explanations of suspicious signals.',
        'Avoid opaque black-box risk labels in favor of explainability.',
      ],
      limitations:
        'Proposed research concept only; no trained NLP model, benchmark metrics, or production deployment.',
    },
    previewKind: 'phishlens',
  },
  {
    id: 'recoveryready',
    title: 'RecoveryReady',
    subtitle: 'Proposed research concept',
    category: 'concept',
    status: 'Proposed research concept',
    description:
      'Backup and recovery readiness dashboard that emphasizes restore verification.',
    tags: ['Resilience', 'Data integrity', 'IT operations'],
    disclaimer:
      'Proposed research concept using illustrative data, with no connection to real backup systems.',
    caseStudy: {
      problem:
        'Backup status summaries alone do not confirm whether backups can actually be restored when needed.',
      solution:
        'A proposed backup and restore readiness dashboard concept that emphasizes restore verification.',
      approach: [
        'Surface restore verification status alongside backup readiness.',
        'Emphasize data integrity and operational resilience.',
        'Help small IT teams track whether restores have been verified.',
      ],
      limitations:
        'Proposed research concept only; uses illustrative conceptual views with no live backup connections.',
    },
    previewKind: 'recoveryready',
  },
];

export interface LabScenario {
  id: 'exam-load' | 'suspicious-traffic' | 'link-failure';
  label: string;
  shortNote: string;
  traffic: string;
  eventContext: string;
  reachability: string;
  verdictTitle: string;
  verdictSummary: string;
  severity: 'normal' | 'warn' | 'fault';
  linkDown: boolean;
}

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'exam-load',
    label: 'Exam load',
    shortNote: 'High concurrent portal requests during scheduled campus assessment',
    traffic: 'High',
    eventContext: 'Matched',
    reachability: 'Healthy',
    verdictTitle: 'Expected load',
    verdictSummary:
      'Elevated demand matches a scheduled campus exam window and core services remain reachable. Review event context before escalating.',
    severity: 'normal',
    linkDown: false,
  },
  {
    id: 'suspicious-traffic',
    label: 'Suspicious traffic',
    shortNote: 'Unexpected flow spike outside scheduled institutional events',
    traffic: 'Unusual',
    eventContext: 'No match',
    reachability: 'Healthy',
    verdictTitle: 'Security review advised',
    verdictSummary:
      'Unusual traffic lacks matching calendar context. Inspect authorized telemetry and verify the source before classifying an incident.',
    severity: 'warn',
    linkDown: false,
  },
  {
    id: 'link-failure',
    label: 'Link failure',
    shortNote: 'Simulated core-to-service path drop causing reachability loss',
    traffic: 'Interrupted',
    eventContext: 'Not relevant',
    reachability: 'Unreachable',
    verdictTitle: 'Connectivity fault',
    verdictSummary:
      'The service cannot be reached across the simulated core link. Evaluate an alternate route inside an isolated digital twin before making changes.',
    severity: 'fault',
    linkDown: true,
  },
];
