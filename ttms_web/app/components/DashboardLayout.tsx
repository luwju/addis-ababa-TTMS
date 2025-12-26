// app/components/DashboardLayout.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      router.push('/login');
    } else {
      setUser(JSON.parse(userStr));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-800 text-white">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="mt-2">Role: {user.role}</p>
        </div>
        <nav className="mt-6">
          {user.role === 'ADMIN' && (
            <>
              <Link href="/dashboard/admin" className="block py-2 px-4 hover:bg-gray-700">
                User Management
              </Link>
              <Link href="/dashboard/admin/incidents" className="block py-2 px-4 hover:bg-gray-700">
                Incidents
              </Link>
              <Link href="/dashboard/admin/events" className="block py-2 px-4 hover:bg-gray-700">
                Events
              </Link>
            </>
          )}
          {user.role === 'TRAFFIC_MANAGER' && (
            <>
              <Link href="/dashboard/traffic-manager" className="block py-2 px-4 hover:bg-gray-700">
                Incidents
              </Link>
              <Link href="/dashboard/traffic-manager/map" className="block py-2 px-4 hover:bg-gray-700">
                Map
              </Link>
            </>
          )}
          {user.role === 'CITY_ADMINISTRATOR' && (
            <>
              <Link href="/dashboard/city-administrator" className="block py-2 px-4 hover:bg-gray-700">
                Events
              </Link>
              <Link href="/dashboard/city-administrator/history" className="block py-2 px-4 hover:bg-gray-700">
                History
              </Link>
            </>
          )}
        </nav>
        <button onClick={handleLogout} className="absolute bottom-4 left-4 px-4 py-2 bg-red-600 rounded">
          Logout
        </button>
      </aside>
      <main className="flex-1 p-6 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}