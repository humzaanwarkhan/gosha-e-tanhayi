import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const root = path.join(process.cwd(), "content");

function getReadingTime(content) {
  return `${Math.max(1, Math.ceil(content.split(/\s+/).filter(Boolean).length / 220))} min read`;
}

async function readFolder(folder, type) {
  let names = [];

  try {
    names = await fs.readdir(path.join(root, folder));
  } catch {
    return [];
  }

  const out = [];

  for (const name of names.filter((n) => n.endsWith(".md"))) {
    const raw = await fs.readFile(path.join(root, folder, name), "utf8");
    const cleanRaw = raw.replace(/^\uFEFF/, "").trimStart();
    const { data, content } = matter(cleanRaw);

    if (data.draft) continue;

    out.push({
      slug: name.slice(0, -3),
      title: data.title || "Untitled",
      description: data.description || "",
      date: data.date || "Undated",
      type,
      readingTime: getReadingTime(content),
    });
  }

  return out.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export async function getPosts() {
  return [
    ...(await readFolder("stories", "Story")),
    ...(await readFolder("blog", "Blog")),
  ].sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export async function getPost(folder, slug) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;

  try {
    const raw = await fs.readFile(
      path.join(root, folder, `${slug}.md`),
      "utf8",
    );

    const cleanRaw = raw.replace(/^\uFEFF/, "").trimStart();
    const { data, content } = matter(cleanRaw);

    if (data.draft) return null;

    const rendered = await remark().use(remarkHtml).process(content);

    return {
      slug,
      title: data.title || "Untitled",
      description: data.description || "",
      date: data.date || "Undated",
      readingTime: getReadingTime(content),
      content: String(rendered),
      pdf: data.pdf || null,
    };
  } catch (error) {
    console.error("Error reading post:", error);
    return null;
  }
}
