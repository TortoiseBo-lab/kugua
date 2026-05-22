import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-muted-foreground mb-8">页面未找到</p>
        <Link href="/" className={buttonVariants()}>
          返回首页
        </Link>
      </div>
    </div>
  );
}
