import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

function formatSize(bytes: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default async function MaterialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const material = await prisma.material.findUnique({
    where: { id: parseInt(id), published: true },
  });

  if (!material) {
    notFound();
  }

  return (
    <div className="kugua-container kugua-section max-w-2xl">
      <div className="kugua-card">
        <h1 className="text-2xl font-bold mb-4">{material.title}</h1>
        {material.description && (
          <p className="text-muted-foreground mb-6">{material.description}</p>
        )}
        <div className="flex items-center gap-3 mb-6">
          {material.fileType && <Badge>{material.fileType}</Badge>}
          {material.fileSize && (
            <span className="text-sm text-muted-foreground">
              {formatSize(material.fileSize)}
            </span>
          )}
        </div>
        <a
          href={material.fileUrl}
          download
          className="inline-flex items-center justify-center h-9 gap-1.5 px-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium whitespace-nowrap hover:bg-primary/80 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          下载文件
        </a>
      </div>
    </div>
  );
}
