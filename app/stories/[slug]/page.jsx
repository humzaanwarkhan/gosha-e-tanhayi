import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "../../../lib/posts";
import StoryReader from "../../../components/StoryReader";
export async function generateStaticParams() {
  return (await getPosts())
    .filter((p) => p.type === "Story")
    .map((p) => ({ slug: p.slug }));
}

export default async function StoryPage({ params }) {
  const { slug } = await params;
  const post = await getPost("stories", slug);
  if (!post) notFound();
  return (
    <main className="wrap reader-page">
      <header className="site-header">
        <Link className="wordmark" href="/">
          Gosha-e-tanhayi<span>A small sanctuary for the written word</span>
        </Link>
        <nav>
          <Link href="/stories">Afsaaney</Link>
          <Link href="/blog">Journal</Link>
        </nav>
      </header>
      <article>
        <Link className="back-link" href="/stories">
          ← All stories
        </Link>
        <p className="eyebrow">
          {post.date} · {post.readingTime}
        </p>
        <h1>{post.title}</h1>
        <p className="reader-description">{post.description}</p>
        {post.pdf && (
          <div className="pdf-download">
            <a href={post.pdf} download>
              ↓ Download PDF
            </a>
          </div>
        )}

        <StoryReader content={post.content} />
      </article>
      <footer className="reader-footer">
        <Link href="/stories">← More stories</Link>
        <Link href="/#subscribe">Get new writing by email ↗</Link>
      </footer>
    </main>
  );
}
