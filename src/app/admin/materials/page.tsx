import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Edit } from "lucide-react";

function formatSize(bytes: number | null): string {
  if (!bytes) return "-";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default async function AdminMaterialsPage() {
  const materials = await prisma.material.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">资料管理</h1>
        <Link href="/admin/materials/new" className={buttonVariants()}>
          <Plus className="w-4 h-4 mr-2" />
          新建资料
        </Link>
      </div>

      <div className="kugua-card overflow-hidden p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">标题</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">类型</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">大小</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">状态</th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((material) => (
              <tr key={material.id} className="border-b border-border last:border-0">
                <td className="p-4 font-medium">{material.title}</td>
                <td className="p-4 text-sm text-muted-foreground">{material.fileType || "-"}</td>
                <td className="p-4 text-sm text-muted-foreground">{formatSize(material.fileSize)}</td>
                <td className="p-4">
                  <Badge variant={material.published ? "default" : "secondary"}>
                    {material.published ? "已发布" : "草稿"}
                  </Badge>
                </td>
                <td className="p-4 text-right">
                  <Link href={`/admin/materials/${material.id}/edit`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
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
