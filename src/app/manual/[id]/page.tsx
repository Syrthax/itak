"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { ArrowLeft, BookOpen, Mic, Search, ChevronRight, Bookmark } from "lucide-react";

const manualData: Record<string, { name: string; category: string; pages: number; sections: { title: string; content: string }[] }> = {
  "1": {
    name: "CNC Machine Manual",
    category: "Production",
    pages: 142,
    sections: [
      { title: "1. Safety Precautions", content: "Always wear appropriate PPE. Ensure the machine is in standby mode before any maintenance. Keep the work area clean and free of obstacles." },
      { title: "2. Machine Overview", content: "The CNC machine model XR-500 is a high-precision machining center. Key components include the spindle motor, tool changer, coolant system, and control panel." },
      { title: "3. Calibration Procedure", content: "Step 1: Enter standby mode. Step 2: Navigate to Settings > Calibration. Step 3: Select Auto-Calibration and follow the on-screen wizard. Step 4: Verify calibration with test cut." },
      { title: "4. Troubleshooting", content: "E-01: Spindle overload — reduce feed rate. E-42: Position error — re-home axes. E-99: Communication fault — restart controller." },
    ],
  },
  "2": {
    name: "Safety Procedures",
    category: "Safety",
    pages: 68,
    sections: [
      { title: "1. Personal Protective Equipment", content: "Mandatory PPE includes safety glasses, steel-toed boots, high-visibility vest, and hearing protection in designated areas." },
      { title: "2. Emergency Procedures", content: "In case of emergency, press the nearest red E-STOP button. Evacuate via marked green exit routes. Assemble at the designated muster point." },
      { title: "3. Fire Safety", content: "Fire extinguishers are located every 15 meters. ABC-rated extinguishers for electrical fires. Do not use water on electrical fires." },
      { title: "4. Reporting Incidents", content: "All incidents must be reported within 24 hours. Use the incident report form (Form INC-001). Notify your supervisor immediately." },
    ],
  },
};

export default function ManualViewerPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = React.use(params);
  const manual = manualData[id] ?? manualData["1"];

  return (
    <AppLayout>
      <div className="h-screen flex flex-col bg-background">
        <div className="flex items-center gap-4 p-4 lg:p-6 border-b border-border shrink-0">
          <button onClick={() => router.back()} className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-semibold text-foreground truncate">{manual.name}</h1>
            <p className="text-xs text-muted-foreground">{manual.category} · {manual.pages} pages</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground">
              <Bookmark className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8 max-w-4xl mx-auto space-y-6">
            <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl flex items-center gap-3">
              <Mic className="w-5 h-5 text-primary shrink-0" />
              <p className="text-sm text-foreground">Ask AI about this manual</p>
              <button
                onClick={() => router.push("/voice")}
                className="ml-auto flex items-center gap-1 text-sm text-primary font-medium shrink-0"
              >
                Ask <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {manual.sections.map((section, idx) => (
              <div key={idx} className="space-y-3">
                <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
                <div className="p-5 bg-card border border-border rounded-xl">
                  <p className="text-foreground leading-relaxed">{section.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
