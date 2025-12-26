"use client";

import ProtectedRoute from "../../../components/ProtectedRoute";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  return <main className="p-6">{children}</main>; // add padding or styling as needed
}

interface TrafficAdminLayoutProps {
  children: React.ReactNode;
}

export default function TrafficAdminLayout({ children }: TrafficAdminLayoutProps) {
  return (
    <ProtectedRoute allowedRoles={["traffic"]}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </ProtectedRoute>
  );
}
