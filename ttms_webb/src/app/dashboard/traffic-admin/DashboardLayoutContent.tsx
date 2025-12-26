import React from "react";

export default function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 p-6 shadow-md">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">Traffic Admin</h2>
        <ul className="mt-4 flex flex-col gap-2">
          <li><a href="/dashboard/traffic-admin" className="hover:underline">Dashboard</a></li>
          <li><a href="/dashboard/traffic-admin/reports" className="hover:underline">Reports</a></li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
