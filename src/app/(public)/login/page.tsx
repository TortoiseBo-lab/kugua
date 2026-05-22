import LoginForm from "@/components/auth/login-form";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">登录</h1>
          <p className="text-sm text-muted-foreground mt-1">
            欢迎回来，请登录您的账号
          </p>
        </div>
        <div className="kugua-card">
          <LoginForm />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          还没有账号？{" "}
          <Link href="/register" className="text-primary hover:underline">
            申请加入
          </Link>
        </p>
      </div>
    </div>
  );
}
