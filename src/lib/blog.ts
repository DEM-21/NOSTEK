import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// Dossier où se trouvent les articles (à la racine du projet)
const postsDirectory = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string; // identifiant dans l'URL, tiré du nom du fichier
  title: string;
  description: string;
  date: string; // format AAAA-MM-JJ
  category: string;
  published: boolean;
};

export type Post = PostMeta & { content: string };

// Un slug ne peut contenir que des minuscules, chiffres et tirets.
// Cela empêche d'utiliser l'URL pour lire d'autres fichiers du serveur.
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// En production, on masque les brouillons. En développement, on les montre.
function isVisible(post: PostMeta): boolean {
  return post.published || process.env.NODE_ENV !== "production";
}

// Lit un fichier .md et le transforme en objet Post (ou null si invalide)
function readPost(fileName: string): Post | null {
  const slug = fileName.replace(/\.md$/, "");
  if (!SLUG_PATTERN.test(slug)) return null;

  const raw = fs.readFileSync(path.join(postsDirectory, fileName), "utf8");
  const { data, content } = matter(raw);

  // Piège : le format YAML convertit parfois une date en objet Date.
  // On la remet toujours sous forme de texte AAAA-MM-JJ.
  const date =
    data.date instanceof Date
      ? data.date.toISOString().slice(0, 10)
      : String(data.date ?? "");

  if (!data.title || !data.description || Number.isNaN(Date.parse(date))) {
    console.warn(`Article ignoré (titre, description ou date invalide) : ${fileName}`);
    return null;
  }

  return {
    slug,
    title: String(data.title),
    description: String(data.description),
    date,
    category: data.category ? String(data.category) : "",
    published: data.published === true,
    content,
  };
}

// Tous les articles visibles, du plus récent au plus ancien
export function getAllPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return [];

  return fs
    .readdirSync(postsDirectory)
    // On ne lit que les .md, et on ignore les fichiers qui commencent par _
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map(readPost)
    .filter((post): post is Post => post !== null)
    .filter(isVisible)
    .sort((a, b) => b.date.localeCompare(a.date));
}

// Un article précis, ou null s'il n'existe pas ou n'est pas visible
export function getPostBySlug(slug: string): Post | null {
  if (!SLUG_PATTERN.test(slug)) return null;

  const filePath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const post = readPost(`${slug}.md`);
  return post && isVisible(post) ? post : null;
}

// "2026-12-01" devient "1 décembre 2026"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}