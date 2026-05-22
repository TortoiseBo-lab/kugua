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
  const article = await prisma.article.findUnique({
    where: { id: parseInt(id) },
  });

  if (!article) {
    return NextResponse.json({ error: "文章不存在" }, { status: 404 });
  }

  return NextResponse.json(article);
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

  const article = await prisma.article.update({
    where: { id: parseInt(id) },
    data: {
      title: body.title,
      slug: body.slug,
      content: body.content,
      coverImage: body.coverImage || null,
      excerpt: body.excerpt || null,
      published: body.published,
    },
  });

  return NextResponse.json(article);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "无权限" }, { status: 403 });
  }

  const { id } = await params;
  await prisma.article.delete({ where: { id: parseInt(id) } });
  return NextResponse.json({ success: true });
}
