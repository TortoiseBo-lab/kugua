import { prisma } from "@/lib/prisma";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus } from "lucide-react";
import { deleteUser } from "@/lib/actions";
import { DeleteButton } from "@/components/admin/delete-button";

export default async function AdminUsersPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">用户管理</h1>
        <Link href="/admin/users/new" className={buttonVariants()}>
          <Plus className="w-4 h-4 mr-2" />
          新建用户
        </Link>
      </div>

      <div className="kugua-card overflow-hidden p-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">ID</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">姓名</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">邮箱</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">角色</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">注册时间</th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">操作</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-border last:border-0">
                <td className="p-4 text-sm">{user.id}</td>
                <td className="p-4 text-sm font-medium">{user.name}</td>
                <td className="p-4 text-sm text-muted-foreground">{user.email}</td>
                <td className="p-4">
                  <Badge variant={user.role === "ADMIN" ? "default" : "secondary"}>
                    {user.role === "ADMIN" ? "管理员" : "会员"}
                  </Badge>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(user.createdAt).toLocaleDateString("zh-CN")}
                </td>
                <td className="p-4 text-right">
                  {user.role !== "ADMIN" && (
                    <form action={deleteUser}>
                      <input type="hidden" name="id" value={user.id} />
                      <DeleteButton />
                    </form>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
