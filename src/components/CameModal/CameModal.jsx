import { useEffect, useState } from "react"
import styles from "./cameModal.module.css"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { loginAdmin } from "../../redux/slices/adminSlice"

function CameModal({ setModal }) {
    const [login, setLogin] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // если у тебя в adminSlice есть loading/error — будет круто
    const { loading, error } = useSelector((s) => s.adminReducer || {})

    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => (document.body.style.overflow = "")
    }, [])

    const closeModal = (e) => {
        if (e.target === e.currentTarget) setModal(false)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const res = await dispatch(loginAdmin({ login, password }))

        if (res.meta.requestStatus === "fulfilled") {
            setModal(false)

            if (res.payload?.role === "admin") navigate("/admin")
            else if (res.payload?.role === "teacher") navigate("/teacher")
            else navigate("/")
        }
    }

    return (
        <div onClick={closeModal} className={styles.window}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Вход</h2>
                        <p className={styles.subTitle}>Админ / Учитель</p>
                    </div>

                    <button
                        type="button"
                        className={styles.closeX}
                        onClick={() => setModal(false)}
                        aria-label="close"
                    >
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label>Login</label>
                        <input
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            required
                            placeholder="Введите логин"
                            autoComplete="username"
                        />
                    </div>

                    <div className={styles.field}>
                        <label>Пароль</label>
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            required
                            placeholder="Введите пароль"
                            autoComplete="current-password"
                        />
                    </div>

                    {error ? <div className={styles.error}>{String(error)}</div> : null}

                    <button className={styles.submit} type="submit" disabled={loading}>
                        {loading ? "Вход..." : "Войти"}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CameModal