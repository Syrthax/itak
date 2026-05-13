"use client";

import { useRouter } from "next/navigation";
import { Mic, FileText, BookOpen, Wrench, ChevronRight, Clock } from "lucide-react";

const recentManuals = [
  { id: 1, name: "CNC Machine Manual", category: "Production", lastOpened: "2 hours ago" },
  { id: 2, name: "Safety Procedures", category: "Safety", lastOpened: "1 day ago" },
  { id: 3, name: "Hydraulic Press Guide", category: "Maintenance", lastOpened: "3 days ago" },
];

const quickActions = [
  { icon: Wrench, label: "Troubleshooting", labelHi: "समस्या निवारण", color: "#D97706", bg: "bg-amber-500/10" },
  { icon: BookOpen, label: "SOPs", labelHi: "एसओपी", color: "#256F4A", bg: "bg-primary/10" },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <div className="h-full overflow-y-auto bg-background">
      <div className="p-6 lg:p-8 space-y-8 max-w-6xl mx-auto">
        <div>
          <h1 className="text-2xl lg:text-3xl font-semibold text-foreground mb-1">
            Welcome back
          </h1>
          <p className="text-muted-foreground lg:text-lg">How can I help you today?</p>
        </div>

        {/* Primary Actions */}
        <div className="grid lg:grid-cols-2 gap-4">
          <button
            onClick={() => router.push("/voice")}
            className="w-full p-6 lg:p-8 bg-primary text-primary-foreground rounded-2xl flex items-center gap-4 hover:opacity-90 transition-opacity"
          >
            <div className="w-14 h-14 lg:w-16 lg:h-16 bg-white/20 rounded-full flex items-center justify-center shrink-0">
              <Mic className="w-7 h-7 lg:w-8 lg:h-8" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-lg lg:text-xl mb-0.5">Ask AI Assistant</div>
              <div className="text-sm lg:text-base text-primary-foreground/80">Voice or text</div>
            </div>
            <ChevronRight className="w-6 h-6" />
          </button>

          <button
            onClick={() => router.push("/chat")}
            className="w-full p-6 lg:p-8 bg-card border border-border rounded-2xl flex items-center gap-4 hover:bg-muted/30 transition-colors"
          >
            <div className="w-14 h-14 lg:w-16 lg:h-16 bg-muted rounded-full flex items-center justify-center shrink-0">
              <FileText className="w-7 h-7 lg:w-8 lg:h-8 text-foreground" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-lg lg:text-xl text-foreground mb-0.5">Chat Assistant</div>
              <div className="text-sm lg:text-base text-muted-foreground">Text-based help</div>
            </div>
            <ChevronRight className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-lg lg:text-xl font-medium text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                className="p-4 lg:p-5 bg-card border border-border rounded-xl flex flex-col items-center gap-3 hover:bg-muted/20 transition-colors"
              >
                <div
                  className={`w-12 h-12 lg:w-14 lg:h-14 rounded-full ${action.bg} flex items-center justify-center`}
                >
                  <action.icon className="w-6 h-6 lg:w-7 lg:h-7" style={{ color: action.color }} />
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{action.label}</div>
                  <div className="text-xs text-muted-foreground">{action.labelHi}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Manuals */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg lg:text-xl font-medium text-foreground">Recent Manuals</h2>
            <button
              onClick={() => router.push("/manuals")}
              className="text-sm text-primary font-medium"
            >
              See all
            </button>
          </div>
          <div className="space-y-3">
            {recentManuals.map((manual) => (
              <button
                key={manual.id}
                onClick={() => router.push(`/manual/${manual.id}`)}
                className="w-full p-4 lg:p-5 bg-card border border-border rounded-xl flex items-center gap-4 hover:bg-muted/20 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="font-medium text-foreground truncate">{manual.name}</div>
                  <div className="text-sm text-muted-foreground">{manual.category}</div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                  <Clock className="w-3 h-3" />
                  {manual.lastOpened}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
