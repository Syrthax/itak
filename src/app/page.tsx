"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Factory } from "lucide-react";
import { storageGet } from "@/lib/storage";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      const loggedIn = storageGet("itak-logged-in");
      router.replace(loggedIn === "true" ? "/home" : "/login");
    }, 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="h-screen w-full bg-[#0F1115] flex flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="w-24 h-24 rounded-2xl bg-[#256F4A] flex items-center justify-center">
          <Factory className="w-14 h-14 text-white" strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-white mb-2">Itak</h1>
          <p className="text-[#9CA3AF] text-base">AI Manual Assistant</p>
        </div>
      </div>
      <div className="absolute bottom-12">
        <div className="w-8 h-8 border-[3px] border-[#256F4A] border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}
