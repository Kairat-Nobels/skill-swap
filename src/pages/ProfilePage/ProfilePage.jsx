import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './profilePage.module.css'
import {
  authApi,
  clearAuthData,
  getToken,
  setAuthData,
  usersApi,
  reviewsApi,
  portfoliosApi,
} from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function ProfilePage() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [allReviews, setAllReviews] = useState([])
  const [allPortfolios, setAllPortfolios] = useState([])
  const [loading, setLoading] = useState(true)
  const [portfolioLoading, setPortfolioLoading] = useState(false)

  const [modalOpen, setModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    university: '',
    title: '',
    description: '',
    telegram: '',
    whatsapp: '',
    image: '',
    tags: '',
  })

  const [portfolioForm, setPortfolioForm] = useState({
    title: '',
    image: '',
    description: '',
    projectUrl: '',
  })

  useEffect(() => {
    window.scrollTo(0, 0)

    const loadProfile = async () => {
      try {
        const meResponse = await authApi.me()
        const currentUser = meResponse.data || meResponse

        if (!currentUser) {
          clearAuthData()
          navigate('/login')
          return
        }

        setUser(currentUser)
        setFormData({
          name: currentUser.name || '',
          university: currentUser.university || '',
          title: currentUser.title || '',
          description: currentUser.description || '',
          telegram: currentUser.telegram || '',
          whatsapp: currentUser.whatsapp || '',
          image: currentUser.image || '',
          tags: Array.isArray(currentUser.tags)
            ? currentUser.tags.join(', ')
            : '',
        })

        const token = getToken()
        if (token) {
          setAuthData({
            token,
            user: currentUser,
          })
        }

        try {
          const [reviewsData, portfoliosData] = await Promise.all([
            reviewsApi.getAll(),
            portfoliosApi.getAll(),
          ])

          setAllReviews(Array.isArray(reviewsData) ? reviewsData : [])
          setAllPortfolios(Array.isArray(portfoliosData) ? portfoliosData : [])
        } catch {
          setAllReviews([])
          setAllPortfolios([])
        }
      } catch {
        clearAuthData()
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [navigate])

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
    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating || 0),
      0
    )
    return (total / reviews.length).toFixed(1)
  }, [reviews])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePortfolioChange = (e) => {
    const { name, value } = e.target

    setPortfolioForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = async (e) => {
    e.preventDefault()

    if (!user) return

    const parsedTags = formData.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    const updatedPayload = {
      name: formData.name,
      university: formData.university,
      title: formData.title,
      description: formData.description,
      telegram: formData.telegram,
      whatsapp: formData.whatsapp,
      image: formData.image,
      tags: parsedTags,
    }

    try {
      const response = await usersApi.update(user.id, updatedPayload)

      const mergedUser = {
        ...user,
        ...updatedPayload,
        ...(response || {}),
      }

      setUser(mergedUser)

      const token = getToken()
      if (token) {
        setAuthData({
          token,
          user: mergedUser,
        })
      }

      alert('Изменения сохранены')
    } catch (error) {
      alert(error.message || 'Ошибка при сохранении профиля')
    }
  }

  const handleAddPortfolio = async (e) => {
    e.preventDefault()

    if (!user) return

    if (
      !portfolioForm.title.trim() ||
      !portfolioForm.image.trim() ||
      !portfolioForm.description.trim() ||
      !portfolioForm.projectUrl.trim()
    ) {
      alert('Заполните все поля портфолио')
      return
    }

    try {
      setPortfolioLoading(true)

      const createdItem = await portfoliosApi.create({
        userId: user.id,
        title: portfolioForm.title.trim(),
        image: portfolioForm.image.trim(),
        description: portfolioForm.description.trim(),
        projectUrl: portfolioForm.projectUrl.trim(),
      })

      setAllPortfolios((prev) => [...prev, createdItem])

      setPortfolioForm({
        title: '',
        image: '',
        description: '',
        projectUrl: '',
      })
    } catch (error) {
      alert(error.message || 'Ошибка при добавлении проекта')
    } finally {
      setPortfolioLoading(false)
    }
  }

  const openDelete = (id) => {
    setSelectedId(id)
    setModalOpen(true)
  }

  const handleDelete = async () => {
    try {
      await portfoliosApi.remove(selectedId)

      setAllPortfolios((prev) =>
        prev.filter((item) => String(item.id) !== String(selectedId))
      )
    } catch (error) {
      alert(error.message || 'Ошибка при удалении проекта')
    }
  }

  const handleLogout = () => {
    clearAuthData()
    navigate('/login')
  }

  if (loading) return null
  if (!user) return null

  return (
    <section className={styles.profileSection}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.sidebar}>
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

              <h2>{user.name || 'Student Name'}</h2>
              <p className={styles.userTitle}>
                {user.title || 'Student'}
              </p>
              <p className={styles.userUniversity}>
                {user.university || 'University'}
              </p>

              <div className={styles.ratingBox}>
                <span>⭐</span>
                <strong>{averageRating}</strong>
                <p>Рейтинг профиля</p>
              </div>

              <button
                className={styles.logoutBtn}
                onClick={handleLogout}
              >
                Выйти
              </button>
            </div>

            <div className={styles.contactCard}>
              <h3>Контакты</h3>

              <div className={styles.contactItem}>
                <span>Telegram</span>
                <p>{user.telegram || 'Не указан'}</p>
              </div>

              <div className={styles.contactItem}>
                <span>WhatsApp</span>
                <p>{user.whatsapp || 'Не указан'}</p>
              </div>
            </div>
          </div>

          <div className={styles.content}>
            <div className={styles.topCard}>
              <h1>Личный кабинет</h1>
              <p>
                Заполни профиль, чтобы другие студенты могли найти
                тебя и связаться для обмена навыками.
              </p>
            </div>

            <div className={styles.formCard}>
              <div className={styles.blockHead}>
                <h3>Основная информация</h3>
              </div>

              <form onSubmit={handleSave} className={styles.form}>
                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label>Имя</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Введите имя"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Университет</label>
                    <input
                      type="text"
                      name="university"
                      value={formData.university}
                      onChange={handleChange}
                      placeholder="Введите университет"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Роль / специализация</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Например: UI/UX Designer"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Фото (URL)</label>
                    <input
                      type="text"
                      name="image"
                      value={formData.image}
                      onChange={handleChange}
                      placeholder="Вставьте ссылку на фото"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>О себе</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Расскажите кратко о себе и своих навыках"
                  />
                </div>

                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label>Telegram</label>
                    <input
                      type="text"
                      name="telegram"
                      value={formData.telegram}
                      onChange={handleChange}
                      placeholder="@username или ссылка"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>WhatsApp</label>
                    <input
                      type="text"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+996..."
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Навыки</label>
                  <input
                    type="text"
                    name="tags"
                    value={formData.tags}
                    onChange={handleChange}
                    placeholder="Например: Python, Figma, English"
                  />
                  <span className={styles.hint}>
                    Укажи навыки через запятую
                  </span>
                </div>

                <button type="submit" className={styles.saveBtn}>
                  Сохранить изменения
                </button>
              </form>
            </div>

            <div className={styles.infoGrid}>
              <div className={styles.skillsCard}>
                <div className={styles.blockHead}>
                  <h3>Мои навыки</h3>
                </div>

                <div className={styles.tags}>
                  {user.tags?.length ? (
                    user.tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))
                  ) : (
                    <p className={styles.emptyText}>
                      Пока навыки не добавлены
                    </p>
                  )}
                </div>
              </div>

              <div className={styles.reviewsCard}>
                <div className={styles.blockHead}>
                  <h3>Отзывы</h3>
                </div>

                {reviews.length ? (
                  <div className={styles.reviewList}>
                    {reviews.map((review, index) => (
                      <div
                        key={review.id || index}
                        className={styles.reviewItem}
                      >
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
            </div>

            <div className={styles.portfolioCard}>
              <div className={styles.blockHead}>
                <h3>Добавить проект в портфолио</h3>
              </div>

              <form onSubmit={handleAddPortfolio} className={styles.form}>
                <div className={styles.grid}>
                  <div className={styles.field}>
                    <label>Название проекта</label>
                    <input
                      type="text"
                      name="title"
                      value={portfolioForm.title}
                      onChange={handlePortfolioChange}
                      placeholder="Например: Weather App"
                    />
                  </div>

                  <div className={styles.field}>
                    <label>Ссылка на изображение</label>
                    <input
                      type="text"
                      name="image"
                      value={portfolioForm.image}
                      onChange={handlePortfolioChange}
                      placeholder="Вставьте ссылку на картинку"
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Ссылка на проект</label>
                  <input
                    type="text"
                    name="projectUrl"
                    value={portfolioForm.projectUrl}
                    onChange={handlePortfolioChange}
                    placeholder="https://github.com/... или ссылка на сайт"
                  />
                </div>

                <div className={styles.field}>
                  <label>Описание проекта</label>
                  <textarea
                    name="description"
                    value={portfolioForm.description}
                    onChange={handlePortfolioChange}
                    placeholder="Кратко опишите проект"
                  />
                </div>

                <button type="submit" className={styles.saveBtn}>
                  {portfolioLoading ? 'Добавление...' : 'Добавить проект'}
                </button>
              </form>
            </div>

            <div className={styles.portfolioCard}>
              <div className={styles.blockHead}>
                <h3>Портфолио</h3>
              </div>

              {portfolio.length ? (
                <div className={styles.portfolioGrid}>
                  {portfolio.map((item, index) => (
                    <div
                      key={item.id || index}
                      className={styles.portfolioItem}
                    >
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

                        <button
                          type="button"
                          className={styles.deletePortfolioBtn}
                          onClick={() => openDelete(item.id)}
                        >
                          Удалить проект
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className={styles.emptyText}>
                  Пока портфолио пустое
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <DeleteModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onDelete={handleDelete}
      />
    </section>
  )
}

export default ProfilePage
