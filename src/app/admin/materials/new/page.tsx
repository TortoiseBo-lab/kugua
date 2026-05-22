"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Alert } from "@/components/ui/alert";

export default function NewMaterialPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [published, setPublished] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      description: (formData.get("description") as string) || undefined,
      fileUrl: formData.get("fileUrl") as string,
      fileSize: parseInt(formData.get("fileSize") as string) || undefined,
      fileType: (formData.get("fileType") as string) || undefined,
      published,
    };

    try {
      const res = await fetch("/api/materials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json();
        setError(result.error || "创建失败");
        return;
      }

      router.push("/admin/materials");
      router.refresh();
    } catch {
      setError("网络错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">新建资料</h1>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        {error && <Alert variant="destructive">{error}</Alert>}

        <div className="space-y-2">
          <Label htmlFor="title">标题</Label>
          <Input id="title" name="title" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">描述</Label>
          <Textarea id="description" name="description" rows={2} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fileUrl">文件 URL</Label>
          <Input id="fileUrl" name="fileUrl" placeholder="/uploads/materials/..." required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fileType">文件类型</Label>
            <Input id="fileType" name="fileType" placeholder="PDF / MP4 / ZIP" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fileSize">文件大小（字节）</Label>
            <Input id="fileSize" name="fileSize" type="number" placeholder="1024" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Switch id="published" checked={published} onCheckedChange={setPublished} />
          <Label htmlFor="published">发布</Label>
        </div>

        <Button type="submit" disabled={loading}>
          {loading ? "保存中..." : "保存"}
        </Button>
      </form>
    </div>
  );
}
