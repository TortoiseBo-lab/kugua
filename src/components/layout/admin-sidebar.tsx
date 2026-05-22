"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  FileText,
  Video,
  Archive,
  UserCheck,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "仪表盘", icon: LayoutDashboard },
  { href: "/admin/users", label: "用户管理", icon: Users },
  { href: "/admin/requests", label: "会员审批", icon: UserCheck },
  { href: "/admin/articles", label: "文章管理", icon: FileText },
  { href: "/admin/videos", label: "视频管理", icon: Video },
  { href: "/admin/materials", label: "资料管理", icon: Archive },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 border-r border-border bg-background shrink-0 hidden md:block">
      <div className="p-4 border-b border-border">
        <Link href="/" className="text-lg font-bold text-primary">
          苦瓜
        </Link>
        <span className="text-xs text-muted-foreground ml-2">管理</span>
      </div>
      <nav className="p-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
