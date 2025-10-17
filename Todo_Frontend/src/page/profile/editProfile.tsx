import { useState, useEffect } from "react";
import api from "../../service/api";
import { toast } from "react-toastify";
import styles from "../../css/Editprofile.module.css";

export const EditProfile = ({ setRefetchFlag, setOpenCreateModal }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    role: ""
  });

  useEffect(() => {
    api.get(`/api/users/1`)
      .then(res => setUser(res.data))
      .catch(err => console.error("Error fetching user", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.patch(`/api/users/1`, user)
      .then(res => {
        setUser(res.data);
        toast.success("Profile updated successfully!");
        if (setOpenCreateModal) setOpenCreateModal(false);
        if (setRefetchFlag) setRefetchFlag((prev) => prev + 1);
      })
      .catch(err => {
        console.error("Error updating user", err);
        toast.error("Failed to update profile.");
      });
  };

  return (
    <div className={styles["profile-container"]}>
      <div className={styles["profile-card"]}>
        <h2>Edit Profile</h2>
        <form className={styles["profile-form"]} onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
          />
          <label>
            Role:
            <br />
            <select name="role" id="role" value={user.role}
              onChange={handleChange}>
              <option value="fries manager">Fries Manager</option>
              <option value="burger destroyer">Burger Destroyer</option>
              <option value="icecream muncher">IceCream Muncher</option>
              <option value="big chungus">Big Chungus</option>
            </select>
          </label>

          <button type="submit" className={styles["save-btn"]}>
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};
