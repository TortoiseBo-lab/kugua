import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { NextResponse } from "next/server";

// 轻量级 auth 配置（不依赖 Prisma，可在 Edge Runtime 运行）
const { auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "邮箱", type: "email" },
        password: { label: "密码", type: "password" },
      },
      authorize: async () => {
        // middleware 不会调用 authorize，此函数仅满足类型要求
        return null;
      },
    }),
  ],
  session: { strategy: "jwt" },
});

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;

  // 公开路径
  const publicUrls = ["/", "/login", "/register", "/about", "/api/auth", "/api/register"];
  if (publicUrls.some((url) => pathname === url || pathname.startsWith(url + "/"))) {
    return;
  }

  // 静态资源
  if (pathname.startsWith("/_next") || pathname.startsWith("/uploads") || pathname.startsWith("/favicon")) {
    return;
  }

  // 管理后台 - 需要 ADMIN 角色
  if (pathname.startsWith("/admin")) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (role !== "ADMIN") {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return;
  }

  // API 路由保护（除公开的以外）
  if (pathname.startsWith("/api/")) {
    if (!isLoggedIn) {
      return NextResponse.json({ error: "未登录" }, { status: 401 });
    }
    if (pathname.startsWith("/api/users") || pathname.startsWith("/api/requests")) {
      if (role !== "ADMIN") {
        return NextResponse.json({ error: "无权限" }, { status: 403 });
      }
    }
    return;
  }

  // 会员页面保护
  const memberPaths = ["/articles", "/videos", "/materials"];
  if (memberPaths.some((p) => pathname.startsWith(p))) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return;
  }
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|uploads).*)"],
};
