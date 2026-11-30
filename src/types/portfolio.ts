export interface Project {
  id: string;
  title: string;
  tagline: string;
  classification: string;
  isFlagship: boolean;
  problem: string;
  motivation: string;
  solution: string;
  architecture: string[];
  features: string[];
  technologies: string[];
  individualContribution: string;
  limitations: string;
  githubUrl?: string;
  liveUrl?: string;
  presentationUrl?: string;
  badge?: string;
  evidenceType: string;
}

export interface Contribution {
  taskId: string;
  title: string;
  technicalProblem: string;
  myChanges: string;
  whyItMatters: string;
  verificationEvidence: string;
  currentPrUrl: string;
  currentPrNumber: number;
  earlierPrUrl: string;
  earlierPrNumber: number;
  category: 'Metadata & Tooling' | 'Testing & Mutation' | 'Algorithms & Complexity' | 'Contracts & Invariants';
  impact: string;
}

export interface SkillEvidence {
  skill: string;
  category: 'Programming' | 'AI & LLM Systems' | 'Software Engineering & Verification' | 'Web & Frontend';
  projectDemonstrated: string;
  projectUrl: string;
  concreteImplementation: string;
  evidenceLink: string;
  evidenceLabel: string;
}

export interface Achievement {
  title: string;
  roleOrRank: string;
  organization: string;
  scoreOrMetric?: string;
  details: string;
  category: 'Competition' | 'Academic' | 'Leadership';
  evidenceUrl?: string;
}
