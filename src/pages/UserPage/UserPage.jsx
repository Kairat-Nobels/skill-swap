import { useEffect, useMemo, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import styles from './userPage.module.css'
import {
  usersApi,
  reviewsApi,
  portfoliosApi,
  getCurrentUser,
  recalculateUserRating,
} from '../../api/mokky'

function UserPage() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [allReviews, setAllReviews] = useState([])
  const [allPortfolios, setAllPortfolios] = useState([])
  const [loading, setLoading] = useState(true)

  const [reviewForm, setReviewForm] = useState({
    text: '',
    rating: 5,
  })
  const [reviewError, setReviewError] = useState('')
  const [reviewLoading, setReviewLoading] = useState(false)

  const currentUser = getCurrentUser()

  useEffect(() => {
    window.scrollTo(0, 0)

    const loadUserData = async () => {
      try {
        const [userData, reviewsData, portfoliosData] = await Promise.all([
          usersApi.getById(id),
          reviewsApi.getAll(),
          portfoliosApi.getAll(),
        ])

        setUser(userData || null)
        setAllReviews(Array.isArray(reviewsData) ? reviewsData : [])
        setAllPortfolios(Array.isArray(portfoliosData) ? portfoliosData : [])
      } catch (error) {
        console.error('Ошибка загрузки пользователя:', error)
        setUser(null)
        setAllReviews([])
        setAllPortfolios([])
      } finally {
        setLoading(false)
      }
    }

    loadUserData()
  }, [id])

  const reviews = useMemo(() => {
    if (!user?.id || !Array.isArray(allReviews)) return []
    return allReviews.filter(
      (review) => String(review.userId) === String(user.id)
    )
  }, [allReviews, user])

  const portfolio = useMemo(() => {
    if (!user?.id || !Array.isArray(allPortfolios)) return []
    return allPortfolios.filter(
      (item) => String(item.userId) === String(user.id)
    )
  }, [allPortfolios, user])

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0
    const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0)
    return (total / reviews.length).toFixed(1)
  }, [reviews])

  const isOwnProfile = useMemo(() => {
    if (!currentUser || !user) return false
    return String(currentUser.id) === String(user.id)
  }, [currentUser, user])

  const alreadyReviewed = useMemo(() => {
    if (!currentUser || !user) return false
    return reviews.some(
      (review) =>
        String(review.authorId) === String(currentUser.id) &&
        String(review.userId) === String(user.id)
    )
  }, [reviews, currentUser, user])

  const telegramLink = useMemo(() => {
    if (!user?.telegram) return ''
    return user.telegram.startsWith('http')
      ? user.telegram
      : `https://t.me/${user.telegram.replace('@', '')}`
  }, [user])

  const whatsappLink = useMemo(() => {
    if (!user?.whatsapp) return ''
    const cleanPhone = String(user.whatsapp).replace(/[^\d]/g, '')
    return `https://wa.me/${cleanPhone}`
  }, [user])

  const handleReviewChange = (e) => {
    const { name, value } = e.target
    setReviewForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    setReviewError('')

    if (!currentUser) {
      setReviewError('Чтобы оставить отзыв, сначала войдите в аккаунт')
      return
    }

    if (isOwnProfile) {
      setReviewError('Нельзя оставить отзыв самому себе')
      return
    }

    if (alreadyReviewed) {
      setReviewError('Вы уже оставили отзыв этому пользователю')
      return
    }

    if (!reviewForm.text.trim()) {
      setReviewError('Введите текст отзыва')
      return
    }

    try {
      setReviewLoading(true)

      const newReview = await reviewsApi.create({
        userId: user.id,
        authorId: currentUser.id,
        author: currentUser.name || 'Пользователь',
        text: reviewForm.text.trim(),
        rating: Number(reviewForm.rating),
        createdAt: new Date().toISOString(),
      })

      setAllReviews((prev) => [...prev, newReview])
      await recalculateUserRating(user.id)
      setReviewForm({
        text: '',
        rating: 5,
      })
    } catch (error) {
      console.error('Ошибка создания отзыва:', error)
      setReviewError(error.message || 'Не удалось оставить отзыв')
    } finally {
      setReviewLoading(false)
    }
  }

  if (loading) {
    return (
      <section className={styles.userSection}>
        <div className="container">
          <div className={styles.notFoundBox}>
            <h2>Загрузка...</h2>
            <p>Подгружаем профиль пользователя.</p>
          </div>
        </div>
      </section>
    )
  }

  if (!user) {
    return (
      <section className={styles.userSection}>
        <div className="container">
          <div className={styles.notFoundBox}>
            <h2>Пользователь не найден</h2>
            <p>Возможно, профиль был удалён или ссылка неверная.</p>
            <NavLink to="/skills" className={styles.backBtn}>
              Вернуться в каталог
            </NavLink>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.userSection}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.leftCol}>
            <div className={styles.profileCard}>
              <div className={styles.avatarBox}>
                <img
                  src={
                    user.image ||
                    'https://randomuser.me/api/portraits/lego/1.jpg'
                  }
                  alt={user.name}
                />
              </div>

              <h1>{user.name}</h1>
              <p className={styles.userTitle}>
                {user.title || 'Student'}
              </p>
              <p className={styles.userUniversity}>
                {user.university || 'University'}
              </p>

              <div className={styles.ratingRow}>
                <span>⭐</span>
                <strong>{averageRating}</strong>
              </div>

              <div className={styles.tags}>
                {user.tags?.length ? (
                  user.tags.map((tag, index) => (
                    <span key={index}>{tag}</span>
                  ))
                ) : (
                  <span>Навыки не указаны</span>
                )}
              </div>

              <div className={styles.actions}>
                {telegramLink && (
                  <a
                    href={telegramLink}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.telegramBtn}
                  >
                    Telegram
                  </a>
                )}

                {whatsappLink && (
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.whatsappBtn}
                  >
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className={styles.rightCol}>
            <div className={styles.aboutCard}>
              <div className={styles.blockHead}>
                <h3>О пользователе</h3>
              </div>

              <p className={styles.aboutText}>
                {user.description || 'Описание пока не добавлено.'}
              </p>
            </div>

            <div className={styles.portfolioCard}>
              <div className={styles.blockHead}>
                <h3>Портфолио</h3>
              </div>

              {portfolio.length ? (
                <div className={styles.portfolioGrid}>
                  {portfolio.map((item, index) => (
                    <div key={item.id || index} className={styles.portfolioItem}>
                      <img
                        src={item.image}
                        alt={item.title || 'portfolio'}
                      />
                      <div className={styles.portfolioBody}>
                        <h4>{item.title || 'Project'}</h4>
                        <p>
                          {item.description || 'Описание отсутствует'}
                        </p>
                        {item.projectUrl && (
                          <a
                            href={item.projectUrl}
                            target="_blank"
                            rel="noreferrer"
                            className={styles.projectLink}
                          >
                            Открыть проект
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.emptyText}>
                  Пока портфолио не добавлено
                </p>
              )}
            </div>

            <div className={styles.reviewsCard}>
              <div className={styles.blockHead}>
                <h3>Отзывы</h3>
              </div>

              {reviews.length ? (
                <div className={styles.reviewList}>
                  {reviews.map((review, index) => (
                    <div key={review.id || index} className={styles.reviewItem}>
                      <strong>
                        {review.author || 'Пользователь'} • ⭐ {review.rating || 0}
                      </strong>
                      <p>{review.text || 'Без текста'}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.emptyText}>
                  Пока отзывов нет
                </p>
              )}
            </div>

            {!isOwnProfile && (
              <div className={styles.reviewsCard}>
                <div className={styles.blockHead}>
                  <h3>Оставить отзыв</h3>
                </div>

                {alreadyReviewed ? (
                  <p className={styles.emptyText}>
                    Вы уже оставили отзыв этому пользователю
                  </p>
                ) : (
                  <form onSubmit={handleReviewSubmit} className={styles.form}>
                    <div className={styles.field}>
                      <label>Оценка</label>
                      <select
                        name="rating"
                        value={reviewForm.rating}
                        onChange={handleReviewChange}
                        className={styles.select}
                      >
                        <option value={5}>5</option>
                        <option value={4}>4</option>
                        <option value={3}>3</option>
                        <option value={2}>2</option>
                        <option value={1}>1</option>
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label>Текст отзыва</label>
                      <textarea
                        name="text"
                        value={reviewForm.text}
                        onChange={handleReviewChange}
                        placeholder="Напишите отзыв"
                        className={styles.textarea}
                      />
                    </div>

                    {reviewError && (
                      <p className={styles.errorText}>{reviewError}</p>
                    )}

                    <button
                      type="submit"
                      className={styles.backBtn}
                      disabled={reviewLoading}
                    >
                      {reviewLoading ? 'Отправка...' : 'Оставить отзыв'}
                    </button>
                  </form>
                )}
              </div>
            )}

            <div className={styles.bottomActions}>
              <NavLink to="/skills" className={styles.backBtn}>
                Назад в каталог
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UserPage
