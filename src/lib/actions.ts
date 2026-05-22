"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function deleteUser(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("无权限");
  }

  const id = parseInt(formData.get("id") as string);
  await prisma.user.delete({ where: { id } });
  revalidatePath("/admin/users");
}

export async function approveRequest(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("无权限");
  }

  const id = parseInt(formData.get("id") as string);
  const request = await prisma.membershipRequest.findUnique({
    where: { id },
  });

  if (!request || request.status !== "PENDING") {
    throw new Error("请求不存在或已处理");
  }

  await prisma.$transaction([
    prisma.user.create({
      data: {
        name: request.name,
        email: request.email,
        password: request.password,
        role: "MEMBER",
      },
    }),
    prisma.membershipRequest.update({
      where: { id },
      data: { status: "APPROVED" },
    }),
  ]);

  revalidatePath("/admin/requests");
  revalidatePath("/admin/users");
}

export async function rejectRequest(formData: FormData) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("无权限");
  }

  const id = parseInt(formData.get("id") as string);
  await prisma.membershipRequest.update({
    where: { id },
    data: { status: "REJECTED" },
  });

  revalidatePath("/admin/requests");
}
