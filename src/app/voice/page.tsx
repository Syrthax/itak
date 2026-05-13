"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { Mic, X, MessageSquare } from "lucide-react";

export default function VoicePage() {
  const router = useRouter();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const toggleListening = () => {
    setIsListening((prev) => !prev);
    if (!isListening) {
      setTimeout(() => {
        setTranscript("How do I calibrate the CNC machine?");
        setIsListening(false);
      }, 3000);
    }
  };

  return (
    <AppLayout>
      <div className="h-screen overflow-y-auto bg-background flex flex-col">
        <div className="flex items-center justify-between p-6 lg:p-8 border-b border-border">
          <div>
            <h1 className="text-xl lg:text-2xl font-semibold text-foreground">Voice Assistant</h1>
            <p className="text-sm text-muted-foreground">वॉयस असिस्टेंट</p>
          </div>
          <button
            onClick={() => router.push("/chat")}
            className="p-2 rounded-xl bg-muted text-muted-foreground hover:text-foreground transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-8">
          <div className="text-center space-y-2">
            <p className="text-muted-foreground">
              {isListening ? "Listening... / सुन रहा हूँ..." : "Tap to speak / बोलने के लिए टैप करें"}
            </p>
          </div>

          <button
            onClick={toggleListening}
            className={`w-36 h-36 lg:w-44 lg:h-44 rounded-full flex items-center justify-center transition-all ${
              isListening
                ? "bg-destructive shadow-[0_0_0_20px_rgba(220,38,38,0.15)]"
                : "bg-primary shadow-[0_0_0_16px_rgba(37,111,74,0.15)] hover:shadow-[0_0_0_24px_rgba(37,111,74,0.2)]"
            }`}
          >
            {isListening ? (
              <X className="w-16 h-16 lg:w-20 lg:h-20 text-white" />
            ) : (
              <Mic className="w-16 h-16 lg:w-20 lg:h-20 text-primary-foreground" />
            )}
          </button>

          {transcript && (
            <div className="w-full max-w-md p-4 bg-card border border-border rounded-2xl">
              <p className="text-xs text-muted-foreground mb-1">You said:</p>
              <p className="text-foreground font-medium">&ldquo;{transcript}&rdquo;</p>
              <button
                onClick={() => router.push("/chat")}
                className="mt-3 w-full py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium"
              >
                Get Answer
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            {["Machine not starting", "Error code E-42", "Maintenance schedule", "Safety procedures"].map((hint) => (
              <button
                key={hint}
                className="p-3 bg-card border border-border rounded-xl text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors text-left"
              >
                {hint}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
