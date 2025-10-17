import styles from "../css/dashboard.module.css";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

export const DashboardSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Profile", path: "/dashboard/profile" },
    { label: "Add To-Do", path: "/dashboard/addtodo" },
    { label: "Calendar", path: "/dashboard/calendar" },
    { label: "Table", path: "/dashboard/table" },
  ];

  const handleLogOut = ()=>{
      localStorage.removeItem("token")
       localStorage.removeItem("user")
       toast.success("Byee")
      navigate("/login")
    }

  return (
    <>
    <div className={styles["sidebar-container"]}>
    <div className={styles["sidebar-div"]}>
      {menuItems.map((item) => {
        const isActive = location.pathname.startsWith(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={isActive ? styles.active : ""}
          >
            {item.label}
          </button>
        );
      })}
    </div>
      <button className={styles["logout_btn"]} onClick={handleLogOut}>Log Out</button>
      </div>
    </>
  );
};
