import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './loginPage.module.css'
import { authApi, setAuthData } from '../../api/mokky'

function LoginPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const { email, password } = formData

    if (!email.trim() || !password.trim()) {
      setError('Пожалуйста, заполните все поля')
      return
    }

    try {
      setLoading(true)

      const response = await authApi.login({
        email: email.trim(),
        password: password.trim(),
      })

      console.log('LOGIN RESPONSE:', response)

      const authUser = response?.data || response?.user || response
      const token = response?.token

      if (!authUser || !token) {
        throw new Error('Некорректный ответ от сервера')
      }

      setAuthData({
        token,
        user: authUser,
      })

      if (authUser.role === 'admin') {
        navigate('/admin')
      } else {
        navigate('/profile')
      }
    } catch (err) {
      console.error('LOGIN ERROR:', err)
      setError(err.message || 'Ошибка входа')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.loginSection}>
      <div className="container">
        <div className={styles.loginWrapper}>
          <div className={styles.left}>
            <div className={styles.badge}>SkillSwap</div>

            <h1>Добро пожаловать!</h1>

            <p>
              Войди в свой аккаунт, чтобы продолжить обмен навыками,
              редактировать профиль и находить новых студентов.
            </p>

            <div className={styles.imageBox}>
              <img
                src="https://img.freepik.com/free-vector/secure-login-concept-illustration_114360-4685.jpg"
                alt="login"
              />
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.tabs}>
              <button className={`${styles.tab} ${styles.activeTab}`}>
                Вход
              </button>
              <Link to="/register" className={styles.tabLink}>
                Регистрация
              </Link>
            </div>

            <div className={styles.formCard}>
              <h2>Log in</h2>
              <p className={styles.subText}>
                Введите свои данные для входа в аккаунт
              </p>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Введите email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="password">Пароль</label>
                  <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Введите пароль"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>

                {error && <div className={styles.error}>{error}</div>}

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? 'Входим...' : 'Войти'}
                </button>
              </form>

              <div className={styles.bottomText}>
                Нет аккаунта?{' '}
                <Link to="/register">Создать аккаунт</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
