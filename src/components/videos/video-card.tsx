import Link from "next/link";
import { Card } from "@/components/ui/card";

interface VideoCardProps {
  id: number;
  title: string;
  description: string | null;
  thumbnail: string | null;
}

export default function VideoCard({ id, title, description, thumbnail }: VideoCardProps) {
  return (
    <Link href={`/videos/${id}`}>
      <Card className="kugua-card overflow-hidden">
        <div className="aspect-video -mx-6 -mt-6 mb-4 bg-muted relative overflow-hidden">
          {thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
          )}
        </div>
        <h3 className="font-semibold mb-1 line-clamp-1">{title}</h3>
        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        )}
      </Card>
    </Link>
  );
}
