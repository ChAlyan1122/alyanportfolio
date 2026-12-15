export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'technical-focus',
    question: "What is Muhammad Alyan's technical focus?",
    answer:
      'Networking, cybersecurity, applied AI, machine learning and development of intelligent IT systems.',
  },
  {
    id: 'netsaviour-x',
    question: 'What is NetSaviour X?',
    answer:
      'An academic offline prototype for explainable network investigation, fault diagnosis and administrator-approved digital-twin recovery. It uses simulated network observations, not live production network traffic.',
  },
  {
    id: 'project-completion',
    question: 'Are all projects completed?',
    answer:
      'NetSaviour X and the offline study notes extension are implemented prototypes; BugNivo is a web project. AEGIS-X is ongoing research, while ServiceWatch, PhishLens and RecoveryReady are proposed research concepts.',
  },
  {
    id: 'review-code',
    question: 'Where can I review project code?',
    answer:
      'The NetSaviour X case study links to its public GitHub repository. My GitHub profile is also linked throughout the portfolio.',
  },
];
