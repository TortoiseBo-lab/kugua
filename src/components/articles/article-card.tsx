import Link from "next/link";
import { Card } from "@/components/ui/card";

interface ArticleCardProps {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  createdAt: Date;
}

export default function ArticleCard({ title, slug, excerpt, coverImage, createdAt }: ArticleCardProps) {
  return (
    <Link href={`/articles/${slug}`}>
      <Card className="kugua-card overflow-hidden">
        {coverImage && (
          <div className="aspect-video -mx-6 -mt-6 mb-4 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coverImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        {excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{excerpt}</p>
        )}
        <p className="text-xs text-muted-foreground">
          {new Date(createdAt).toLocaleDateString("zh-CN")}
        </p>
      </Card>
    </Link>
  );
}
