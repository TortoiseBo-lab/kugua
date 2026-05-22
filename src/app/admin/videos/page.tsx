import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Edit } from "lucide-react";

export default async function AdminVideosPage() {
  const videos = await prisma.video.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">视频管理</h1>
        <Link href="/admin/videos/new" className={buttonVariants()}>
          <Plus className="w-4 h-4 mr-2" />
          新建视频
        </Link>
      </div>

      <div className="kugua-card overflow-hidden p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">标题</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">顺序</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">状态</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">创建时间</th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody>
            {videos.map((video) => (
              <tr key={video.id} className="border-b border-border last:border-0">
                <td className="p-4 font-medium">{video.title}</td>
                <td className="p-4 text-sm text-muted-foreground">{video.sortOrder}</td>
                <td className="p-4">
                  <Badge variant={video.published ? "default" : "secondary"}>
                    {video.published ? "已发布" : "草稿"}
                  </Badge>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(video.createdAt).toLocaleDateString("zh-CN")}
                </td>
                <td className="p-4 text-right">
                  <Link href={`/admin/videos/${video.id}/edit`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
                    <Edit className="w-4 h-4" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
