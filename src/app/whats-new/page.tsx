import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { listWhatsNew } from "@/lib/whatsNew";

export const metadata: Metadata = {
  title: "What's New",
  description: "Checked notes on what changed. Posts are coming.",
};

export default function WhatsNewPage() {
  const posts = listWhatsNew();
  return (
    <PageFrame title="What's New" lede="Checked notes on what changed, with sources." scene="present">
      <p>
        <a href="/feed.xml">RSS feed</a>
      </p>
      {posts.length === 0 ? (
        <p>Posts are coming. Nothing is published here yet.</p>
      ) : (
        posts.map((post) => (
          <article key={post.slug} className="learn-module">
            <p className="verdict">{post.status}</p>
            <h2>
              <Link href={`/whats-new/${post.slug}/`}>{post.title}</Link>
            </h2>
            <p>{post.date}</p>
            <p>{post.short}</p>
          </article>
        ))
      )}
    </PageFrame>
  );
}
