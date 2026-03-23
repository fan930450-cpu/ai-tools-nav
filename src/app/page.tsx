import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import ToolCard from "@/components/ToolCard";
import Footer from "@/components/Footer";
import { getCategories, getToolsByCategory, getNewTools } from "@/lib/data";

export default function Home() {
  const categories = getCategories();
  const newTools = getNewTools();

  return (
    <div className="flex flex-col min-h-full">
      <Header categories={categories} hasNewTools={newTools.length > 0} />

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-3 tracking-tight">
            发现<em className="font-serif not-italic">最好用</em>的 AI 工具
          </h1>
          <p className="text-muted text-lg mb-8">
            一站式导航，按场景分类，帮你快速找到适合的 AI 工具
          </p>
          <SearchBar />
        </div>
      </section>

      {/* 最近发现 */}
      {newTools.length > 0 && (
        <section id="new-tools" className="max-w-6xl mx-auto px-6 pb-12 w-full">
          <div className="flex items-center gap-3 mb-5">
            <span className="text-2xl">🆕</span>
            <h2 className="text-xl font-bold">
              最近<em className="font-serif not-italic">发现</em>
            </h2>
            <span className="text-xs text-muted bg-gray-100 px-2 py-0.5 rounded-full">
              {newTools.length} 个新发现
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {newTools.map((tool) => (
              <ToolCard
                key={tool.id}
                name={tool.name}
                description={tool.description}
                url={tool.url}
                icon={tool.icon}
                tags={tool.tags}
                publishedAt={tool.publishedAt}
              />
            ))}
          </div>
        </section>
      )}

      {/* 按分类展示所有工具 */}
      <section className="max-w-6xl mx-auto px-6 pb-16 w-full">
        {categories.map((cat) => {
          const tools = getToolsByCategory(cat.slug);
          if (tools.length === 0) return null;

          return (
            <div key={cat.id} id={`cat-${cat.slug}`} className="mb-14">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{cat.icon}</span>
                <h2 className="text-xl font-bold">{cat.name}</h2>
                <span className="text-xs text-muted bg-gray-100 px-2 py-0.5 rounded-full">
                  {tools.length} 个
                </span>
              </div>
              <p className="text-sm text-muted mb-5">{cat.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {tools.map((tool) => (
                  <ToolCard
                    key={tool.id}
                    name={tool.name}
                    description={tool.description}
                    url={tool.url}
                    icon={tool.icon}
                    tags={tool.tags}
                    publishedAt={tool.publishedAt}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <Footer />
    </div>
  );
}
