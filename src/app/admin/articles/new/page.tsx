"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Alert } from "@/components/ui/alert";
import RichEditor from "@/components/admin/rich-editor";

export default function NewArticlePage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [published, setPublished] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const title = formData.get("title") as string;
    const slug = formData.get("slug") as string || title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    const excerpt = formData.get("excerpt") as string;
    const coverImage = formData.get("coverImage") as string;

    try {
      const res = await fetch("/api/articles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, slug, content, excerpt, coverImage: coverImage || undefined, published }),
      });

      if (!res.ok) {
        const result = await res.json();
        setError(result.error || "创建失败");
        return;
      }

      router.push("/admin/articles");
      router.refresh();
    } catch {
      setError("网络错误");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">新建文章</h1>
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
        {error && <Alert variant="destructive">{error}</Alert>}

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="title">标题</Label>
            <Input id="title" name="title" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug（留空自动生成）</Label>
            <Input id="slug" name="slug" placeholder="my-article-slug" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">摘要</Label>
          <Textarea id="excerpt" name="excerpt" rows={2} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="coverImage">封面图片 URL</Label>
          <Input id="coverImage" name="coverImage" placeholder="https://..." />
        </div>

        <div className="space-y-2">
          <Label>内容</Label>
          <RichEditor content={content} onChange={setContent} />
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
