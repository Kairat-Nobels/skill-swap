import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { useEffect } from "react"
import styles from "./teacherLayout.module.css"

export default function TeacherLayout() {
  const navigate = useNavigate()

  useEffect(() => {
    const role = localStorage.getItem("authRole")
    const teacherId = localStorage.getItem("teacherId")
    if (role !== "teacher" || !teacherId) navigate("/", { replace: true })
  }, [navigate])

  const logout = () => {
    localStorage.removeItem("authRole")
    localStorage.removeItem("teacherId")
    localStorage.removeItem("admin")
    navigate("/", { replace: true })
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topbar}>
          <div className={styles.titleBlock}>
            <h3>Кабинет учителя</h3>
            <div className={styles.subTitle}>Профиль и материалы</div>
          </div>

          <button className={styles.logoutBtn} onClick={logout}>
            Выйти
          </button>
        </div>

        <div className={styles.navbar}>
          <div className={styles.navLinks}>
            <NavLink
              to="/teacher/profile"
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              Мой профиль
            </NavLink>

            <NavLink
              to="/teacher/umk"
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              Мой УМК
            </NavLink>
          </div>
        </div>

        <div className={styles.content}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}