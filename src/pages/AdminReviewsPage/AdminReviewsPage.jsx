import { useEffect, useState } from 'react'
import styles from './adminReviewsPage.module.css'
import { recalculateUserRating, reviewsApi, usersApi } from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function AdminReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [users, setUsers] = useState([])
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [selectedReview, setSelectedReview] =
    useState(null)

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

  const handleDeleteReview = async () => {
    if (!selectedReview) return

    try {
      await reviewsApi.remove(selectedReview.id)

      await recalculateUserRating(
        selectedReview.userId
      )

      setReviews((prev) =>
        prev.filter(
          (item) =>
            item.id !== selectedReview.id
        )
      )
    } catch (error) {
      alert(
        error.message ||
        'Ошибка удаления отзыва'
      )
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
                  onClick={() => {
                    setSelectedReview(review)
                    setDeleteOpen(true)
                  }}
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
      <DeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDeleteReview}
      />
    </div>
  )
}

export default AdminReviewsPage