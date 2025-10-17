import styles from "../css/dashboard.module.css";
import Logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../service/api";
import { toast } from "react-toastify";

export const DashboardHeader = () => {
  const [theme, setTheme] = useState("theme-mcs");
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('user'))

  const [user, setUser] = useState([]);

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
  };

  useEffect(() => {
    api.get(`/api/users/${currentUser?.id}`)
      .then(res => res.data)
      .then(res => setUser(res))
      .catch(err => console.error("Error, cant fetch the following data", err))
  }, []);

  return (
    <div className={styles["header-container"]}>
      <div className={styles["logo"]}>
        <img src={Logo} alt="logo" />
        <span>CHAN's To-Do App</span>
      </div>
      <div className={styles["header-button"]}>
        <button className={styles["profile-button"]} onClick={() => navigate('/dashboard/profile')}>{user.name}</button>
      </div>
    </div>
  );
};


