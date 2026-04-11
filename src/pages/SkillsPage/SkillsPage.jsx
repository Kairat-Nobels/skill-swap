import { useEffect, useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './skillsPage.module.css'
import { usersApi } from '../../api/mokky'

function SkillsPage() {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)

    const loadUsers = async () => {
      try {
        const data = await usersApi.getAll()
        setUsers(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Ошибка загрузки пользователей:', error)
        setUsers([])
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase()

    if (!query) return users

    return users.filter((user) => {
      const inName = user.name?.toLowerCase().includes(query)
      const inUniversity = user.university?.toLowerCase().includes(query)
      const inTitle = user.title?.toLowerCase().includes(query)
      const inDescription = user.description?.toLowerCase().includes(query)
      const inTags = Array.isArray(user.tags)
        ? user.tags.some((tag) => String(tag).toLowerCase().includes(query))
        : false

      return inName || inUniversity || inTitle || inDescription || inTags
    })
  }, [search, users])

  return (
    <section className={styles.skillsSection}>
      <div className="container">
        <div className={styles.heroCard}>
          <div>
            <h1>Каталог навыков</h1>
            <p>
              Найди студента по нужному навыку, посмотри профиль,
              портфолио и свяжись напрямую через Telegram или WhatsApp.
            </p>
          </div>

          <NavLink to="/register" className={styles.heroBtn}>
            Присоединиться
          </NavLink>
        </div>

        <div className={styles.searchCard}>
          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Поиск по имени, навыку, университету..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.pageHead}>
          <h2>Все пользователи</h2>
          <span>Найдено: {filteredUsers.length}</span>
        </div>

        {loading ? (
          <div className={styles.emptyBox}>
            <h3>Загрузка...</h3>
            <p>Подгружаем пользователей платформы.</p>
          </div>
        ) : filteredUsers.length ? (
          <div className={styles.cardsGrid}>
            {filteredUsers.map((user) => (
              <div key={user.id} className={styles.userCard}>
                <div className={styles.userTop}>
                  <img
                    src={
                      user.image ||
                      'https://randomuser.me/api/portraits/lego/1.jpg'
                    }
                    alt={user.name}
                  />

                  <div className={styles.userMeta}>
                    <h3>{user.name}</h3>
                    <p>{user.title || 'Student'}</p>
                    <span>{user.university || 'University'}</span>
                  </div>
                </div>

                <div className={styles.ratingRow}>
                  <span>⭐ {user.rating || 0}</span>
                </div>

                <div className={styles.userDescription}>
                  {user.description || 'Описание пока не добавлено'}
                </div>

                <div className={styles.tags}>
                  {user.tags?.length ? (
                    user.tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))
                  ) : (
                    <span>Без навыков</span>
                  )}
                </div>

                <NavLink
                  to={`/users/${user.id}`}
                  className={styles.cardBtn}
                >
                  Подробнее
                </NavLink>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.emptyBox}>
            <h3>Ничего не найдено</h3>
            <p>
              Попробуй изменить запрос или сократить количество слов.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default SkillsPage
