import Link from "next/link";
import { getPosts } from "../../lib/posts";
export const metadata = { title: "Stories — Gosha-e-tanhayi" };
export default async function Stories() {
  const posts = (await getPosts()).filter(p => p.type === "Story");
  return <main className="wrap inner-page"><header className="site-header"><Link className="wordmark" href="/">Gosha-e-tanhayi<span>A small sanctuary for the written word</span></Link><nav><Link href="/stories">Stories</Link><Link href="/blog">Journal</Link><Link href="/">Home</Link></nav></header>
    <p className="eyebrow">FICTION</p><h1 className="page-title">Stories</h1><p className="page-intro">People, places, and lives imagined.</p>
    <div className="list-posts">{posts.map(p => <article key={p.slug}><p className="post-meta">{p.date} · {p.readingTime}</p><h2><Link href={`/stories/${p.slug}`}>{p.title}</Link></h2><p>{p.description}</p></article>)}</div>
    {!posts.length && <p className="muted">No stories published yet.</p>}</main>;
}
