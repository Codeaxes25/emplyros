import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs, CTA, PageHero } from "@/components/site-primitives";
import { blogArticles } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return blogArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: article.title,
    description: article.summary,
    path: `/resources/blog/${article.slug}`,
    keywords: [article.title.replace(/\?$/, ""), "people intelligence India", "HR technology"],
    openGraphType: "article",
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <>
      <PageHero
        eyebrow="EmplyrOS · People intelligence guide"
        title={<>{article.title}</>}
        description={article.summary}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: "Blog", href: "/resources/blog" },
            { label: article.title },
          ]} />
          <article className="article-content">
            <p className="article-lead">{article.intro}</p>
            {article.sections.map((section, index) => (
              <section key={section.heading}>
                <p className="article-section-number">0{index + 1} / FIELD NOTE</p>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <aside className="article-next-step">
              <p className="eyebrow">Continue exploring</p>
              <h2>Bring this thinking into a real people workflow.</h2>
              <p>Explore practical use cases and see how EmplyrOS approaches connected, human-led people processes.</p>
              <Link className="text-link" href="/use-cases">Explore EmplyrOS use cases <ArrowRight size={15} /></Link>
            </aside>
          </article>
        </div>
      </section>
      <CTA />
    </>
  );
}
