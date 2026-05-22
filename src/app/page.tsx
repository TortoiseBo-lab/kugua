import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-secondary to-background kugua-section">
        <div className="kugua-container text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            欢迎来到<span className="text-primary">苦瓜</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            一个清新简洁的会员专属内容平台。
            在这里，你可以阅读深度文章、观看独家视频、下载精选资料。
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/register" className={buttonVariants({ size: "lg" })}>
              立即加入
            </Link>
            <Link href="/about" className={buttonVariants({ variant: "outline", size: "lg" })}>
              了解更多
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="kugua-section">
        <div className="kugua-container">
          <h2 className="text-2xl font-bold text-center mb-12">会员权益</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-lg font-semibold mb-2">精选文章</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                深度原创文章，涵盖行业洞察、经验分享、技术教程
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-lg font-semibold mb-2">独家视频</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                会员专属视频内容，涵盖课程、讲座、实操演示
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="text-lg font-semibold mb-2">实用资料</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                可下载的资源文件，包括模板、工具、电子书等
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="kugua-section bg-secondary">
        <div className="kugua-container text-center max-w-xl">
          <h2 className="text-2xl font-bold mb-4">立即成为苦瓜会员</h2>
          <p className="text-muted-foreground mb-6">
            提交注册申请，审核通过后即可访问所有会员内容
          </p>
          <Link href="/register" className={buttonVariants({ size: "lg" })}>
            申请加入
          </Link>
        </div>
      </section>
    </div>
  );
}
