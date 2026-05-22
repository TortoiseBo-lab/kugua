"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Alert } from "@/components/ui/alert";

export default function EditMaterialPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [fileSize, setFileSize] = useState(0);
  const [fileType, setFileType] = useState("");
  const [published, setPublished] = useState(false);

  useEffect(() => {
    fetch(`/api/materials/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setDescription(data.description || "");
        setFileUrl(data.fileUrl);
        setFileSize(data.fileSize || 0);
        setFileType(data.fileType || "");
        setPublished(data.published);
      })
      .catch(() => setError("加载失败"))
      .finally(() => setFetching(false));
  }, [params.id]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch(`/api/materials/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || undefined,
          fileUrl,
          fileSize: fileSize || undefined,
          fileType: fileType || undefined,
          published,
        }),
      });

      if (!res.ok) {
        const result = await res.json();
        setError(result.error || "保存失败");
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

  if (fetching) return <div className="text-muted-foreground">加载中...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">编辑资料</h1>
      <form onSubmit={handleSubmit} className="max-w-xl space-y-4">
        {error && <Alert variant="destructive">{error}</Alert>}

        <div className="space-y-2">
          <Label htmlFor="title">标题</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">描述</Label>
          <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={2} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fileUrl">文件 URL</Label>
          <Input id="fileUrl" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fileType">文件类型</Label>
            <Input id="fileType" value={fileType} onChange={(e) => setFileType(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fileSize">文件大小（字节）</Label>
            <Input id="fileSize" type="number" value={fileSize} onChange={(e) => setFileSize(parseInt(e.target.value) || 0)} />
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
