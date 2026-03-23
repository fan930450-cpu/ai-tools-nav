"use client";

import { useState } from "react";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

interface HeaderProps {
  categories: Category[];
  hasNewTools: boolean;
}

export default function Header({ categories, hasNewTools }: HeaderProps) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <header className="border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-sm z-40">
      <div className="max-w-6xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="text-2xl">🧭</span>
            <span className="text-xl font-bold tracking-tight">AI 工具导航</span>
          </Link>
          <div className="flex items-center gap-3">
            {hasNewTools && (
              <Link href="/#new-tools" className="text-sm text-muted hover:text-foreground transition-colors whitespace-nowrap">
                🆕 最新发现
              </Link>
            )}
            <button
              onClick={() => setNavOpen(!navOpen)}
              className="text-sm text-muted hover:text-foreground transition-colors flex items-center gap-1 px-2.5 py-1.5 rounded-full hover:bg-gray-50"
            >
              <span>全部分类</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform ${navOpen ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
        {navOpen && (
          <nav className="flex flex-wrap gap-2 text-sm text-muted mt-3 pb-1">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/#cat-${cat.slug}`}
                onClick={() => setNavOpen(false)}
                className="hover:text-foreground hover:bg-gray-50 bg-gray-50/50 transition-colors whitespace-nowrap px-3 py-1.5 rounded-full"
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
