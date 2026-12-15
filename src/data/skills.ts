export type SkillGroup =
  | 'Programming & AI'
  | 'Application development'
  | 'Network & security'
  | 'Data & tooling';

export interface SkillItem {
  name: string;
  code: string;
  group: SkillGroup;
  icon:
    | 'terminal'
    | 'brain'
    | 'coffee'
    | 'braces'
    | 'zap'
    | 'atom'
    | 'layout'
    | 'rocket'
    | 'network'
    | 'shield-alert'
    | 'key-round'
    | 'layers'
    | 'database'
    | 'table'
    | 'git-branch'
    | 'globe';
}

export const SKILL_GROUPS: SkillGroup[] = [
  'Programming & AI',
  'Application development',
  'Network & security',
  'Data & tooling',
];

export const SKILLS: SkillItem[] = [
  { name: 'Python', code: 'PY', group: 'Programming & AI', icon: 'terminal' },
  { name: 'scikit-learn', code: 'ML', group: 'Programming & AI', icon: 'brain' },
  { name: 'Java fundamentals', code: 'JV', group: 'Programming & AI', icon: 'coffee' },
  { name: 'JavaScript', code: 'JS', group: 'Programming & AI', icon: 'braces' },

  { name: 'FastAPI', code: 'FA', group: 'Application development', icon: 'zap' },
  { name: 'React', code: 'RE', group: 'Application development', icon: 'atom' },
  { name: 'HTML & CSS', code: 'H5', group: 'Application development', icon: 'layout' },
  { name: 'Vite', code: 'VI', group: 'Application development', icon: 'rocket' },

  { name: 'TCP/IP', code: 'IP', group: 'Network & security', icon: 'network' },
  { name: 'OWASP awareness', code: 'OW', group: 'Network & security', icon: 'shield-alert' },
  { name: 'Role-based access', code: 'RB', group: 'Network & security', icon: 'key-round' },
  { name: 'Digital twin simulation', code: 'DT', group: 'Network & security', icon: 'layers' },

  { name: 'SQLite', code: 'DB', group: 'Data & tooling', icon: 'database' },
  { name: 'SQL', code: 'SQL', group: 'Data & tooling', icon: 'table' },
  { name: 'Git & GitHub', code: 'GT', group: 'Data & tooling', icon: 'git-branch' },
  { name: 'REST APIs', code: 'API', group: 'Data & tooling', icon: 'globe' },
];
