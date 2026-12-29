import type { Metadata } from "next";
import { PageFrame } from "@/components/PageFrame";
import { listWhatsNew } from "@/lib/whatsNew";

export const metadata: Metadata = {
  title: "What's New",
  description: "Checked notes on what changed. Posts are coming.",
};

export default function WhatsNewPage() {
  const posts = listWhatsNew();
  return (
    <PageFrame title="What's New" lede="Checked notes on what changed, with sources.">
      <p>
        <a href="/feed.xml">RSS feed</a>
      </p>
      {posts.length === 0 ? (
        <p>Posts are coming. Nothing is published here yet.</p>
      ) : (
        posts.map((post) => (
          <article key={post.slug} className="learn-module">
            <p className="verdict">{post.status}</p>
            <h2>{post.title}</h2>
            <p>{post.date}</p>
            <h3>The short version</h3>
            <p>{post.short}</p>
            <h3>What happened</h3>
            <p>{post.happened}</p>
            <h3>What it could mean</h3>
            <p>Author&apos;s view. {post.meaning}</p>
            <h3>What has to go right</h3>
            <p>{post.mustGoRight}</p>
            {post.tryHref ? (
              <p>
                <a href={post.tryHref}>Try it</a>
              </p>
            ) : null}
            <p>Checked on {post.checked}</p>
          </article>
        ))
      )}
    </PageFrame>
  );
}
