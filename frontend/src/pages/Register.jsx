import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    await api.post("/auth/register/", form);
    navigate("/login");
  };

  return (
    <section className="container page narrow">
      <div className="page-title">
        <h1>{t("register")}</h1>
      </div>
      <form className="form" onSubmit={submit}>
        <label>
          {t("username")}
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        </label>
        <label>
          {t("email")}
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label>
          {t("password")}
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength="8" />
        </label>
        <button className="btn large" type="submit">{t("register")}</button>
        <Link className="form-link" to="/login">{t("login")}</Link>
      </form>
    </section>
  );
}
