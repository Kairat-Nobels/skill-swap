import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import styles from './layout.module.css'
import CameModal from '../../components/CameModal/CameModal'

function Layout() {
    const [modal, setModal] = useState(false)
    const [burger, setBurger] = useState(false)
    const [isAuth, setIsAuth] = useState(!!localStorage.getItem('authUser'))

    const navigate = useNavigate()

    useEffect(() => {
        document.body.style.overflow = burger ? 'hidden' : ''

        return () => {
            document.body.style.overflow = ''
        }
    }, [burger])

    useEffect(() => {
        const syncAuth = () => {
            setIsAuth(!!localStorage.getItem('authUser'))
        }

        window.addEventListener('storage', syncAuth)
        const interval = setInterval(syncAuth, 500)

        return () => {
            window.removeEventListener('storage', syncAuth)
            clearInterval(interval)
        }
    }, [])

    const handleCabinetClick = (e) => {
        e.preventDefault()
        e.stopPropagation()

        const authUser = localStorage.getItem('authUser')
        const authRole = localStorage.getItem('authRole')

        if (authUser && authRole === 'admin') {
            navigate('/admin')
            return
        }

        if (authUser) {
            navigate('/profile')
            return
        }

        setModal(true)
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
                        </ul>

                        <div>
                            <button
                                type="button"
                                className={styles.adminBtn}
                                onClick={handleCabinetClick}
                            >
                                {isAuth ? 'Личный кабинет' : 'Начать сейчас'}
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
                                    className={({ isActive }) =>
                                        isActive ? styles.active : ''
                                    }
                                >
                                    Главная
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    onClick={() => setBurger(false)}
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
                                    onClick={() => setBurger(false)}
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
                                    onClick={() => setBurger(false)}
                                    to="/register"
                                    className={({ isActive }) =>
                                        isActive ? styles.active : ''
                                    }
                                >
                                    Регистрация
                                </NavLink>
                            </li>

                            <div>
                                <button
                                    type="button"
                                    className={styles.adminBtn}
                                    onClick={(e) => {
                                        setBurger(false)
                                        handleCabinetClick(e)
                                    }}
                                >
                                    {isAuth ? 'Личный кабинет' : 'Начать сейчас'}
                                </button>
                            </div>
                        </ul>
                    </div>
                )}

                {modal && <CameModal setModal={setModal} />}
            </div>

            <div className="outlet">
                <Outlet />
            </div>
        </>
    )
}

export default Layout
