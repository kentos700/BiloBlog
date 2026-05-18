import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../App";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { loadUser } = useContext(AuthContext);
  const [form, setForm] = useState({ username: "", password: "" });

  const submit = async (event) => {
    event.preventDefault();
    const { data } = await api.post("/auth/login/", form);
    localStorage.setItem("accessToken", data.access);
    localStorage.setItem("refreshToken", data.refresh);
    await loadUser();
    navigate("/posts");
  };

  return (
    <section className="container page narrow">
      <div className="page-title">
        <h1>{t("login")}</h1>
      </div>
      <form className="form" onSubmit={submit}>
        <label>
          {t("username")}
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        </label>
        <label>
          {t("password")}
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>
        <button className="btn large" type="submit">{t("login")}</button>
        <Link className="form-link" to="/register">{t("register")}</Link>
      </form>
    </section>
  );
}
