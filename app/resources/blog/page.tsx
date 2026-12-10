import Link from "next/link";
import { PageHero, Breadcrumbs } from "@/components/site-primitives";
import { blogArticles } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "People Intelligence Blog",
  description: "Original articles on AI recruitment, people analytics, workforce planning and organisational intelligence.",
  path: "/resources/blog",
  keywords: ["AI HR blog India", "people analytics articles", "AI recruitment insights"],
});

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title={<>People intelligence, explained.</>}
        description="Practical perspectives for founders, HR leaders and talent teams—grounded in clearer workflows, responsible use of data and human decision-making."
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Blog" }]} />
          <div className="content-grid">
            {blogArticles.map((article, index) => (
              <Link className="feature-block" href={`/resources/blog/${article.slug}`} key={article.slug}>
                <small className="article-index">PEOPLE INTELLIGENCE · {String(index + 1).padStart(2, "0")}</small>
                <h3>{article.title}</h3>
                <p>{article.summary}</p>
                <span className="text-link">Read article →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
