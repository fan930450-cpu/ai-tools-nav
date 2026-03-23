interface ToolCardProps {
  name: string;
  description: string;
  url: string;
  icon: string;
  tags: string[];
  publishedAt: string;
}

const NEW_TOOL_DAYS = 30;

function isRecentlyPublished(publishedAt: string): boolean {
  const diff =
    (Date.now() - new Date(publishedAt).getTime()) / (1000 * 60 * 60 * 24);
  return diff <= NEW_TOOL_DAYS;
}

export default function ToolCard({
  name,
  description,
  url,
  icon,
  tags,
  publishedAt,
}: ToolCardProps) {
  const isNew = isRecentlyPublished(publishedAt);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block p-5 bg-white border border-gray-100 rounded-2xl hover:border-accent-dark hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2.5">
          <img
            src={icon}
            alt={`${name} logo`}
            width={24}
            height={24}
            className="rounded shrink-0"
          />
          <h3 className="font-bold text-base group-hover:text-green-700 transition-colors">
            {name}
          </h3>
        </div>
        {isNew && (
          <span className="text-xs bg-accent px-2 py-0.5 rounded-full font-medium shrink-0 ml-2">
            新发现
          </span>
        )}
      </div>
      <p className="text-sm text-muted mb-3 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 bg-gray-50 text-muted rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
