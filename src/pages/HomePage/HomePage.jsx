import styles from './homePage.module.css'
import { NavLink } from 'react-router-dom'
import { useEffect, useMemo } from 'react'
import { useSelector } from 'react-redux'
import Footer from '../../components/Footer/Footer'

function HomePage() {
  const { users } = useSelector((state) => state.usersReducer || {})
  const { reviews } = useSelector((state) => state.reviewsReducer || {})

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const popularUsers = useMemo(() => {
    if (Array.isArray(users) && users.length) {
      return users.slice(0, 3)
    }

    return [
      {
        id: 1,
        name: 'Артем Карпов',
        title: 'Python & JavaScript Tutor',
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        rating: 4.8,
        description: 'Помогаю студентам освоить Python, JavaScript и основы веб-разработки.',
        tags: ['#программирование', '#python', '#javascript'],
      },
      {
        id: 2,
        name: 'Вика Лавкина',
        title: 'UI/UX Designer',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
        rating: 4.7,
        description: 'Обучу Figma, основам дизайна интерфейсов и созданию портфолио.',
        tags: ['#figma', '#uiux', '#design'],
      },
      {
        id: 3,
        name: 'Виолет Ивашенко',
        title: 'English Speaking Mentor',
        image: 'https://randomuser.me/api/portraits/women/68.jpg',
        rating: 4.9,
        description: 'Помогаю подтянуть разговорный английский и подготовиться к интервью.',
        tags: ['#english', '#speaking', '#interview'],
      },
    ]
  }, [users])

  const categories = [
    { id: 1, name: 'Программирование', icon: '💻' },
    { id: 2, name: 'Дизайн', icon: '🎨' },
    { id: 3, name: 'Языки', icon: '🗣️' },
    { id: 4, name: 'Маркетинг', icon: '📈' },
  ]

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

              <NavLink to="/register" className={styles.heroBtnOutline}>
                Регистрация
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
          <h2>Популярные навыки</h2>
          <NavLink to="/skills">Смотреть все</NavLink>
        </div>

        <div className={styles.cardsGrid}>
          {popularUsers.map((user) => (
            <div key={user.id} className={styles.userCard}>
              <div className={styles.userTop}>
                <img src={user.image} alt={user.name} />
                <div>
                  <h3>{user.name}</h3>
                  <p>{user.title}</p>
                  <span>⭐ {user.rating}</span>
                </div>
              </div>

              <div className={styles.userDescription}>
                {user.description}
              </div>

              <div className={styles.tags}>
                {user.tags?.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>

              <NavLink to={`/users/${user.id}`} className={styles.cardBtn}>
                Подробнее
              </NavLink>
            </div>
          ))}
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
          {categories.map((category) => (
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

          <NavLink to="/register" className={styles.ctaBtn}>
            Зарегистрироваться
          </NavLink>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default HomePage
