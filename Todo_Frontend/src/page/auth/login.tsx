import { useState } from "react";
import loginApi from "../../service/loginApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import styles from "../../css/login.module.css";

export const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const key = e.target.name;
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginApi.post("/api/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      toast.success("Logged in!");
      navigate("/dashboard/profile");
    } catch (err) {
      console.error(err);
      toast.error("Login failed");
    }
  };

  return (
    <div className={styles["login-container"]}>
      <form onSubmit={handleSubmit} className={styles["login-form"]}>
        <h2 className={styles["title"]}>Login</h2>

        <div className={styles["form-group"]}>
          <label htmlFor="email" className={styles["label"]}>
            Email
          </label>
          <input
            type="text"
            name="email"
            value={form.email}
            onChange={handleChange}
            className={styles["input"]}
          />
        </div>

        <div className={styles["form-group"]}>
          <label htmlFor="password" className={styles["label"]}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className={styles["input"]}
          />
        </div>

        <button type="submit" className={styles["button"]}>
          Log in
        </button>
      </form>
    </div>
  );
};
