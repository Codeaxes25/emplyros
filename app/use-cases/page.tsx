import Link from "next/link";
import { PageHero, CTA } from "@/components/site-primitives";
import { useCases } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
export const metadata=createPageMetadata({title:"People Intelligence Use Cases",description:"Explore EmplyrOS use cases for recruitment, retention, engagement, planning, analytics, skills and organisational knowledge.",path:"/use-cases",keywords:["people intelligence use cases","AI recruitment workflows","employee retention analytics","workforce planning"]});
export default function UseCases(){return <><PageHero eyebrow="Use cases" title={<>Put people intelligence to work.</>} description="Start with a priority people decision and build toward a more connected organisational context."/><section className="section"><div className="container"><div className="content-grid">{useCases.map(u=><Link className="feature-block" href={`/use-cases/${u.slug}`} key={u.slug}><h3>{u.name}</h3><p>{u.summary}</p><span className="text-link">Explore use case →</span></Link>)}</div></div></section><CTA/></>}
