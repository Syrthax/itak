"use client";

import { useEffect } from "react";
import { storageGet } from "@/lib/storage";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = storageGet("itak-dark-mode");
    const dark = saved === null ? true : saved === "true";
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  return <>{children}</>;
}
