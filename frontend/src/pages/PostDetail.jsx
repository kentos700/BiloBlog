import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../App";

const fallbackImage =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80";

export default function PostDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  const canManage = post && user && (user.is_staff || user.id === post.author_id);

  const load = async () => {
    const [{ data: postData }, { data: commentData }] = await Promise.all([
      api.get(`/posts/${id}/`),
      api.get(`/posts/${id}/comments/`)
    ]);
    setPost(postData);
    setComments(commentData.results || commentData);
  };

  useEffect(() => {
    load().catch(() => navigate("/posts"));
  }, [id]);

  const deletePost = async () => {
    if (!window.confirm(t("confirmDelete"))) return;
    await api.delete(`/posts/${id}/`);
    navigate("/posts");
  };

  const addComment = async (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    await api.post("/comments/", { post: id, text });
    setText("");
    load();
  };

  const deleteComment = async (commentId) => {
    if (!window.confirm(t("confirmDelete"))) return;
    await api.delete(`/comments/${commentId}/`);
    load();
  };

  if (!post) return <p className="container page">{t("loading")}</p>;

  const imageUrl = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `http://127.0.0.1:8000${post.image}`
    : fallbackImage;

  return (
    <article className="container page detail">
      <img className="detail-image" src={imageUrl} alt={post.title} />
      <div className="detail-head">
        <span className="chip">{post.category_name}</span>
        <h1>{post.title}</h1>
        <div className="meta">
          <span>{t("author")}: {post.author}</span>
          <span>{t("publishDate")}: {new Date(post.created_at).toLocaleDateString()}</span>
        </div>
        {canManage && (
          <div className="actions">
            <Link className="btn ghost" to={`/posts/${post.id}/edit`}>{t("edit")}</Link>
            <button className="btn danger" onClick={deletePost} type="button">{t("delete")}</button>
          </div>
        )}
      </div>
      <div className="content">{post.content}</div>
      <section className="comments">
        <h2>{t("comments")}</h2>
        {user ? (
          <form className="comment-form" onSubmit={addComment}>
            <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={t("commentText")} />
            <button className="btn" type="submit">{t("addComment")}</button>
          </form>
        ) : (
          <p className="muted">{t("needLogin")}</p>
        )}
        <div className="comment-list">
          {comments.map((comment) => (
            <div className="comment" key={comment.id}>
              <div>
                <strong>{comment.author}</strong>
                <span>{new Date(comment.created_at).toLocaleDateString()}</span>
              </div>
              <p>{comment.text}</p>
              {user && (user.is_staff || user.id === comment.author_id) && (
                <button className="text-button" onClick={() => deleteComment(comment.id)} type="button">
                  {t("delete")}
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
