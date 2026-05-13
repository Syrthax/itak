"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { Search, BookOpen, Filter } from "lucide-react";

const manuals = [
  { id: 1, name: "CNC Machine Manual", category: "Production", pages: 142, updated: "2024-01-15", lang: "EN/HI" },
  { id: 2, name: "Safety Procedures", category: "Safety", pages: 68, updated: "2024-02-01", lang: "EN/HI" },
  { id: 3, name: "Hydraulic Press Guide", category: "Maintenance", pages: 95, updated: "2023-12-10", lang: "EN" },
  { id: 4, name: "Quality Control SOP", category: "Quality", pages: 54, updated: "2024-01-28", lang: "EN/HI" },
  { id: 5, name: "Emergency Response Plan", category: "Safety", pages: 32, updated: "2024-02-10", lang: "EN/HI" },
  { id: 6, name: "Welding Operations Manual", category: "Production", pages: 118, updated: "2023-11-20", lang: "EN" },
  { id: 7, name: "Electrical Safety Guidelines", category: "Safety", pages: 76, updated: "2024-01-05", lang: "EN/HI" },
  { id: 8, name: "Preventive Maintenance Schedule", category: "Maintenance", pages: 89, updated: "2024-02-15", lang: "EN" },
];

const categories = ["All", "Production", "Safety", "Maintenance", "Quality"];

const categoryColors: Record<string, string> = {
  Production: "text-blue-500 bg-blue-500/10",
  Safety: "text-red-500 bg-red-500/10",
  Maintenance: "text-amber-500 bg-amber-500/10",
  Quality: "text-primary bg-primary/10",
};

export default function ManualsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = manuals.filter(
    (m) =>
      (activeCategory === "All" || m.category === activeCategory) &&
      m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="h-full overflow-y-auto bg-background">
        <div className="p-6 lg:p-8 space-y-6 max-w-6xl mx-auto">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">Manuals Library</h1>
            <p className="text-muted-foreground mt-1">मैनुअल लाइब्रेरी · {manuals.length} documents</p>
          </div>

          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search manuals..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-input border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>
            <button className="p-3 rounded-xl bg-card border border-border text-muted-foreground hover:text-foreground transition-colors">
              <Filter className="w-5 h-5" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            {filtered.map((manual) => (
              <button
                key={manual.id}
                onClick={() => router.push(`/manual/${manual.id}`)}
                className="p-5 bg-card border border-border rounded-xl flex items-start gap-4 hover:bg-muted/20 transition-colors text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-foreground mb-1 truncate">{manual.name}</div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[manual.category]}`}>
                      {manual.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{manual.pages} pages</span>
                    <span className="text-xs text-muted-foreground">{manual.lang}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Updated {manual.updated}</p>
                </div>
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No manuals found</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
