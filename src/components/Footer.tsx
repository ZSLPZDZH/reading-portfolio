import { getStats } from "@/lib/notes";

export default function Footer() {
  const stats = getStats();
  const currentYear = new Date().getFullYear();
  const yearRange = currentYear > 2025 ? `2025–${currentYear}` : "2025";

  return (
    <footer className="border-t border-[#222] mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between text-xs text-[#555]">
        <span>© {yearRange} 阿杰 · 阅读档案</span>
        <span>
          {stats.totalNotes} notes · {stats.totalDomains} domains
        </span>
      </div>
    </footer>
  );
}
