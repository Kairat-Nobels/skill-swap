import {
  NavLink,
  Outlet,
  useNavigate,
  useLocation,
} from 'react-router-dom'

import { useEffect } from 'react'

import styles from './adminLayout.module.css'

import {
  clearAuthData,
} from '../../api/mokky'

function AdminLayout() {
  const navigate = useNavigate()

  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/admin') {
      navigate('/admin/users')
    }
  }, [location.pathname, navigate])

  const handleLogout = () => {
    clearAuthData()
    navigate('/')
  }

  return (
    <section className={styles.adminSection}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.topBar}>
            <div>
              <p className={styles.badge}>
                SkillSwap Admin
              </p>

              <h1>
                Административная панель
              </h1>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.homeBtn}
                onClick={() =>
                  navigate('/')
                }
              >
                На сайт
              </button>

              <button
                className={styles.logoutBtn}
                onClick={handleLogout}
              >
                Выйти
              </button>
            </div>
          </div>

          <div className={styles.layout}>
            <aside className={styles.sidebar}>
              <NavLink
                to="/admin/users"
                className={({
                  isActive,
                }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                Пользователи
              </NavLink>

              <NavLink
                to="/admin/categories"
                className={({
                  isActive,
                }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                Категории
              </NavLink>

              <NavLink
                to="/admin/reviews"
                className={({
                  isActive,
                }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                Отзывы
              </NavLink>

              <NavLink
                to="/admin/requests"
                className={({
                  isActive,
                }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                Запросы
              </NavLink>
            </aside>

            <div className={styles.content}>
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminLayout
