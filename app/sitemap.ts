import type { MetadataRoute } from "next";
import { site, systems, solutions, industrySolutions, professionSolutions, useCases } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.ALLOW_SEARCH_INDEXING === "false") return [];

  const base = site.url;
  const routes = ["","platform","features","about","pricing","solutions","use-cases","resources","contact","book-demo","locations","resources/blog","resources/guides","resources/insights","resources/glossary","privacy-policy","terms-and-conditions","cookie-policy"];
  const urls: MetadataRoute.Sitemap = routes.map((path) => ({
    url: path ? `${base}/${path}` : base,
    changeFrequency: "monthly",
    priority: path ? (path === "platform" ? 0.9 : 0.7) : 1,
  }));
  systems.forEach((item) => urls.push({ url: `${base}/platform/${item.slug}`, changeFrequency: "monthly", priority: 0.8 }));
  urls.push(
    { url: `${base}/features/hrms-portal`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/features/employee-mobile-app`, changeFrequency: "monthly", priority: 0.8 },
  );
  solutions.forEach((item) => urls.push({ url: `${base}/solutions/${item.slug}`, changeFrequency: "monthly", priority: 0.7 }));
  urls.push(
    { url: `${base}/solutions/by-industry`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/solutions/by-profession`, changeFrequency: "monthly", priority: 0.8 },
  );
  industrySolutions.forEach((item) => urls.push({ url: `${base}/solutions/by-industry/${item.slug}`, changeFrequency: "monthly", priority: 0.7 }));
  professionSolutions.forEach((item) => urls.push({ url: `${base}/solutions/by-profession/${item.slug}`, changeFrequency: "monthly", priority: 0.7 }));
  useCases.forEach((item) => urls.push({ url: `${base}/use-cases/${item.slug}`, changeFrequency: "monthly", priority: 0.7 }));
  const articles = ["what-is-people-intelligence","how-ai-is-transforming-recruitment-in-india","ai-resume-screening-how-it-works","traditional-hr-software-vs-people-intelligence","how-indian-startups-can-improve-hiring","the-future-of-talent-acquisition-in-india","reducing-employee-attrition-with-people-analytics","understanding-workforce-intelligence","why-employee-engagement-matters","how-ai-can-help-hr-teams-decide","what-is-skills-intelligence","building-a-data-driven-hr-strategy"];
  articles.forEach((slug) => urls.push({ url: `${base}/resources/blog/${slug}`, changeFrequency: "monthly", priority: 0.6 }));
  return urls;
}
