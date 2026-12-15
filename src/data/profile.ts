export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconName: 'network' | 'shield' | 'brain' | 'code';
}

export interface ExperienceItem {
  id: string;
  category: string;
  title: string;
  organization: string;
  period: string;
  description: string;
  link?: {
    label: string;
    href: string;
  };
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'lab', label: 'Lab', href: '#lab' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certificates', label: 'Certificates', href: '#certificates' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SITE_PROFILE = {
  brandMark: 'MA.',
  name: 'Muhammad Alyan',
  roleSummary: 'IT Systems Developer | AI & Cybersecurity',
  seoTitle: 'Muhammad Alyan — Intelligent IT Systems',
  seoDescription:
    'Portfolio of Muhammad Alyan, a BS Information Technology student and Computer Science educator building practical, evidence-driven software for network security and applied AI.',
  portfolioUrl: 'https://muhammad-alyan-it-portfolio.gildedjade32.chatgpt.site/',
  hero: {
    eyebrow: 'IT SYSTEMS DEVELOPER · AI & CYBERSECURITY',
    titleLead: 'Secure networks.',
    titleAccent: 'Intelligent systems.',
    typedRoles: [
      'IT Systems Developer',
      'BS Information Technology Student',
      'Computer Science Educator',
      'Network Security & Applied AI',
    ],
    description:
      "I'm Muhammad Alyan, a BS IT student and Computer Science educator building practical, evidence-driven software for network security and applied AI.",
    primaryCta: { label: 'Explore my work', href: '#projects' },
    secondaryCta: { label: 'Get in touch', href: '#contact' },
    cvCta: {
      label: 'Download CV',
      // Serves public/cv.pdf (placeholder until replaced with final resume PDF)
      href: '/cv.pdf',
      isPlaceholder: true,
    },
    chips: ['Networking', 'Cybersecurity', 'Machine learning'],
    locationLine: 'Pakistan · Brevta Systems',
    portraitPath: '/images/portrait.webp',
    portraitAlt: 'Portrait of Muhammad Alyan, IT Systems Developer and BS IT student',
  },
  about: {
    eyebrow: 'About me',
    heading: "Hi, I'm Muhammad Alyan.",
    paragraphs: [
      'I am a BS Information Technology student, Computer Science teacher and aspiring network engineer. My work brings together networking, cybersecurity, machine learning and software development.',
      'I enjoy building systems that make complex technical problems easier to investigate, understand and solve. As an educator, I bring the same passion for practical learning to the classroom.',
    ],
    facts: [
      { label: 'Education', value: 'BS Information Technology' },
      { label: 'Professional focus', value: 'Network security & applied AI' },
      {
        label: 'Team',
        value: 'Brevta Systems',
        href: 'https://www.brevtasystems.workers.dev/team',
      },
    ],
    teamLink: {
      label: 'Meet the Brevta Systems team',
      href: 'https://www.brevtasystems.workers.dev/team',
    },
  },
  expertise: {
    eyebrow: 'Technical focus',
    heading: 'What I work with.',
    subtitle:
      'Foundational academic engineering combined with hands-on software prototypes across networking, security, and applied ML.',
    items: [
      {
        id: 'network-systems',
        title: 'Network systems',
        description:
          'TCP/IP fundamentals, network topology, service reachability, routing concepts, troubleshooting, campus network simulation.',
        tags: ['TCP/IP', 'Topology', 'Campus simulation'],
        iconName: 'network',
      },
      {
        id: 'cybersecurity',
        title: 'Cybersecurity',
        description:
          'Security-focused system design, incident investigation, authentication, role-based authorization, OWASP awareness.',
        tags: ['Incident review', 'RBAC', 'OWASP awareness'],
        iconName: 'shield',
      },
      {
        id: 'ai-ml',
        title: 'AI & machine learning',
        description:
          'Applied ML fundamentals, guarded inference, anomaly classification, explainability, responsible evaluation of simulated data.',
        tags: ['Guarded inference', 'Explainability', 'Simulated evaluation'],
        iconName: 'brain',
      },
      {
        id: 'software-engineering',
        title: 'Software engineering',
        description:
          'Backend APIs, relational data, web interfaces, Git, software testing, technical documentation. Java fundamentals and OOP studies.',
        tags: ['FastAPI', 'React', 'Java & OOP', 'Testing'],
        iconName: 'code',
      },
    ] as ExpertiseItem[],
  },
  experience: {
    eyebrow: 'Experience & Education',
    heading: 'Academic & practical journey.',
    subtitle:
      'Formal IT education, classroom teaching, final-year research development, and collaborative software work.',
    items: [
      {
        id: 'bzu-bs-it',
        category: 'Education',
        title: 'BS Information Technology',
        organization: 'Bahauddin Zakariya University, Multan',
        period: '2022–2026',
        description:
          'Undergraduate degree focusing on computer networks, software engineering, databases, and applied intelligent systems.',
      },
      {
        id: 'mentor-islamic-school',
        category: 'Experience',
        title: 'Computer Science Teacher',
        organization: 'The Mentor Islamic School',
        period: 'Educator role',
        description: 'Teaching computer science and supporting learning.',
      },
      {
        id: 'netsaviour-fyp',
        category: 'Academic development',
        title: 'NetSaviour X',
        organization: 'Final-year research prototype',
        period: 'Research prototype',
        description:
          'Explainable campus network investigation and digital-twin recovery simulator built for offline academic evaluation.',
        link: {
          label: 'View GitHub repository',
          href: 'https://github.com/ChAlyan1122/NETSAVIOUR-X-FYP',
        },
      },
      {
        id: 'brevta-systems',
        category: 'Professional collaboration',
        title: 'Brevta Systems',
        organization: 'Team member',
        period: 'Collaboration',
        description:
          'Team member with an interest in IT systems research and security-focused software.',
        link: {
          label: 'Brevta Systems team page',
          href: 'https://www.brevtasystems.workers.dev/team',
        },
      },
    ] as ExperienceItem[],
  },
  contact: {
    eyebrow: 'Contact',
    heading: "Let's build something that matters.",
    text: 'Open to discussions about IT projects, cybersecurity research, academic collaboration, network systems and intelligent software.',
    githubUrl: 'https://github.com/ChAlyan1122',
    xUrl: 'https://x.com/MuhammdAlyan',
    // TODO: Replace null with your real public contact email address when ready
    email: null as string | null,
    emailTodoNote: 'Email: TODO',
    // TODO: Replace with a real Web3Forms access key or Formspree URL (e.g., https://formspree.io/f/xxxxxxx)
    formConfig: {
      provider: 'placeholder' as 'placeholder' | 'formspree' | 'web3forms',
      endpointOrKey: 'TODO_FORM_KEY',
    },
  },
  footer: {
    copyright: '© 2026 Muhammad Alyan',
    role: 'IT Systems Developer | AI & Cybersecurity',
    location: 'Pakistan',
  },
};
