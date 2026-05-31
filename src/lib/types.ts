export interface PR {
  title: string;
  number: number;
  state: string;
  draft: boolean;
  createdAt: string;
}

export interface Issue {
  title: string;
  number: number;
  state: string;
  labels: string[];
}

export interface RepoData {
  name: string;
  stars: number;
  forks: number;
  openIssues: number;
  description: string;
  defaultBranch: string;
  prs: PR[];
  issues: Issue[];
  pushedAt: string;
}