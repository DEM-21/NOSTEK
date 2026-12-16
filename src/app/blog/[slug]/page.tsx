import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/blog";

type Props = {
  params: Promise<{ slug: string }>;
};

// Indique à Next.js quels articles préparer à l'avance lors du build
export function generateStaticParams() {
  const posts = getAllPosts();

  // Next exige au moins un résultat, même sans article
  if (posts.length === 0) {
    return [{ slug: "aucun-article" }];
  }

  return posts.map((post) => ({ slug: post.slug }));
}

// Titre et description propres à chaque article (référencement)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  // Article introuvable ou non publié : page 404
  if (!post) notFound();

  return (
    <main>
      <article className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <Link
          href="/blog"
          className="text-sm text-muted-foreground transition-colors hover:text-nostek-blue"
        >
          ← Tous les articles
        </Link>

        <header className="mt-8">
          <p className="text-sm text-muted-foreground">
            {post.category && (
              <span className="font-medium text-nostek-blue">
                {post.category}
              </span>
            )}
            {post.category && " · "}
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {!post.published && " · brouillon (invisible en production)"}
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {post.description}
          </p>
        </header>

        <div className="prose prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:font-[family-name:var(--font-manrope)] prose-a:text-nostek-blue">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              // Les liens vers d'autres sites s'ouvrent dans un nouvel onglet
              a: ({ href, children }) => {
                const isExternal = href?.startsWith("http");
                return (
                  <a
                    href={href}
                    {...(isExternal && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <aside className="mt-16 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <p className="font-[family-name:var(--font-manrope)] text-xl font-semibold">
            Un projet de site web ?
          </p>
          <p className="mt-2 text-muted-foreground">
            Parlez-nous de votre activité et de ce que vous attendez de votre
            site.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-flex rounded-lg bg-gradient-to-r from-nostek-blue to-nostek-blue-light px-5 py-3 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue"
          >
            Nous contacter
          </Link>
        </aside>
      </article>
    </main>
  );
}