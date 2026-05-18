import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../App";

export default function Navbar() {
  const { t } = useTranslation();
  const { user, setUser } = useContext(AuthContext);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="site-header">
      <nav className="navbar container">
        <Link className="brand" to="/">
          <span className="brand-mark">B</span>
          {t("appName")}
        </Link>
        <button
          aria-label="Menyuni ochish"
          className={`menu-toggle ${open ? "open" : ""}`}
          onClick={() => setOpen(!open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <div className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/">{t("home")}</NavLink>
          <NavLink to="/posts">{t("blogs")}</NavLink>
          <NavLink to="/categories">{t("categories")}</NavLink>
          {user && <NavLink to="/create">{t("createPost")}</NavLink>}
          {user ? (
            <>
              <span className="user-pill">
                {user.username} / {user.is_staff ? t("admin") : t("user")}
              </span>
              <button className="btn ghost" onClick={logout} type="button">
                {t("logout")}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">{t("login")}</NavLink>
              <NavLink className="btn compact" to="/register">
                {t("register")}
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
