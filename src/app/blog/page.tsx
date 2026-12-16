import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Conseils sur la création de sites web, le design et le digital pour les entrepreneurs et les entreprises.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <h1 className="font-[family-name:var(--font-manrope)] text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Le blog NOSTEK
        </h1>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Des conseils sur la création de sites web, le design et le digital,
          pour les entrepreneurs et les entreprises.
        </p>

        {posts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-border bg-card p-8">
            <p className="font-[family-name:var(--font-manrope)] text-lg font-semibold">
              Les premiers articles arrivent bientôt.
            </p>
            <p className="mt-2 text-muted-foreground">
              En attendant, vous pouvez{" "}
              <Link
                href="/contact"
                className="text-nostek-blue underline underline-offset-4"
              >
                nous parler de votre projet
              </Link>
              .
            </p>
          </div>
        ) : (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-nostek-blue/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nostek-blue"
                >
                  <p className="text-sm text-muted-foreground">
                    {post.category && (
                      <span className="font-medium text-nostek-blue">
                        {post.category}
                      </span>
                    )}
                    {post.category && " · "}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    {!post.published && " · brouillon"}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-manrope)] text-xl font-semibold group-hover:text-nostek-blue">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}