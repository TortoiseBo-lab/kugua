import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus, Edit } from "lucide-react";

export default async function AdminArticlesPage() {
  const articles = await prisma.article.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">文章管理</h1>
        <Link href="/admin/articles/new" className={buttonVariants()}>
          <Plus className="w-4 h-4 mr-2" />
          新建文章
        </Link>
      </div>

      <div className="kugua-card overflow-hidden p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">标题</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">状态</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">创建时间</th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id} className="border-b border-border last:border-0">
                <td className="p-4">
                  <p className="font-medium">{article.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">/{article.slug}</p>
                </td>
                <td className="p-4">
                  <Badge variant={article.published ? "default" : "secondary"}>
                    {article.published ? "已发布" : "草稿"}
                  </Badge>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(article.createdAt).toLocaleDateString("zh-CN")}
                </td>
                <td className="p-4 text-right">
                  <Link href={`/admin/articles/${article.id}/edit`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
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
