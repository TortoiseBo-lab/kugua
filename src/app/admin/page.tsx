import { prisma } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { Users, FileText, Video, Archive, UserCheck } from "lucide-react";
import Link from "next/link";

async function getStats() {
  const [users, articles, videos, materials, pendingRequests] = await Promise.all([
    prisma.user.count({ where: { role: "MEMBER" } }),
    prisma.article.count(),
    prisma.video.count(),
    prisma.material.count(),
    prisma.membershipRequest.count({ where: { status: "PENDING" } }),
  ]);
  return { users, articles, videos, materials, pendingRequests };
}

const statCards = [
  { label: "会员数", key: "users" as const, icon: Users, href: "/admin/users", color: "text-blue-600" },
  { label: "文章", key: "articles" as const, icon: FileText, href: "/admin/articles", color: "text-green-600" },
  { label: "视频", key: "videos" as const, icon: Video, href: "/admin/videos", color: "text-purple-600" },
  { label: "资料", key: "materials" as const, icon: Archive, href: "/admin/materials", color: "text-orange-600" },
  { label: "待审批", key: "pendingRequests" as const, icon: UserCheck, href: "/admin/requests", color: "text-red-600" },
];

export default async function AdminDashboard() {
  const stats = await getStats();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">仪表盘</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          const value = stats[card.key];
          return (
            <Link key={card.key} href={card.href}>
              <Card className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{card.label}</p>
                    <p className="text-3xl font-bold mt-1">{value}</p>
                  </div>
                  <Icon className={`w-8 h-8 ${card.color} opacity-80`} />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
