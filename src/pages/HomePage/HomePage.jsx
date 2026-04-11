import styles from './homePage.module.css'
import { NavLink } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import Footer from '../../components/Footer/Footer'
import { usersApi, reviewsApi, categoriesApi, getCurrentUser } from '../../api/mokky'

function HomePage() {
  const [users, setUsers] = useState([])
  const [reviews, setReviews] = useState([])
  const [categories, setCategories] = useState([])

  const currentUser = getCurrentUser()

  useEffect(() => {
    window.scrollTo(0, 0)

    const loadHomeData = async () => {
      try {
        const [usersData, reviewsData, categoriesData] = await Promise.all([
          usersApi.getAll(),
          reviewsApi.getAll(),
          categoriesApi.getAll(),
        ])

        setUsers(Array.isArray(usersData) ? usersData : [])
        setReviews(Array.isArray(reviewsData) ? reviewsData : [])
        setCategories(Array.isArray(categoriesData) ? categoriesData : [])
      } catch (error) {
        console.error('Ошибка загрузки главной страницы:', error)
        setUsers([])
        setReviews([])
        setCategories([])
      }
    }

    loadHomeData()
  }, [])

  const popularUsers = useMemo(() => {
    if (!users.length) return []

    const usersWithRating = users.map((user) => {
      const userReviews = reviews.filter(
        (review) => String(review.userId) === String(user.id)
      )

      const averageRating = userReviews.length
        ? (
          userReviews.reduce(
            (sum, review) => sum + Number(review.rating || 0),
            0
          ) / userReviews.length
        ).toFixed(1)
        : Number(user.rating || 0).toFixed(1)

      return {
        ...user,
        rating: averageRating,
      }
    })

    return usersWithRating
      .filter((user) => user.name && user.title)
      .sort((a, b) => Number(b.rating) - Number(a.rating))
      .slice(0, 3)
  }, [users, reviews])

  const displayCategories = useMemo(() => {
    const icons = ['💻', '🎨', '🗣️', '📈', '🎬', '📷', '📚', '✨']

    if (categories.length) {
      return categories.slice(0, 6).map((category, index) => ({
        ...category,
        icon: icons[index] || '✨',
      }))
    }

    return []
  }, [categories])

  const features = [
    {
      id: 1,
      title: 'Удобный поиск',
      text: 'Находи студентов по навыкам, направлениям и интересам в одном каталоге.',
      icon: '🔎',
    },
    {
      id: 2,
      title: 'Профили и портфолио',
      text: 'Показывай свои работы, опыт и сильные стороны в красивом профиле.',
      icon: '👤',
    },
    {
      id: 3,
      title: 'Отзывы и рейтинг',
      text: 'Формируй доверие через отзывы других студентов и личный рейтинг.',
      icon: '⭐',
    },
    {
      id: 4,
      title: 'Связь через Telegram и WhatsApp',
      text: 'Без сложного внутреннего чата — только быстрый переход в удобный мессенджер.',
      icon: '📲',
    },
  ]

  return (
    <>
      <section className={styles.heroSection}>
        <div className={styles.heroBox}>
          <div className={styles.heroLeft}>
            <h1>
              Обменивайся знаниями
              <br />
              и навыками с другими
              <br />
              студентами!
            </h1>

            <p>
              SkillSwap — платформа, где студенты могут находить друг друга,
              делиться практическими навыками, показывать портфолио и
              связываться напрямую.
            </p>

            <div className={styles.heroActions}>
              <NavLink to="/skills" className={styles.heroBtn}>
                Начать сейчас
              </NavLink>

              <NavLink
                to={currentUser ? '/profile' : '/register'}
                className={styles.heroBtnOutline}
              >
                {currentUser ? 'Мой профиль' : 'Регистрация'}
              </NavLink>
            </div>
          </div>

          <div className={styles.heroRight}>
            <img
              src="https://img.freepik.com/free-vector/students-studying-together-online-course_74855-6513.jpg"
              alt="students"
            />
          </div>
        </div>
      </section>

      <section className={styles.skillsPreview}>
        <div className={styles.sectionTop}>
          <h2>Популярные пользователи</h2>
          <NavLink to="/skills">Смотреть все</NavLink>
        </div>

        <div className={styles.cardsGrid}>
          {popularUsers.length ? (
            popularUsers.map((user) => (
              <div key={user.id} className={styles.userCard}>
                <div className={styles.userTop}>
                  <img
                    src={
                      user.image ||
                      'https://randomuser.me/api/portraits/lego/1.jpg'
                    }
                    alt={user.name}
                  />
                  <div>
                    <h3>{user.name}</h3>
                    <p>{user.title}</p>
                    <span>⭐ {user.rating}</span>
                  </div>
                </div>

                <div className={styles.userDescription}>
                  {user.description || 'Описание пока не добавлено.'}
                </div>

                <div className={styles.tags}>
                  {user.tags?.length ? (
                    user.tags.map((tag, index) => (
                      <span key={index}>
                        {String(tag).startsWith('#') ? tag : `#${tag}`}
                      </span>
                    ))
                  ) : (
                    <span>#skills</span>
                  )}
                </div>

                <NavLink to={`/users/${user.id}`} className={styles.cardBtn}>
                  Подробнее
                </NavLink>
              </div>
            ))
          ) : (
            <div className={styles.userCard}>
              <div className={styles.userDescription}>
                Пока пользователей мало. Зарегистрируйся и заполни профиль,
                чтобы попасть в каталог.
              </div>
            </div>
          )}
        </div>
      </section>

      <section className={styles.categoriesSection}>
        <div className={styles.sectionHead}>
          <h2>Категории навыков</h2>
          <p>
            Выбери интересующее направление и найди студента, который может
            помочь тебе прокачать нужный навык.
          </p>
        </div>

        <div className={styles.categoriesGrid}>
          {displayCategories.map((category) => (
            <div key={category.id} className={styles.categoryCard}>
              <div className={styles.categoryIcon}>{category.icon}</div>
              <h3>{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.featuresSection}>
        <div className={styles.sectionHead}>
          <h2>Почему именно SkillSwap</h2>
          <p>
            Мы убрали лишнее и оставили только тот функционал, который реально
            нужен студентам для обмена навыками.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((item) => (
            <div key={item.id} className={styles.featureCard}>
              <div className={styles.featureIcon}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className={styles.ctaBox}>
          <div>
            <h2>Готов начать обмен навыками?</h2>
            <p>
              Создай профиль, добавь свои навыки и найди других студентов для
              взаимного обучения.
            </p>
          </div>

          <NavLink
            to={currentUser ? '/profile' : '/register'}
            className={styles.ctaBtn}
          >
            {currentUser ? 'Перейти в профиль' : 'Зарегистрироваться'}
          </NavLink>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default HomePage
