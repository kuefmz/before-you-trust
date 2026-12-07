import Link from "next/link";

import { blogPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

const description =
  "Practical background check guides for verifying online stores and suppliers using public records, independent reviews, and original sources.";

export const metadata = pageMetadata({
  title: "Background Check Guides for Online Stores and Suppliers",
  description,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="shell content-page">
      <h1>Background check guides</h1>
      <p className="lead">{description}</p>
      {blogPosts.map((post) => (
        <article className="prose-card blog-post" key={post.slug}>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.description}</p>
        </article>
      ))}
    </div>
  );
}
