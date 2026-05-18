import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import api from "../api/axios";
import PostCard from "../components/PostCard";

export default function Home() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get("/posts/").then(({ data }) => setPosts(data.results || data)).catch(() => setPosts([]));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">{t("appName")}</span>
            <h1>{t("heroTitle")}</h1>
            <p>{t("heroText")}</p>
            <div className="hero-actions">
              <Link className="btn large" to="/posts">{t("goToBlogs")}</Link>
              <Link className="btn ghost large" to="/create">{t("createPost")}</Link>
            </div>
          </div>
          <div className="hero-panel">
            <h2>{t("platformIntro")}</h2>
            <div className="stat-grid">
              <span>DRF API</span>
              <span>JWT</span>
              <span>React</span>
              <span>i18next</span>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-head">
          <h2>{t("latestPosts")}</h2>
          <Link to="/posts">{t("blogs")}</Link>
        </div>
        <div className="post-grid">
          {posts.slice(0, 3).map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      </section>
    </>
  );
}
