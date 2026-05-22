export default function AboutPage() {
  return (
    <div className="kugua-container kugua-section max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">关于苦瓜</h1>
      <div className="space-y-4 text-muted-foreground leading-relaxed">
        <p>
          苦瓜是一个会员专属内容平台，致力于为会员提供高质量的文章、视频和资料。
        </p>
        <p>
          我们相信优质内容值得被更好地传递。通过会员制度，我们可以专注于创作深度内容，
          而不被广告和流量所干扰。
        </p>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">会员权益</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>阅读所有独家文章</li>
          <li>观看所有会员视频</li>
          <li>下载所有精选资料</li>
          <li>第一时间获取新内容通知</li>
        </ul>
        <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">加入方式</h2>
        <p>
          点击注册按钮提交申请，管理员审核通过后即可成为会员。
          如有任何问题，请联系管理员。
        </p>
      </div>
    </div>
  );
}
