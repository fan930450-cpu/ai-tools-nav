import toolsData from "@/data/tools.json";
import categoriesData from "@/data/categories.json";

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
  category: string;
  tags: string[];
  publishedAt: string; // 工具上线发布时间
  source: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
}

const NEW_TOOL_DAYS = 30;

/** 判断工具是否为"最近发现"：上线发布时间距今不超过 30 天 */
function isNewTool(tool: Tool): boolean {
  const publishDate = new Date(tool.publishedAt);
  const now = new Date();
  const diffDays =
    (now.getTime() - publishDate.getTime()) / (1000 * 60 * 60 * 24);
  return diffDays <= NEW_TOOL_DAYS;
}

export function getCategories(): Category[] {
  return categoriesData;
}

export function getTools(): Tool[] {
  return toolsData as Tool[];
}

export function getToolsByCategory(categorySlug: string): Tool[] {
  return (toolsData as Tool[]).filter(
    (tool) => tool.category === categorySlug
  );
}

/** 获取上线发布时间距今 30 天以内的工具，按发布时间倒序 */
export function getNewTools(): Tool[] {
  return (toolsData as Tool[])
    .filter(isNewTool)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categoriesData.find((cat) => cat.slug === slug);
}

export function searchTools(query: string): Tool[] {
  const q = query.toLowerCase();
  return (toolsData as Tool[]).filter(
    (tool) =>
      tool.name.toLowerCase().includes(q) ||
      tool.description.toLowerCase().includes(q) ||
      tool.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}

export function getToolCountByCategory(categorySlug: string): number {
  return (toolsData as Tool[]).filter(
    (tool) => tool.category === categorySlug
  ).length;
}
