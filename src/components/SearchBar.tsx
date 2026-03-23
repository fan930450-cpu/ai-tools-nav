"use client";

import { useState } from "react";
import { searchTools, Tool } from "@/lib/data";

const NEW_TOOL_DAYS = 30;

function isRecentlyPublished(publishedAt: string): boolean {
  const diff =
    (Date.now() - new Date(publishedAt).getTime()) / (1000 * 60 * 60 * 24);
  return diff <= NEW_TOOL_DAYS;
}

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Tool[]>([]);
  const [isFocused, setIsFocused] = useState(false);

  function handleSearch(value: string) {
    setQuery(value);
    if (value.trim().length > 0) {
      setResults(searchTools(value));
    } else {
      setResults([]);
    }
  }

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div className="relative">
        <input
          type="text"
          placeholder="搜索 AI 工具..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="w-full px-5 py-3 pl-12 border border-gray-200 rounded-full text-base outline-none focus:border-accent-dark focus:ring-2 focus:ring-accent/30 transition-all bg-white"
        />
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      {isFocused && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-white border border-gray-100 rounded-2xl shadow-lg overflow-hidden z-50">
          {results.slice(0, 6).map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors"
            >
              <img
                src={tool.icon}
                alt={`${tool.name} logo`}
                width={20}
                height={20}
                className="rounded shrink-0"
              />
              <div className="text-left">
                <div className="font-medium text-sm">{tool.name}</div>
                <div className="text-xs text-muted truncate max-w-[300px]">
                  {tool.description}
                </div>
              </div>
              {isRecentlyPublished(tool.publishedAt) && (
                <span className="ml-auto text-xs bg-accent px-2 py-0.5 rounded-full">
                  新
                </span>
              )}
            </a>
          ))}
        </div>
      )}

      {isFocused && query.trim().length > 0 && results.length === 0 && (
        <div className="absolute top-full mt-2 w-full bg-white border border-gray-100 rounded-2xl shadow-lg p-4 text-center text-sm text-muted z-50">
          没有找到相关工具
        </div>
      )}
    </div>
  );
}

function getCategoryEmoji(category: string): string {
  const map: Record<string, string> = {
    chat: "💬",
    coding: "💻",
    image: "🎨",
    video: "🎬",
    audio: "🎵",
    writing: "✍️",
    search: "🔍",
    design: "🎯",
    productivity: "⚡",
  };
  return map[category] || "🔧";
}
