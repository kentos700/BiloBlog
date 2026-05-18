import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const fallbackImage =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80";

export default function PostCard({ post }) {
  const { t } = useTranslation();
  const imageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `http://127.0.0.1:8000${post.image}`
    : fallbackImage;

  return (
    <article className="post-card">
      <img src={imageUrl} alt={post.title} />
      <div className="post-card-body">
        <div className="post-card-top">
          <span className="chip">{post.category_name || t("allCategories")}</span>
          <span className="comment-count">{post.comments_count || 0}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.content.slice(0, 140)}...</p>
        <div className="meta">
          <span>{t("author")}: {post.author}</span>
          <span>{new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        <Link className="read-link" to={`/posts/${post.id}`}>{t("readMore")}</Link>
      </div>
    </article>
  );
}
