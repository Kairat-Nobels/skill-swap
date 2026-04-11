import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from './registerPage.module.css'
import { authApi, setAuthData } from '../../api/mokky'

function RegisterPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    university: '',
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

    const { name, email, password, confirmPassword, university } = formData

    if (
      !name.trim() ||
      !email.trim() ||
      !password.trim() ||
      !confirmPassword.trim() ||
      !university.trim()
    ) {
      setError('Пожалуйста, заполните все поля')
      return
    }

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    if (password !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    try {
      setLoading(true)

      const response = await authApi.register({
        name,
        email,
        password,
        university,
        role: 'user',
        title: 'Student',
        image: 'https://randomuser.me/api/portraits/lego/1.jpg',
        rating: 0,
        description: '',
        telegram: '',
        whatsapp: '',
        tags: [],
      })

      setAuthData({
        token: response.token,
        user: response.data,
      })

      navigate('/profile')
    } catch (err) {
      setError(err.message || 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className={styles.registerSection}>
      <div className="container">
        <div className={styles.registerWrapper}>
          <div className={styles.left}>
            <div className={styles.badge}>SkillSwap</div>

            <h1>Create your account</h1>

            <p>
              Зарегистрируйся, чтобы создать профиль, добавить свои
              навыки, показать портфолио и начать обмен знаниями с
              другими студентами.
            </p>

            <div className={styles.imageBox}>
              <img
                src="https://img.freepik.com/free-vector/sign-up-concept-illustration_114360-7865.jpg"
                alt="register"
              />
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.tabs}>
              <Link to="/login" className={styles.tabLink}>
                Вход
              </Link>
              <button className={`${styles.tab} ${styles.activeTab}`}>
                Регистрация
              </button>
            </div>

            <div className={styles.formCard}>
              <h2>Sign up</h2>
              <p className={styles.subText}>
                Создай аккаунт и начни пользоваться платформой
              </p>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                  <label htmlFor="name">Имя</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="Введите имя"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="university">Университет</label>
                  <input
                    id="university"
                    type="text"
                    name="university"
                    placeholder="Введите университет"
                    value={formData.university}
                    onChange={handleChange}
                  />
                </div>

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

                <div className={styles.field}>
                  <label htmlFor="confirmPassword">
                    Подтвердите пароль
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    placeholder="Повторите пароль"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>

                {error && <div className={styles.error}>{error}</div>}

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? 'Регистрируем...' : 'Зарегистрироваться'}
                </button>
              </form>

              <div className={styles.bottomText}>
                Уже есть аккаунт? <Link to="/login">Войти</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
