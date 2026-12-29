import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/PageFrame";
import { SectionMark } from "@/components/SectionMark";
import { listWhatsNew } from "@/lib/whatsNew";

export const metadata: Metadata = {
  title: "What's New",
  description: "Checked notes on what changed. Posts are coming.",
};

export default function WhatsNewPage() {
  const posts = listWhatsNew();
  return (
    <PageFrame
      title="What's New"
      lede="Checked notes on new technology, and what it could mean for a household."
      scene="abundance"
    >
      <p>
        <a href="/feed.xml">RSS feed</a>
      </p>
      {posts.length === 0 ? (
        <section className="learn-module empty-note">
          <SectionMark kind="note" />
          <h2>Posts are coming.</h2>
          <p>
            This page is for new technology and what it could mean. Nothing is published here yet. When a checked note is
            ready, it will have its own page and a source link.
          </p>
        </section>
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
