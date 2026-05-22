import { prisma } from "@/lib/prisma";
import VideoCard from "@/components/videos/video-card";

export default async function VideosPage() {
  const videos = await prisma.video.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="kugua-container kugua-section">
      <h1 className="text-2xl font-bold mb-8">视频</h1>
      {videos.length === 0 ? (
        <p className="text-muted-foreground">暂无视频</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </div>
      )}
    </div>
  );
}
