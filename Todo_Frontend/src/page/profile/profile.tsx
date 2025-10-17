import styles from '../../css/profile.module.css'
import { useEffect, useState } from "react"
import Modal from "react-modal"
import { EditProfile } from './editProfile'
import { modalStyles } from '../../css/modalStyle.js'
import api from '../../service/api.js'


export const Profile = () => {
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [user, setUser] = useState({});
  const [refetchFlag, setRefetchFlag] = useState(0);
  const token = localStorage.getItem("token")

  const users = JSON.parse(localStorage.getItem("user"))

  console.log(token)
  console.log(users)

  useEffect(() => {
    api.get(`/api/users/${users?.id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error("Error, cant fetch the following data", err))
  }, [refetchFlag, token]);

  

  return (
    <div className={styles["profile-container"]}>
      <div className={styles["profile-card"]}>
        <img
          src="/src/assets/c10.jpg"
          alt="Profile"
          className={styles["profile-avatar"]}
        />
        <div className={styles["profile-details"]}>
          <h2 className={styles["profile-name"]}>{user.name}</h2>
          <p className={styles["profile-email"]}>{user.email}</p>
          <p className={styles["profile-role"]}>Role: {user.role}</p>

          <button
            className={styles["profile-btn"]}
            onClick={() => setOpenCreateModal(true)}
          >
            Edit Profile
          </button>
        </div>
      </div>

      <div className={styles["fun-section"]}>
        <button
          className={styles["fun-btn"]}
          onClick={() =>
            window.open(
              "https://www.youtube.com/embed/uUxChessSEY?autoplay=1",
              "https://www.youtube.com/embed/JqIV1wSYhvM?autoplay=1",
              "_blank"
            )
          }
        >
          Click Me
        </button>
      </div>

      <Modal
        style={modalStyles}
        isOpen={openCreateModal}
        onRequestClose={() => setOpenCreateModal(false)}
      >
        <button
          style={{ background: 'white', color: 'red' }}
          onClick={() => setOpenCreateModal(false)}
        >
          x
        </button>
        <EditProfile
          setRefetchFlag={setRefetchFlag}
          setOpenCreateModal={setOpenCreateModal}
        />
      </Modal>

      
    </div>
  )
}
