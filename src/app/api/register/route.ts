import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = registerSchema.parse(body);

    // 检查邮箱是否已被注册
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existingUser) {
      return NextResponse.json({ error: "该邮箱已被注册" }, { status: 400 });
    }

    // 检查是否有待审批的申请
    const existingRequest = await prisma.membershipRequest.findUnique({
      where: { email: data.email },
    });
    if (existingRequest) {
      return NextResponse.json(
        { error: "该邮箱已提交申请，请等待审核" },
        { status: 400 }
      );
    }

    const hashedPassword = await hash(data.password, 12);

    await prisma.membershipRequest.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
      },
    });

    return NextResponse.json(
      { message: "注册成功，请等待管理员审核" },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "注册失败，请稍后重试" }, { status: 500 });
  }
}
