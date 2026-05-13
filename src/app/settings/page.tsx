"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "@/components/AppLayout";
import { Moon, Sun, Globe, Mic, Bell, Shield, LogOut, User, ChevronRight } from "lucide-react";
import { storageGet, storageSet, storageRemove } from "@/lib/storage";

export default function SettingsPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(true);
  const [language, setLanguage] = useState("EN/HI");
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    const saved = storageGet("itak-dark-mode");
    setIsDark(saved === null ? true : saved === "true");
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    storageSet("itak-dark-mode", String(next));
    document.documentElement.classList.toggle("dark", next);
  };

  const handleLogout = () => {
    storageRemove("itak-logged-in");
    router.replace("/login");
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors ${value ? "bg-primary" : "bg-muted"}`}
    >
      <span
        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform shadow ${
          value ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <AppLayout>
      <div className="h-full overflow-y-auto bg-background">
        <div className="p-6 lg:p-8 space-y-6 max-w-2xl mx-auto">
          <div>
            <h1 className="text-2xl lg:text-3xl font-semibold text-foreground">Settings</h1>
            <p className="text-muted-foreground mt-1">सेटिंग्स</p>
          </div>

          <div className="p-5 bg-card border border-border rounded-xl flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-7 h-7 text-primary" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Worker ID: W-1042</p>
              <p className="text-sm text-muted-foreground">Production Floor · Shift A</p>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide px-1">Appearance</h2>
            <div className="bg-card border border-border rounded-xl divide-y divide-border">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  {isDark ? <Moon className="w-5 h-5 text-muted-foreground" /> : <Sun className="w-5 h-5 text-muted-foreground" />}
                  <div>
                    <p className="text-sm font-medium text-foreground">Dark Mode</p>
                    <p className="text-xs text-muted-foreground">डार्क मोड</p>
                  </div>
                </div>
                <Toggle value={isDark} onChange={toggleDark} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide px-1">Language</h2>
            <div className="bg-card border border-border rounded-xl divide-y divide-border">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">App Language</p>
                    <p className="text-xs text-muted-foreground">ऐप भाषा</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {["EN", "HI", "EN/HI"].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                        language === lang ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide px-1">Preferences</h2>
            <div className="bg-card border border-border rounded-xl divide-y divide-border">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Mic className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Voice Input</p>
                    <p className="text-xs text-muted-foreground">वॉयस इनपुट</p>
                  </div>
                </div>
                <Toggle value={voiceEnabled} onChange={() => setVoiceEnabled(!voiceEnabled)} />
              </div>
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Notifications</p>
                    <p className="text-xs text-muted-foreground">सूचनाएं</p>
                  </div>
                </div>
                <Toggle value={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide px-1">Security</h2>
            <div className="bg-card border border-border rounded-xl divide-y divide-border">
              <button className="w-full flex items-center justify-between p-4 hover:bg-muted/20 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <p className="text-sm font-medium text-foreground">Change PIN</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full p-4 bg-destructive/10 border border-destructive/20 rounded-xl flex items-center justify-center gap-3 text-destructive font-medium hover:bg-destructive/20 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Sign Out / साइन आउट
          </button>

          <p className="text-center text-xs text-muted-foreground pb-4">
            Itak v1.0.0 · AI Manual Assistant
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
