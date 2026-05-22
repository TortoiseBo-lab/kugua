import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { approveRequest, rejectRequest } from "@/lib/actions";

export default async function AdminRequestsPage() {
  const requests = await prisma.membershipRequest.findMany({
    where: { status: "PENDING" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">会员审批</h1>

      {requests.length === 0 ? (
        <p className="text-muted-foreground">暂无待审批的申请</p>
      ) : (
        <div className="kugua-card overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">姓名</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">邮箱</th>
                <th className="text-left p-4 text-sm font-medium text-muted-foreground">申请时间</th>
                <th className="text-right p-4 text-sm font-medium text-muted-foreground">操作</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} className="border-b border-border last:border-0">
                  <td className="p-4 text-sm font-medium">{req.name}</td>
                  <td className="p-4 text-sm text-muted-foreground">{req.email}</td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {new Date(req.createdAt).toLocaleDateString("zh-CN")}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <form action={approveRequest}>
                        <input type="hidden" name="id" value={req.id} />
                        <Button type="submit" size="sm" variant="default">
                          批准
                        </Button>
                      </form>
                      <form action={rejectRequest}>
                        <input type="hidden" name="id" value={req.id} />
                        <Button type="submit" size="sm" variant="outline" className="text-destructive">
                          拒绝
                        </Button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
