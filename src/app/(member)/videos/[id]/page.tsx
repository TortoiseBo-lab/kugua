import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function VideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const video = await prisma.video.findUnique({
    where: { id: parseInt(id), published: true },
  });

  if (!video) {
    notFound();
  }

  return (
    <div className="kugua-container kugua-section max-w-4xl">
      <div className="aspect-video bg-black rounded-xl overflow-hidden mb-6">
        <video
          src={video.fileUrl}
          controls
          className="w-full h-full"
          controlsList="nodownload"
        >
          您的浏览器不支持视频播放
        </video>
      </div>
      <h1 className="text-2xl font-bold mb-2">{video.title}</h1>
      {video.description && (
        <p className="text-muted-foreground">{video.description}</p>
      )}
    </div>
  );
}
