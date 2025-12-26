"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type DashboardLayoutProps = {
  children: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();

  // TEMP: determine role from path
  const role = pathname.includes("traffic-admin") ? "traffic" : "city";

  const menuItems =
    role === "traffic"
      ? [
          { label: "Dashboard", path: "/dashboard/traffic-admin" },
          { label: "Traffic Reports", path: "/dashboard/traffic-admin/reports" },
          { label: "Incidents", path: "/dashboard/traffic-admin/incidents" },
        ]
      : [
          { label: "Dashboard", path: "/dashboard/city-admin" },
          { label: "City Analytics", path: "/dashboard/city-admin/analytics" },
          { label: "Transport Reports", path: "/dashboard/city-admin/reports" },
        ];

  const handleLogout = () => {
    // Remove token or clear session
    localStorage.removeItem("token"); 
    router.push("/login"); // Redirect to login page
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with logout */}
      <header className="flex justify-between items-center bg-zinc-900 text-white p-4">
        <h2 className="text-xl font-bold">TTMS Dashboard</h2>
        <button
          onClick={handleLogout}
          className="bg-red-600 px-4 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-zinc-900 text-white p-4">
          <ul className="flex flex-col gap-3">
            {menuItems.map((item) => (
              <li
                key={item.path}
                className={`cursor-pointer px-3 py-2 rounded ${
                  pathname === item.path ? "bg-zinc-700" : "hover:bg-zinc-800"
                }`}
                onClick={() => router.push(item.path)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6 bg-zinc-100">{children}</main>
      </div>
    </div>
  );
}
