export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div className="flex items-center gap-2">
          <span>🧭</span>
          <span>AI 工具导航</span>
          <span className="text-gray-300">·</span>
          <span>发现最好用的 AI 工具</span>
        </div>
        <div>数据每日自动更新</div>
      </div>
    </footer>
  );
}
