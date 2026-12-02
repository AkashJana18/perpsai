"use client";

import type { ReactNode } from "react";
import { Sidebar } from "@/components/shell/sidebar";
import { Header } from "@/components/shell/header";
import { BottomNav } from "@/components/shell/bottom-nav";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-page-bg">
      <Sidebar />
      <div className="lg:pl-56">
        <Header />
        <main className="px-4 pb-20 pt-4 sm:px-6 lg:pb-8">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
