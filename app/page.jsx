import Link from "next/link";
import { getPosts } from "../lib/posts";
import SubscribeForm from "../components/SubscribeForm";

export default async function Home() {
  const posts = (await getPosts()).slice(0, 4);
  return <main className="paper-shell">
    <div className="topline"><span>A collection of stories &amp; reflections</span><span>Vol. I&nbsp; · &nbsp;A work in progress</span></div>
    <header className="masthead">
      <div className="masthead-rule" />
      <Link className="wordmark" href="/">گوشۂ تنہائی</Link>
      <p className="masthead-subtitle">A small sanctuary for the written word</p>
      <div className="masthead-rule lower" />
      <nav className="main-nav"><Link href="/">The front page</Link><span>✦</span><Link href="/stories">Afsaaney</Link><span>✦</span><Link href="/blog">The journal</Link><span>✦</span><a href="#about">The writer</a></nav>
    </header>

    <section className="opening-scene">
      <div className="opening-copy">
        <p className="kicker">A PLACE TO READ SLOWLY</p>
        <h1>Afsaaney,<br/>baatein<br/><em>aur tanhayi.</em></h1>
        <p className="opening-description">Stories, fragments and observations gathered here with care. Written in quiet hours, for those who still find a little refuge in a page.</p>
        <Link className="old-button" href="/stories">Turn to the stories <span>❧</span></Link>
      </div>
      <div className="engraving" aria-label="Decorative antique botanical engraving">
        <div className="engraving-frame"><div className="engraving-inner"><span className="engraving-number">PLATE&nbsp; 01</span><div className="botanical">❧<br/><span>✥</span><br/>❧</div><p>THE QUIET<br/>ART OF<br/>NOTICING</p><small>FICTION · MEMORY · LIFE</small></div></div>
      </div>
      <div className="opening-caption">A room of one's own, and a little time.</div>
    </section>

    <div className="ornamental-divider"><span>❦</span></div>

    <section className="recent-entries" id="latest">
      <div className="section-intro"><p className="kicker">FROM THE DESK</p><h2>Recently written</h2><p>New leaves from the notebook.</p></div>
      <div className="entry-list">{posts.map((p, i) => <article className="entry" key={p.slug}>
        <span className="entry-index">0{i + 1}</span>
        <div className="entry-main"><p className="entry-meta">{p.type === "Story" ? "A work of fiction" : "From the journal"} &nbsp;·&nbsp; {p.date}</p><h3><Link href={`/${p.type === "Story" ? "stories" : "blog"}/${p.slug}`}>{p.title}</Link></h3><p className="entry-description">{p.description}</p></div>
        <Link className="entry-arrow" aria-label={`Read ${p.title}`} href={`/${p.type === "Story" ? "stories" : "blog"}/${p.slug}`}>↗</Link>
      </article>)}</div>
      {posts.length === 0 && <p className="empty-note">There are blank pages still waiting to be filled.</p>}
      <div className="archive-links"><Link href="/stories">Browse all stories</Link><span>·</span><Link href="/blog">Read the journal</Link></div>
    </section>

    <section className="about-panel" id="about"><div className="about-ornament">❧</div><p className="kicker">Aadaab!</p><h2>Khush-aamdeed<br/><em>khawateen-o-hazraat</em></h2><p className="about-copy">Gosha-e-tanhayi internet ki duniya ka wo khamosh kona hai jahan aap aa ke theher sakte hain, saans le sakte hain aur aaram kar sakte hain. Yahan aap ko aise afsaney milenge jo padhne me behadd aasan magar samajhne par gehrey hain. Blogs ki shakal me wo khayalat milenge jo mere zehen me gardish karte-karte thak gaye aur baahar aane par majboor ho gaye.</p><p className="signature">— Humza Anwar Khan</p></section>

    <section className="letter-section" id="subscribe"><div className="letter-mark">✉</div><p className="kicker">LETTERS FROM THESE PAGES</p><h2>When something new<br/>is written.</h2><p className="letter-copy">An occasional letter in your inbox when a new story or journal entry appears. Always free, and never more than a quiet note.</p><SubscribeForm/></section>

    <footer className="colophon"><div className="colophon-rule">❦</div><p>Gosha-e-tanhayi</p><span>Made slowly, with words.</span><small>© {new Date().getFullYear()} · All writings belong to their author.</small></footer>
  </main>;
}
