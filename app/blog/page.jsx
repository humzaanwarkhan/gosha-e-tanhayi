import Link from "next/link";
import { getPosts } from "../../lib/posts";
export const metadata = { title: "Journal — Gosha-e-tanhayi" };
export default async function Blog() {
  const posts = (await getPosts()).filter(p => p.type === "Blog");
  return <main className="wrap inner-page"><header className="site-header"><Link className="wordmark" href="/">Gosha-a-tanhayi<span>A small sanctuary for the written word</span></Link><nav><Link href="/stories">Stories</Link><Link href="/blog">Journal</Link><Link href="/">Home</Link></nav></header>
    <p className="eyebrow">NOTES & OBSERVATIONS</p><h1 className="page-title">The journal</h1><p className="page-intro">Essays, reflections, and everything in between.</p>
    <div className="list-posts">{posts.map(p => <article key={p.slug}><p className="post-meta">{p.date} · {p.readingTime}</p><h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2><p>{p.description}</p></article>)}</div>
    {!posts.length && <p className="muted">No journal entries yet.</p>}</main>;
}
