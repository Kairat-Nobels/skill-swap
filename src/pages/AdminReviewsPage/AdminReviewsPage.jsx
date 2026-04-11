import { useEffect, useState } from 'react'
import styles from './adminReviewsPage.module.css'
import { recalculateUserRating, reviewsApi, usersApi } from '../../api/mokky'

function AdminReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [users, setUsers] = useState([])

  useEffect(() => {
    const loadData = async () => {
      try {
        const [reviewsData, usersData] = await Promise.all([
          reviewsApi.getAll(),
          usersApi.getAll(),
        ])

        setReviews(Array.isArray(reviewsData) ? reviewsData : [])
        setUsers(Array.isArray(usersData) ? usersData : [])
      } catch (error) {
        console.error(error)
        setReviews([])
      }
    }

    loadData()
  }, [])

  const handleDeleteReview = async (review) => {
    const confirmed = window.confirm('Удалить этот отзыв?')
    if (!confirmed) return

    try {
      await reviewsApi.remove(review.id)

      // 🔥 пересчёт рейтинга
      await recalculateUserRating(review.userId)

      setReviews((prev) =>
        prev.filter((item) => item.id !== review.id)
      )
    } catch (error) {
      alert(error.message || 'Ошибка удаления отзыва')
    }
  }

  // 🔥 получаем имя пользователя
  const getUserName = (userId) => {
    const user = users.find(
      (u) => String(u.id) === String(userId)
    )
    return user?.name || 'Не найден'
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h2>Отзывы</h2>
          <p>Управление отзывами пользователей платформы</p>
        </div>

        <div className={styles.countBox}>
          Всего: <span>{reviews.length}</span>
        </div>
      </div>

      {reviews.length ? (
        <div className={styles.list}>
          {reviews.map((review) => (
            <div key={review.id} className={styles.card}>
              <div className={styles.top}>
                <div>
                  <h3>{review.author || 'Пользователь'}</h3>
                  <p>
                    Для профиля:{' '}
                    <span>{getUserName(review.userId)}</span>
                  </p>
                </div>

                <div className={styles.rating}>
                  ⭐ {review.rating || 0}
                </div>
              </div>

              <div className={styles.text}>
                {review.text || 'Текст отзыва отсутствует'}
              </div>

              <div className={styles.actions}>
                <button
                  className={styles.deleteBtn}
                  onClick={() => handleDeleteReview(review)}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyBox}>
          <h3>Отзывов пока нет</h3>
          <p>Когда пользователи начнут оставлять отзывы, они появятся здесь.</p>
        </div>
      )}
    </div>
  )
}

export default AdminReviewsPage