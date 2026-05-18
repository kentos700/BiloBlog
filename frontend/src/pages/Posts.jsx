import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios";
import PostCard from "../components/PostCard";

export default function Posts() {
  const { t } = useTranslation();
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get("category") || "");

  useEffect(() => {
    api.get("/categories/").then(({ data }) => setCategories(data.results || data));
  }, []);

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category) params.category = category;
    api.get("/posts/", { params }).then(({ data }) => setPosts(data.results || data)).catch(() => setPosts([]));
  }, [search, category]);

  return (
    <section className="container page">
      <div className="page-title">
        <span className="eyebrow">{t("blogs")}</span>
        <h1>{t("allPosts")}</h1>
      </div>
      <div className="filters">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("searchPlaceholder")} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">{t("allCategories")}</option>
          {categories.map((item) => (
            <option key={item.id} value={item.id}>{item.name}</option>
          ))}
        </select>
      </div>
      {posts.length ? (
        <div className="post-grid">
          {posts.map((post) => <PostCard key={post.id} post={post} />)}
        </div>
      ) : (
        <p className="empty">{t("noPosts")}</p>
      )}
    </section>
  );
}
