import { useEffect, useState } from 'react'
import {
  useNavigate,
  useParams,
} from 'react-router-dom'

import styles from './createRequestPage.module.css'

import {
  getCurrentUser,
  requestsApi,
} from '../../api/mokky'

function CreateRequestPage() {
  const navigate = useNavigate()

  const { id } = useParams()

  const isEdit = Boolean(id)

  const currentUser = getCurrentUser()

  const [loading, setLoading] = useState(false)

  const [pageLoading, setPageLoading] =
    useState(isEdit)

  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    wantedSkill: '',
    offeredSkill: '',
    description: '',
    status: 'active',
  })

  useEffect(() => {
    if (!isEdit) return

    const loadRequest = async () => {
      try {
        const data =
          await requestsApi.getById(id)

        if (!data) {
          navigate('/requests')
          return
        }

        if (
          currentUser?.role !== 'admin' &&
          Number(data.authorId) !==
          Number(currentUser?.id)
        ) {
          navigate('/requests')
          return
        }

        setFormData({
          wantedSkill:
            data.wantedSkill || '',
          offeredSkill:
            data.offeredSkill || '',
          description:
            data.description || '',
          status:
            data.status || 'active',
        })
      } catch (error) {
        console.error(error)
        navigate('/requests')
      } finally {
        setPageLoading(false)
      }
    }

    loadRequest()
  }, [
    id,
    isEdit,
    navigate,
    currentUser,
  ])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!currentUser) {
      navigate('/login')
      return
    }

    if (
      !formData.wantedSkill.trim() ||
      !formData.offeredSkill.trim() ||
      !formData.description.trim()
    ) {
      setError(
        'Пожалуйста, заполните все поля'
      )
      return
    }

    try {
      setLoading(true)
      setError('')

      const payload = {
        wantedSkill:
          formData.wantedSkill.trim(),

        offeredSkill:
          formData.offeredSkill.trim(),

        description:
          formData.description.trim(),

        status: formData.status,
      }

      if (isEdit) {
        await requestsApi.update(
          id,
          payload
        )
      } else {
        await requestsApi.create({
          authorId: currentUser.id,

          authorName:
            currentUser.name,

          authorImage:
            currentUser.image || '',

          telegram:
            currentUser.telegram || '',

          whatsapp:
            currentUser.whatsapp || '',

          ...payload,

          createdAt:
            new Date().toLocaleDateString(),
        })
      }

      navigate('/requests')
    } catch (error) {
      console.error(error)

      setError(
        error.message ||
        (isEdit
          ? 'Ошибка обновления запроса'
          : 'Ошибка создания запроса')
      )
    } finally {
      setLoading(false)
    }
  }

  if (pageLoading) {
    return (
      <section className={styles.createSection}>
        <div className="container">
          <div className={styles.formCard}>
            <h2>Загрузка...</h2>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.createSection}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.left}>
            <div className={styles.badge}>
              SkillSwap Exchange
            </div>

            <h1>
              {isEdit
                ? 'Редактирование запроса'
                : 'Создание запроса'}
            </h1>

            <p>
              Опубликуйте запрос на обмен
              навыками. Укажите, какой
              навык вы хотите изучить
              и что готовы предложить
              взамен.
            </p>

            <div className={styles.imageBox}>
              <img
                src="https://img.freepik.com/free-vector/students-learning-language-online_23-2148544177.jpg"
                alt="exchange"
              />
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.formCard}>
              <h2>
                {isEdit
                  ? 'Редактировать запрос'
                  : 'Новый запрос'}
              </h2>

              <p className={styles.subText}>
                Заполните информацию
                о навыках
              </p>

              <form
                onSubmit={handleSubmit}
                className={styles.form}
              >
                <div className={styles.field}>
                  <label>
                    Какой навык хотите
                    изучить?
                  </label>

                  <input
                    type="text"
                    name="wantedSkill"
                    placeholder="Например: English"
                    value={
                      formData.wantedSkill
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label>
                    Что готовы
                    предложить?
                  </label>

                  <input
                    type="text"
                    name="offeredSkill"
                    placeholder="Например: React / Design"
                    value={
                      formData.offeredSkill
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label>
                    Описание
                  </label>

                  <textarea
                    name="description"
                    placeholder="Расскажите подробнее о вашем запросе..."
                    value={
                      formData.description
                    }
                    onChange={
                      handleChange
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label>
                    Статус
                  </label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={
                      handleChange
                    }
                    className={
                      styles.select
                    }
                  >
                    <option value="active">
                      active
                    </option>

                    <option value="in_progress">
                      in_progress
                    </option>

                    <option value="completed">
                      completed
                    </option>

                    <option value="closed">
                      closed
                    </option>
                  </select>
                </div>

                {error && (
                  <div
                    className={
                      styles.error
                    }
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className={
                    styles.submitBtn
                  }
                  disabled={loading}
                >
                  {loading
                    ? isEdit
                      ? 'Сохранение...'
                      : 'Создание...'
                    : isEdit
                      ? 'Сохранить изменения'
                      : 'Опубликовать запрос'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CreateRequestPage
