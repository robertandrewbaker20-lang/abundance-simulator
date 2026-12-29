import { RichText } from "@/components/RichText";
import type { WhatsNewPost } from "@/lib/whatsNew";

export function WhatsNewArticle({ post }: { post: WhatsNewPost }) {
  return (
    <article className="learn-module">
      <p className="verdict">{post.status}</p>
      <h2>{post.title}</h2>
      <p>{post.date}</p>
      <h3>The short version</h3>
      <RichText text={post.short} />
      <h3>What happened</h3>
      <RichText text={post.happened} />
      <h3>What it could mean</h3>
      <p>Author&apos;s view.</p>
      <RichText text={post.meaning} />
      <h3>What has to go right</h3>
      <RichText text={post.mustGoRight} />
      {post.tryHref ? (
        <p>
          <a href={post.tryHref}>Try it</a>
        </p>
      ) : null}
      {post.sources.length > 0 ? (
        <>
          <h3>Sources</h3>
          <ul className="post-sources">
            {post.sources.map((source) => (
              <li key={source}>
                <a href={source} target="_blank" rel="noopener noreferrer">
                  {source}
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <p>Checked on {post.checked}</p>
    </article>
  );
}
