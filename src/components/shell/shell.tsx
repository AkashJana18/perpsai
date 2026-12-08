"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Sidebar } from "@/components/shell/sidebar";
import { Header } from "@/components/shell/header";
import { BottomNav } from "@/components/shell/bottom-nav";

function AmbientGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 130% 85% at 50% -15%, rgba(0,0,0,0.5) 0%, transparent 58%), radial-gradient(720px 480px at 12% -12%, rgba(217,164,65,0.10), transparent 65%), radial-gradient(640px 460px at 96% 112%, rgba(143,106,30,0.13), transparent 65%), radial-gradient(420px 320px at 78% 28%, rgba(242,199,110,0.05), transparent 70%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(#000 40%, transparent)",
          WebkitMaskImage: "linear-gradient(#000 40%, transparent)",
        }}
      />
    </div>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-page-bg">
      <AmbientGlow />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className={collapsed ? "lg:pl-16" : "lg:pl-56"}>
        <Header />
        <main className="px-4 pb-20 pt-4 sm:px-6 lg:pb-8">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
