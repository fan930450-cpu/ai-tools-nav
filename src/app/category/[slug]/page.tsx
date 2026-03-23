import Link from "next/link";
import Header from "@/components/Header";
import ToolCard from "@/components/ToolCard";
import Footer from "@/components/Footer";
import {
  getCategories,
  getCategoryBySlug,
  getToolsByCategory,
  getNewTools,
} from "@/lib/data";

export function generateStaticParams() {
  return getCategories().map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  return {
    title: category
      ? `${category.name} - AI 工具导航`
      : "分类 - AI 工具导航",
    description: category?.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  const tools = getToolsByCategory(slug);

  if (!category) {
    return (
      <div className="flex flex-col min-h-full">
        <Header categories={getCategories()} hasNewTools={getNewTools().length > 0} />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">分类未找到</h1>
            <Link href="/" className="text-green-700 hover:underline">
              返回首页
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full">
      <Header categories={getCategories()} hasNewTools={getNewTools().length > 0} />

      <div className="max-w-6xl mx-auto px-6 py-8 w-full">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted mb-8">
          <Link href="/" className="hover:text-foreground transition-colors">
            首页
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{category.name}</span>
        </nav>

        {/* Category Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{category.icon}</span>
            <h1 className="text-3xl font-bold">{category.name}</h1>
          </div>
          <p className="text-muted">{category.description}</p>
          <p className="text-sm text-muted mt-1">共 {tools.length} 个工具</p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools
            .sort(
              (a, b) =>
                new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
            )
            .map((tool) => (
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

      <Footer />
    </div>
  );
}
