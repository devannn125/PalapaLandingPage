import { POSTS, type PostItem } from '../data/siteData';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function estimateReadTime(post: PostItem): number {
  const words = post.paragraphs
    .map((block) => (block.type === 'ul' ? block.items.join(' ') : block.text))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(ts: number): string {
  return DATE_FORMATTER.format(ts);
}

interface InsightsSectionProps {
  onSelectPost: (post: PostItem) => void;
  onShowAllPosts: () => void;
}

export function InsightsSection({ onSelectPost, onShowAllPosts }: InsightsSectionProps) {
  if (POSTS.length === 0) return null;

  return (
    <section className="sec insights" id="insights" aria-labelledby="inT">
      <div className="wrap">
        <div className="sec-h" data-reveal>
          <span className="eyebrow">Insights</span>
          <h2 id="inT">Notes on making data matter</h2>
          <p>Analytical perspectives on data, decisions, and digital capability.</p>
        </div>

        <div className="posts">
          {POSTS.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} onSelect={onSelectPost} />
          ))}
        </div>

        {POSTS.length > 3 && (
          <p style={{ marginTop: 28 }} data-reveal="fade">
            <button type="button" className="btn btn-o" onClick={onShowAllPosts}>
              View All {POSTS.length} Articles
            </button>
          </p>
        )}
      </div>
    </section>
  );
}

export function PostCard({
  post,
  onSelect,
}: {
  post: PostItem;
  onSelect: (post: PostItem) => void;
}) {
  return (
    <a
      className="post"
      data-reveal
      href={`#post-${post.slug}`}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        onSelect(post);
      }}
    >
      {post.cover && (
        <div className="pi">
          <img src={post.cover} alt="" width={400} height={225} loading="lazy" />
        </div>
      )}
      <div className="pbd">
        <span className="tag">{post.cat}</span>
        <h3>{post.title}</h3>
        <p>{post.excerpt}</p>
        <span className="pm">
          {formatPostDate(post.publishAt)} · {estimateReadTime(post)} min read
        </span>
      </div>
    </a>
  );
}
