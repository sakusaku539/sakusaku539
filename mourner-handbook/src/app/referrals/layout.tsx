"use client";
import { DashboardNav } from "@/components/DashboardNav";
import { ToastProvider } from "@/components/Toast";

export default function ReferralsLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-bg">
        <DashboardNav />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
      </div>
    </ToastProvider>
  );
}
