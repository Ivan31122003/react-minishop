import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import classes from "./styles.module.scss";
import { AUTH_STATUS_STORAGE_KEY } from "@/core/storageKeys";
import { localStorageService } from "@/core/localStorageService";

const MainLayout = () => {
  const [authStatus, setAuthStatus] = useState(
    () => localStorageService.get(AUTH_STATUS_STORAGE_KEY) ?? false,
  );

  const toggleAuth = () => {
    const next = !authStatus;
    setAuthStatus(next);
    localStorageService.set(AUTH_STATUS_STORAGE_KEY, next);
  };

  return (
    <div className={classes.mainLayout}>
      <header className={classes.header}>
        <Link to="/">Store</Link>
        <nav className={classes.header__right}>
          <NavLink to="/">Каталог</NavLink>
          <NavLink to="/favorites">Избранное</NavLink>
          <button onClick={toggleAuth}>{authStatus ? "Выйти" : "Войти"}</button>
        </nav>
      </header>
      <div className={classes.outlet}>
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
