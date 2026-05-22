import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug, published: true },
  });

  if (!article) {
    notFound();
  }

  return (
    <article className="kugua-container kugua-section max-w-3xl">
      {article.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full aspect-video object-cover rounded-xl mb-8"
        />
      )}
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <p className="text-sm text-muted-foreground mb-8">
        {new Date(article.createdAt).toLocaleDateString("zh-CN")}
      </p>
      <div
        className="prose prose-green max-w-none leading-relaxed"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </article>
  );
}
