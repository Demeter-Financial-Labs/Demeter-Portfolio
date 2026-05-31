import type { RepoData } from "@/lib/types";

interface Props {
  data?: RepoData;
  label: string;
  owner: string;
}

export default function RepoCard({ data, label, owner }: Props) {
  if (!data) {
    return (
      <div className="bg-gray-900 rounded-xl p-6 border border-gray-800 animate-pulse">
        <div className="h-5 bg-gray-800 rounded w-1/2 mb-3" />
        <div className="h-4 bg-gray-800 rounded w-3/4" />
      </div>
    );
  }

  const repoUrl = `https://github.com/${owner}/${data.name}`;
  const daysSincePush = data.pushedAt
    ? Math.floor((Date.now() - new Date(data.pushedAt).getTime()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="block bg-gray-900 rounded-xl p-6 border border-gray-800 hover:border-green-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h2 className="text-lg font-semibold text-green-400">{label}</h2>
          <p className="text-sm text-gray-400 mt-1">{data.description}</p>
        </div>
        <span className="text-xs text-gray-600 font-mono">{data.defaultBranch}</span>
      </div>

      <div className="flex gap-4 text-sm mt-4">
        <span className="flex items-center gap-1 text-gray-300">
          ⭐ {data.stars}
        </span>
        <span className="flex items-center gap-1 text-gray-300">
          🍴 {data.forks}
        </span>
        <span className="flex items-center gap-1 text-gray-300">
          🐛 {data.openIssues}
        </span>
        <span className="flex items-center gap-1 text-gray-300 ml-auto">
          {daysSincePush !== null && (daysSincePush === 0 ? "Aujourd'hui" : `J-${daysSincePush}`)}
        </span>
      </div>
    </a>
  );
}