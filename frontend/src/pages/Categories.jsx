import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../App";

export default function Categories() {
  const { t } = useTranslation();
  const { user } = useContext(AuthContext);
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");

  const loadCategories = () => {
    api.get("/categories/").then(({ data }) => setCategories(data.results || data)).catch(() => setCategories([]));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const createCategory = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    await api.post("/categories/", { name });
    setName("");
    loadCategories();
  };

  return (
    <section className="container page">
      <div className="page-title">
        <span className="eyebrow">{t("categories")}</span>
        <h1>{t("allCategories")}</h1>
      </div>
      {user?.is_staff && (
        <form className="category-form" onSubmit={createCategory}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={t("categoryName")} />
          <button className="btn" type="submit">{t("createCategory")}</button>
        </form>
      )}
      <div className="category-grid">
        {categories.map((category) => (
          <Link className="category-card" key={category.id} to={`/posts?category=${category.id}`}>
            <h2>{category.name}</h2>
            <p>{category.posts_count} {t("blogs")}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
