import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

export default function PostForm({ mode }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", category: "" });
  const [image, setImage] = useState(null);

  useEffect(() => {
    api.get("/categories/").then(({ data }) => setCategories(data.results || data));
    if (mode === "edit") {
      api.get(`/posts/${id}/`).then(({ data }) => {
        setForm({
          title: data.title,
          content: data.content,
          category: data.category || ""
        });
      });
    }
  }, [id, mode]);

  const submit = async (event) => {
    event.preventDefault();
    const payload = new FormData();
    payload.append("title", form.title);
    payload.append("content", form.content);
    if (form.category) payload.append("category", form.category);
    if (image) payload.append("image", image);

    const config = { headers: { "Content-Type": "multipart/form-data" } };
    const { data } = mode === "edit"
      ? await api.put(`/posts/${id}/`, payload, config)
      : await api.post("/posts/", payload, config);
    navigate(`/posts/${data.id}`);
  };

  return (
    <section className="container page narrow">
      <div className="page-title">
        <span className="eyebrow">{t("blogs")}</span>
        <h1>{mode === "edit" ? t("edit") : t("createPost")}</h1>
      </div>
      <form className="form" onSubmit={submit}>
        <label>
          {t("title")}
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </label>
        <label>
          {t("content")}
          <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows="10" />
        </label>
        <label>
          {t("category")}
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="">{t("chooseCategory")}</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
        <label>
          {t("image")}
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        </label>
        <button className="btn large" type="submit">{mode === "edit" ? t("save") : t("publish")}</button>
      </form>
    </section>
  );
}
