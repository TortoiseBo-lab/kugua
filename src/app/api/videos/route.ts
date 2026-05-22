import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

async function checkAdmin() {
  const session = await auth();
  return !!(session?.user && session.user.role === "ADMIN");
}

export async function GET() {
  const videos = await prisma.video.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(videos);
}

export async function POST(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }

  const body = await req.json();
  const video = await prisma.video.create({
    data: {
      title: body.title,
      description: body.description || null,
      fileUrl: body.fileUrl,
      thumbnail: body.thumbnail || null,
      published: body.published ?? false,
      sortOrder: body.sortOrder ?? 0,
    },
  });

  return NextResponse.json(video, { status: 201 });
}
