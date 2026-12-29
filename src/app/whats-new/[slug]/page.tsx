import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/PageFrame";
import { WhatsNewArticle } from "@/components/WhatsNewArticle";
import { findWhatsNew, listWhatsNew } from "@/lib/whatsNew";

export function generateStaticParams() {
  const posts = listWhatsNew();
  // Next's static export rejects an empty param list, and the live site ships with no posts.
  if (posts.length === 0) return [{ slug: "unpublished" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = findWhatsNew(slug);
  if (!post) return { title: "What's New" };
  return { title: post.title, description: post.short };
}

export default async function WhatsNewPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = findWhatsNew(slug);
  if (!post) notFound();
  return (
    <PageFrame title={post.title} lede={post.short || "A checked note."} scene="present">
      <p>
        <Link href="/whats-new/">All notes</Link>
      </p>
      <WhatsNewArticle post={post} />
    </PageFrame>
  );
}
