import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/sections/article/body";
import { ArticleHero } from "@/components/sections/article/hero";
import { ReadingProgress } from "@/components/sections/article/progress";
import { Related } from "@/components/sections/article/related";
import { siteConfig } from "@/config/site";
import { getArticle, getAuthor, readingTime } from "@/data/articles";
import { posts } from "@/data/posts";
import { trimTitle } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () =>
  posts.filter((p) => getArticle(p.slug)).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: trimTitle(post.title),
    description: post.excerpt,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      type: "article",
      images: [post.image.src],
      url: `/insights/${post.slug}`,
      title: post.title,
      publishedTime: post.date,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const slug = (await params).slug;
  const post = posts.find((p) => p.slug === slug);
  const article = getArticle(slug);
  if (!post || !article) notFound();
  const author = getAuthor(article.author);
  const url = `${siteConfig.url}/insights/${slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `${siteConfig.url}${post.image.src}`,
        datePublished: post.date,
        dateModified: post.date,
        author: { "@type": "Person", name: author.name, jobTitle: author.role },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        mainEntityOfPage: url,
        articleSection: post.category,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${siteConfig.url}/insights` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgress />
      <ArticleHero post={post} author={author} minutes={readingTime(slug)} />
      <ArticleBody article={article} author={author} title={post.title} url={url} />
      <Related current={post} />
    </>
  );
}
