"use client";

import { useEffect, useState } from "react";
import RepoCard from "@/components/RepoCard";
import IssueList from "@/components/IssueList";
import type { RepoData } from "@/lib/types";

const REPOS = [
  { owner: "Demeter-Financial-Labs", name: "Constant_Yield", label: "🏦 Constant Yield", desc: "Tokenisation de rendement — PT/YT" },
  { owner: "Demeter-Financial-Labs", name: "DevDemeterDAO", label: "🏛️ DevDemeterDAO", desc: "Gouvernance & sécurité" },
  { owner: "Demeter-Financial-Labs", name: "XP_Farming_System", label: "🌟 XP Farming", desc: "Points XP & récompenses" },
  { owner: "Demeter-Financial-Labs", name: "GALT-Flatcoin-Concept", label: "📐 GALT Flatcoin", desc: "Stablecoin anti-inflation (R&D)" },
];

export default function Home() {
  const [repoData, setRepoData] = useState<Record<string, RepoData>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAll() {
      const results: Record<string, RepoData> = {};
      for (const repo of REPOS) {
        try {
          const [repoRes, prsRes, issuesRes] = await Promise.all([
            fetch(`https://api.github.com/repos/${repo.owner}/${repo.name}`),
            fetch(`https://api.github.com/repos/${repo.owner}/${repo.name}/pulls?state=open`),
            fetch(`https://api.github.com/repos/${repo.owner}/${repo.name}/issues?state=open`),
          ]);
          const repoInfo = await repoRes.json();
          const prs = await prsRes.json();
          const issues = await issuesRes.json();
          results[repo.name] = {
            name: repo.name,
            stars: repoInfo.stargazers_count ?? 0,
            forks: repoInfo.forks_count ?? 0,
            openIssues: repoInfo.open_issues_count ?? 0,
            description: repoInfo.description ?? repo.desc,
            defaultBranch: repoInfo.default_branch ?? "main",
            prs: Array.isArray(prs) ? prs.map((p: any) => ({ title: p.title, number: p.number, state: p.state, draft: p.draft ?? false, createdAt: p.created_at })).slice(0, 5) : [],
            issues: Array.isArray(issues) ? issues.filter((i: any) => !i.pull_request).map((i: any) => ({ title: i.title, number: i.number, state: i.state, labels: i.labels?.map((l: any) => l.name) ?? [] })).slice(0, 5) : [],
            pushedAt: repoInfo.pushed_at ?? "",
          };
        } catch (e) {
          console.error(`Failed to fetch ${repo.name}:`, e);
        }
      }
      setRepoData(results);
      setLoading(false);
    }
    fetchAll();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-green-400">🌾 DemeterDAO</h1>
        <p className="text-gray-400 mt-1">Portfolio — État temps réel de l'écosystème</p>
      </header>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-400" />
        </div>
      ) : (
        <>
          {/* Repo Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {REPOS.map((repo) => (
              <RepoCard key={repo.name} data={repoData[repo.name]} label={repo.label} owner={repo.owner} />
            ))}
          </div>

          {/* Issues & PRs */}
          <div className="space-y-8">
            {REPOS.map((repo) => {
              const data = repoData[repo.name];
              if (!data) return null;
              return (
                <div key={repo.name} className="bg-gray-900 rounded-xl p-6 border border-gray-800">
                  <h2 className="text-xl font-semibold mb-4">{repo.label} — PRs & Issues</h2>
                  {data.prs.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">Pull Requests ouvertes</h3>
                      <IssueList items={data.prs} type="pr" repoName={repo.name} owner={repo.owner} />
                    </div>
                  )}
                  {data.issues.length > 0 && (
                    <div>
                      <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">Issues ouvertes</h3>
                      <IssueList items={data.issues} type="issue" repoName={repo.name} owner={repo.owner} />
                    </div>
                  )}
                  {data.prs.length === 0 && data.issues.length === 0 && (
                    <p className="text-gray-500">Aucune PR ou issue ouverte.</p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Timestamp */}
          <footer className="mt-8 text-center text-gray-600 text-sm">
            Dernière mise à jour : {new Date().toLocaleString("fr-FR")}
          </footer>
        </>
      )}
    </div>
  );
}