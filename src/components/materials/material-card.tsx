import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";

interface MaterialCardProps {
  id: number;
  title: string;
  description: string | null;
  fileSize: number | null;
  fileType: string | null;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export default function MaterialCard({ id, title, description, fileSize, fileType }: MaterialCardProps) {
  return (
    <Link href={`/materials/${id}`}>
      <Card className="kugua-card flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-1 truncate">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground line-clamp-1 mb-1">{description}</p>
          )}
          <div className="flex items-center gap-2">
            {fileType && <Badge variant="secondary">{fileType}</Badge>}
            {fileSize && (
              <span className="text-xs text-muted-foreground">{formatSize(fileSize)}</span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
