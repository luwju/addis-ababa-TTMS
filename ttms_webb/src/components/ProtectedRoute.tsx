"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: string[];
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user"); // assuming you store user info on login
    if (!user) {
      router.push("/login");
      return;
    }

    const parsedUser = JSON.parse(user);
    if (!allowedRoles.includes(parsedUser.role)) {
      router.push("/login"); // not authorized
    }
  }, [router, allowedRoles]);

  return <>{children}</>;
}
