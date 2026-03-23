/**
 * 自动拉取新 AI 工具脚本
 *
 * 从 Product Hunt API 获取最新的 AI 相关产品，
 * 自动分类后合并到 tools.json 中。
 *
 * 判断"最近发现"的规则：按工具的上线发布时间（publishedAt），
 * 距今不超过 30 天的自动展示在"最近发现"模块，超过后自动归入分类。
 *
 * 使用方式：npx tsx scripts/fetch-new-tools.ts
 *
 * 需要设置环境变量：
 * - PRODUCTHUNT_TOKEN: Product Hunt API Token
 */

import fs from "fs";
import path from "path";

interface Tool {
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

interface PHNode {
  id: string;
  name: string;
  tagline: string;
  url: string;
  createdAt: string;
  thumbnail?: { url: string };
  topics?: { edges: Array<{ node: { name: string } }> };
}

const CATEGORY_KEYWORDS: Record<string, string[]> = {
  chat: ["chatbot", "assistant", "conversation", "dialogue", "chat"],
  coding: [
    "developer",
    "coding",
    "programming",
    "code",
    "ide",
    "github",
    "devtool",
  ],
  image: ["image", "photo", "art", "illustration", "picture", "drawing"],
  video: ["video", "film", "animation", "movie"],
  audio: ["audio", "music", "voice", "sound", "speech", "podcast"],
  writing: ["writing", "copywriting", "content", "text", "blog", "document"],
  search: ["search", "research", "knowledge"],
  design: ["design", "ui", "ux", "figma", "prototype", "layout"],
  productivity: [
    "productivity",
    "automation",
    "workflow",
    "translate",
    "summary",
    "note",
  ],
};

function classifyTool(name: string, tagline: string, topics: string[]): string {
  const text = `${name} ${tagline} ${topics.join(" ")}`.toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((kw) => text.includes(kw))) {
      return category;
    }
  }

  return "productivity";
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function fetchFromProductHunt(): Promise<Tool[]> {
  const token = process.env.PRODUCTHUNT_TOKEN;
  if (!token) {
    console.log("⚠️  PRODUCTHUNT_TOKEN 未设置，跳过 Product Hunt 拉取");
    return [];
  }

  const query = `
    query {
      posts(order: RANKING, topic: "artificial-intelligence", first: 20) {
        edges {
          node {
            id
            name
            tagline
            url
            createdAt
            thumbnail { url }
            topics { edges { node { name } } }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch("https://api.producthunt.com/v2/api/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query }),
    });

    if (!res.ok) {
      console.error(`Product Hunt API 错误: ${res.status}`);
      return [];
    }

    const data = await res.json();
    const posts: PHNode[] = data.data.posts.edges.map(
      (e: { node: PHNode }) => e.node
    );

    return posts.map((post) => {
      const topics = post.topics?.edges.map((e) => e.node.name) || [];
      // 使用 Product Hunt 上的创建时间作为发布时间
      const publishedAt = new Date(post.createdAt).toISOString().slice(0, 10);
      return {
        id: slugify(post.name),
        name: post.name,
        description: post.tagline,
        url: post.url,
        icon: post.thumbnail?.url || `/icons/${slugify(post.name)}.png`,
        category: classifyTool(post.name, post.tagline, topics),
        tags: topics.slice(0, 3),
        publishedAt,
        source: "producthunt",
      };
    });
  } catch (err) {
    console.error("拉取 Product Hunt 数据失败:", err);
    return [];
  }
}

async function main() {
  const toolsPath = path.resolve(__dirname, "../src/data/tools.json");
  const existingTools: Tool[] = JSON.parse(fs.readFileSync(toolsPath, "utf-8"));
  const existingIds = new Set(existingTools.map((t) => t.id));

  console.log(`📦 现有工具: ${existingTools.length} 个`);

  // 拉取新工具
  const newTools = await fetchFromProductHunt();
  console.log(`🔍 发现新工具: ${newTools.length} 个`);

  // 去重合并
  const addedTools: Tool[] = [];
  for (const tool of newTools) {
    if (!existingIds.has(tool.id)) {
      existingTools.push(tool);
      existingIds.add(tool.id);
      addedTools.push(tool);
    }
  }

  if (addedTools.length > 0) {
    fs.writeFileSync(toolsPath, JSON.stringify(existingTools, null, 2) + "\n");
    console.log(`✅ 新增 ${addedTools.length} 个工具:`);
    addedTools.forEach((t) => console.log(`   - ${t.name} (${t.category})`));
  } else {
    console.log("ℹ️  没有新工具需要添加");
  }
}

main().catch(console.error);
