"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Alert } from "@/components/ui/alert";

export default function NewVideoPage() {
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
      thumbnail: (formData.get("thumbnail") as string) || undefined,
      sortOrder: parseInt(formData.get("sortOrder") as string) || 0,
      published,
    };

    try {
      const res = await fetch("/api/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const result = await res.json();
        setError(result.error || "创建失败");
        return;
      }

      router.push("/admin/videos");
      router.refresh();
    } catch {
      setError("网络错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">新建视频</h1>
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
          <Label htmlFor="fileUrl">视频文件 URL</Label>
          <Input id="fileUrl" name="fileUrl" placeholder="/uploads/videos/..." required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="thumbnail">缩略图 URL</Label>
          <Input id="thumbnail" name="thumbnail" placeholder="https://..." />
        </div>

        <div className="space-y-2">
          <Label htmlFor="sortOrder">排序（数字越小越靠前）</Label>
          <Input id="sortOrder" name="sortOrder" type="number" defaultValue="0" />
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
