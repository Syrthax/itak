"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Factory, Home, BookOpen, Clock, Settings, Mic, MessageSquare, User } from "lucide-react";

const navItems = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/voice", label: "Voice Assistant", icon: Mic },
  { href: "/chat", label: "Chat", icon: MessageSquare },
  { href: "/manuals", label: "Manuals", icon: BookOpen },
  { href: "/history", label: "History", icon: Clock },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-sidebar border-r border-sidebar-border fixed left-0 top-0 bottom-0">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Factory className="w-5 h-5 text-primary-foreground" strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-sidebar-foreground">Itak</h1>
            <p className="text-xs text-muted-foreground">AI Manual Assistant</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                active
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">Worker</p>
            <p className="text-xs text-muted-foreground truncate">Production Floor</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
