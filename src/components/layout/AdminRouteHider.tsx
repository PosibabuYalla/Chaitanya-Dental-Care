"use client";

import { usePathname } from "next/navigation";

export default function AdminRouteHider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/bookings")) return null;
  return <>{children}</>;
}
