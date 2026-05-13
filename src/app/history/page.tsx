"use client";

import AppLayout from "@/components/AppLayout";
import { MessageSquare, Mic, BookOpen, Clock } from "lucide-react";

const historyGroups = [
  {
    date: "Today",
    items: [
      { id: 1, type: "voice", title: "How to calibrate CNC machine?", time: "10:32 AM", response: "Found in CNC Machine Manual, Section 3.2" },
      { id: 2, type: "chat", title: "Safety procedure for electrical panels", time: "09:15 AM", response: "Refer to Safety Procedures, Chapter 4" },
    ],
  },
  {
    date: "Yesterday",
    items: [
      { id: 3, type: "manual", title: "Opened: Hydraulic Press Guide", time: "03:45 PM", response: "Read pages 32–41" },
      { id: 4, type: "voice", title: "Error code E-42 troubleshoot", time: "11:20 AM", response: "Re-home axes — resolved in CNC Manual Appendix B" },
      { id: 5, type: "chat", title: "Maintenance schedule for Q1", time: "08:55 AM", response: "Preventive Maintenance Schedule extracted" },
    ],
  },
  {
    date: "3 days ago",
    items: [
      { id: 6, type: "manual", title: "Opened: Safety Procedures", time: "02:10 PM", response: "Read full document" },
    ],
  },
];

const typeIcon = {
  voice: Mic,
  chat: MessageSquare,
  manual: BookOpen,
};

const typeBg = {
  voice: "bg-primary/10 text-primary",
  chat: "bg-blue-500/10 text-blue-500",
  manual: "bg-amber-500/10 text-amber-500",
};

export default function HistoryPage() {
  return (
    <AppLayout>
      <div className="h-full overflow-y-auto bg-background">
        <div className="p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">History</h1>
            <p className="text-muted-foreground mt-1">इतिहास · Your recent activity</p>
          </div>

          {historyGroups.map((group) => (
            <div key={group.date}>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <h2 className="text-sm font-medium text-muted-foreground">{group.date}</h2>
              </div>
              <div className="space-y-3">
                {group.items.map((item) => {
                  const Icon = typeIcon[item.type as keyof typeof typeIcon];
                  return (
                    <div
                      key={item.id}
                      className="p-4 lg:p-5 bg-card border border-border rounded-xl flex items-start gap-4"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${typeBg[item.type as keyof typeof typeBg]}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{item.response}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
