import Link from "next/link";
import { notFound } from "next/navigation";

import { blogPosts } from "@/lib/blog";
import { canonicalUrl, pageMetadata, SITE_NAME } from "@/lib/seo";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

async function getPost(params: BlogPageProps["params"]) {
  const { slug } = await params;
  const post = blogPosts.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: BlogPageProps) {
  const post = await getPost(params);
  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const post = await getPost(params);
  const url = canonicalUrl(`/blog/${post.slug}`);

  return (
    <article className="shell content-page">
      {url ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              mainEntityOfPage: url,
              publisher: { "@type": "Organization", name: SITE_NAME },
            }).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <p className="blog-cta">
        <Link href="/blog">All background check guides</Link>
      </p>
      <h1>{post.title}</h1>
      <p className="lead">{post.description}</p>
      <div className="prose-card">
        {post.sections.map((section) => (
          <section className="blog-section" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.text}</p>
          </section>
        ))}
        <Link className="button button--primary" href="/#company-search">
          Check a company
        </Link>
      </div>
    </article>
  );
}
