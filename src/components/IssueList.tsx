import type { PR, Issue } from "@/lib/types";

interface Props {
  items: (PR | Issue)[];
  type: "pr" | "issue";
  repoName: string;
  owner: string;
}

export default function IssueList({ items, type, repoName, owner }: Props) {
  if (items.length === 0) return null;

  return (
    <ul className="space-y-2">
      {items.map((item) => {
        const url = `https://github.com/${owner}/${repoName}/${type === "pr" ? "pull" : "issues"}/${item.number}`;
        const isPR = type === "pr";
        const prItem = item as PR;
        const issueItem = item as Issue;

        return (
          <li key={item.number} className="flex items-start gap-2">
            <span className="mt-1 shrink-0">
              {isPR ? (prItem.draft ? "📝" : "🔄") : "🐛"}
            </span>
            <div className="min-w-0 flex-1">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-200 hover:text-green-400 transition-colors line-clamp-1"
              >
                #{item.number} — {item.title}
              </a>
              {isPR && (
                <p className="text-xs text-gray-500 mt-0.5">
                  Ouverte le {new Date(prItem.createdAt).toLocaleDateString("fr-FR")}
                </p>
              )}
              {!isPR && issueItem.labels.length > 0 && (
                <div className="flex gap-1 mt-0.5 flex-wrap">
                  {issueItem.labels.map((label) => (
                    <span key={label} className="text-xs bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded">
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}