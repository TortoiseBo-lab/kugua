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
  const material = await prisma.material.findUnique({ where: { id: parseInt(id) } });
  if (!material) {
    return NextResponse.json({ error: "资料不存在" }, { status: 404 });
  }
  return NextResponse.json(material);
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
  const material = await prisma.material.update({
    where: { id: parseInt(id) },
    data: {
      title: body.title,
      description: body.description || null,
      fileUrl: body.fileUrl,
      fileSize: body.fileSize || null,
      fileType: body.fileType || null,
      published: body.published ?? false,
    },
  });
  return NextResponse.json(material);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }
  const { id } = await params;
  await prisma.material.delete({ where: { id: parseInt(id) } });
  return NextResponse.json({ success: true });
}
