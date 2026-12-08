import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "../../../lib/posts";
export async function generateStaticParams() { return (await getPosts()).filter(p => p.type === "Blog").map(p => ({slug:p.slug})); }
export default async function BlogPost({params}) {
  const {slug} = await params; const post = await getPost("blog", slug); if (!post) notFound();
  return <main className="wrap reader-page"><header className="site-header"><Link className="wordmark" href="/"> Gosha-e-tanhayi<span>A small sanctuary for the written word</span></Link><nav><Link href="/stories">Stories</Link><Link href="/blog">Journal</Link></nav></header>
    <article><Link className="back-link" href="/blog">← Journal</Link><p className="eyebrow">{post.date} · {post.readingTime}</p><h1>{post.title}</h1><p className="reader-description">{post.description}</p><div className="prose" dangerouslySetInnerHTML={{__html:post.content}}/></article>
    <footer className="reader-footer"><Link href="/blog">← More entries</Link><Link href="/#subscribe">Get new writing by email ↗</Link></footer></main>;
}
