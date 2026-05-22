import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

async function checkAdmin() {
  const session = await auth();
  return !!(session?.user && session.user.role === "ADMIN");
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const video = await prisma.video.findUnique({ where: { id: parseInt(id) } });
  if (!video) {
    return NextResponse.json({ error: "视频不存在" }, { status: 404 });
  }
  return NextResponse.json(video);
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const video = await prisma.video.update({
    where: { id: parseInt(id) },
    data: {
      title: body.title,
      description: body.description || null,
      fileUrl: body.fileUrl,
      thumbnail: body.thumbnail || null,
      published: body.published ?? false,
      sortOrder: body.sortOrder ?? 0,
    },
  });
  return NextResponse.json(video);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }
  const { id } = await params;
  await prisma.video.delete({ where: { id: parseInt(id) } });
  return NextResponse.json({ success: true });
}
