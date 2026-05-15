import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styles from './layout.module.css'

function Layout() {
    const [burger, setBurger] = useState(false)
    const [isAuth, setIsAuth] = useState(
        !!localStorage.getItem('currentUser')
    )

    const navigate = useNavigate()

    useEffect(() => {
        document.body.style.overflow = burger ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [burger])

    useEffect(() => {
        const syncAuth = () => {
            setIsAuth(!!localStorage.getItem('currentUser'))
        }

        window.addEventListener('storage', syncAuth)

        const interval = setInterval(syncAuth, 500)

        return () => {
            window.removeEventListener('storage', syncAuth)
            clearInterval(interval)
        }
    }, [])

    const handleStartClick = () => {
        const currentUser = localStorage.getItem('currentUser')
        const authRole = localStorage.getItem('authRole')

        if (currentUser && authRole === 'admin') {
            navigate('/admin')
            return
        }

        if (currentUser) {
            navigate('/profile')
            return
        }

        navigate('/register')
    }

    return (
        <>
            <div className="container">
                <nav className={styles.navbar}>
                    <div className={styles.left}>
                        <NavLink className={styles.logo} to="/">
                            <h1>SkillSwap</h1>
                        </NavLink>
                    </div>

                    <div className={styles.info}>
                        <ul>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? styles.active : ''
                                    }
                                >
                                    Главная
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/skills"
                                    className={({ isActive }) =>
                                        isActive ? styles.active : ''
                                    }
                                >
                                    Каталог навыков
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/requests"
                                    className={({ isActive }) =>
                                        isActive ? styles.active : ''
                                    }
                                >
                                    Обмен навыками
                                </NavLink>
                            </li>

                            {!isAuth && (
                                <>
                                    <li>
                                        <NavLink
                                            to="/login"
                                            className={({ isActive }) =>
                                                isActive ? styles.active : ''
                                            }
                                        >
                                            Вход
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            to="/register"
                                            className={({ isActive }) =>
                                                isActive ? styles.active : ''
                                            }
                                        >
                                            Регистрация
                                        </NavLink>
                                    </li>
                                </>
                            )}
                        </ul>

                        <div>
                            <button
                                type="button"
                                className={styles.adminBtn}
                                onClick={handleStartClick}
                            >
                                {isAuth
                                    ? 'Перейти в профиль'
                                    : 'Начать сейчас'}
                            </button>
                        </div>

                        <div className={styles.burger}>
                            <div
                                onClick={() => setBurger(!burger)}
                                className={styles.burgerBtn}
                            >
                                <p className={burger ? styles.close : ''}></p>
                            </div>
                        </div>
                    </div>
                </nav>

                {burger && (
                    <div className={styles.burgerContent}>
                        <ul>
                            <li>
                                <NavLink
                                    onClick={() => setBurger(false)}
                                    to="/"
                                >
                                    Главная
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    onClick={() => setBurger(false)}
                                    to="/skills"
                                >
                                    Каталог навыков
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    onClick={() => setBurger(false)}
                                    to="/requests"
                                >
                                    Обмен навыками
                                </NavLink>
                            </li>

                            {!isAuth && (
                                <>
                                    <li>
                                        <NavLink
                                            onClick={() => setBurger(false)}
                                            to="/login"
                                        >
                                            Вход
                                        </NavLink>
                                    </li>

                                    <li>
                                        <NavLink
                                            onClick={() => setBurger(false)}
                                            to="/register"
                                        >
                                            Регистрация
                                        </NavLink>
                                    </li>
                                </>
                            )}

                            <div>
                                <button
                                    type="button"
                                    className={styles.adminBtn}
                                    onClick={() => {
                                        setBurger(false)
                                        handleStartClick()
                                    }}
                                >
                                    {isAuth
                                        ? 'Профиль'
                                        : 'Начать сейчас'}
                                </button>
                            </div>
                        </ul>
                    </div>
                )}
            </div>

            <div className="outlet">
                <Outlet />
            </div>
        </>
    )
}

export default Layout
