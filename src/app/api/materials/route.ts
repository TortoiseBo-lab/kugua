import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

async function checkAdmin() {
  const session = await auth();
  return !!(session?.user && session.user.role === "ADMIN");
}

export async function GET() {
  const materials = await prisma.material.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(materials);
}

export async function POST(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }

  const body = await req.json();
  const material = await prisma.material.create({
    data: {
      title: body.title,
      description: body.description || null,
      fileUrl: body.fileUrl,
      fileSize: body.fileSize || null,
      fileType: body.fileType || null,
      published: body.published ?? false,
    },
  });

  return NextResponse.json(material, { status: 201 });
}
