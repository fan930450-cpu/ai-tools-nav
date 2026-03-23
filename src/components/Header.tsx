import Link from "next/link";
import { getCategories } from "@/lib/data";

export default function Header() {
  const categories = getCategories();

  return (
    <header className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-sm z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="text-2xl">🧭</span>
          <span className="text-xl font-bold tracking-tight">AI 工具导航</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-muted overflow-x-auto">
          <Link href="/#new-tools" className="hover:text-foreground transition-colors whitespace-nowrap">
            最新发现
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/#cat-${cat.slug}`}
              className="hover:text-foreground transition-colors whitespace-nowrap hidden lg:inline"
            >
              {cat.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
