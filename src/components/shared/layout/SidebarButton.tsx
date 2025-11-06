"use client";

import { ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";

interface SidebarButtonProps {
  icon?: ReactNode;
  label: string;
  path: string;
  collapsed?: boolean;
}

export default function SidebarButton({ icon, label, path, collapsed }: SidebarButtonProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isActive = pathname === path || (pathname === "/" && path === "/");

  return (
    <button
      onClick={() => router.push(path)}
      className={`flex items-center gap-2 sm:gap-4 w-full text-left p-2 sm:p-4 rounded-l-lg transition-colors cursor-pointer ${
        isActive
          ? "bg-primary-400 border-r-6 border-primary-500 text-primary-500 font-semibold"
          : "text-gray-700 hover:bg-gray-100"
      } ${collapsed ? "justify-center" : ""}`}
    >
      {icon && <span className="text-lg sm:text-xl text-primary-300 flex-shrink-0">{icon}</span>}
      {!collapsed && <span className="text-sm sm:text-base truncate">{label}</span>}
    </button>
  );
}
