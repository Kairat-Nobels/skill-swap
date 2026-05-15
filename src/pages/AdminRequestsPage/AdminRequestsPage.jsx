import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import styles from './adminRequestsPage.module.css'

import {
  requestsApi,
} from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function AdminRequestsPage() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [selectedRequestId, setSelectedRequestId] =
    useState(null)

  useEffect(() => {
    const loadRequests = async () => {
      try {
        const data = await requestsApi.getAll()

        setRequests(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error(error)
        setRequests([])
      } finally {
        setLoading(false)
      }
    }

    loadRequests()
  }, [])

  const handleDeleteRequest = async () => {
    try {
      await requestsApi.remove(selectedRequestId)

      setRequests((prev) =>
        prev.filter(
          (item) =>
            item.id !== selectedRequestId
        )
      )
    } catch (error) {
      console.error(error)

      alert(
        error.message ||
        'Ошибка удаления запроса'
      )
    }
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyBox}>
          <h3>Загрузка...</h3>

          <p>
            Подгружаем запросы
            пользователей.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h2>Запросы обмена</h2>

          <p>
            Управление запросами
            пользователей платформы
          </p>
        </div>

        <div className={styles.countBox}>
          Всего:
          <span>{requests.length}</span>
        </div>
      </div>

      {requests.length ? (
        <div className={styles.grid}>
          {requests.map((request) => (
            <div
              key={request.id}
              className={styles.card}
            >
              <div className={styles.top}>
                <div
                  className={styles.user}
                >
                  <img
                    src={
                      request.authorImage ||
                      'https://randomuser.me/api/portraits/lego/1.jpg'
                    }
                    alt={
                      request.authorName
                    }
                  />

                  <div>
                    <h3>
                      {
                        request.authorName
                      }
                    </h3>

                    <span>
                      {request.createdAt ||
                        'Недавно'}
                    </span>
                  </div>
                </div>

                <div
                  className={
                    styles.status
                  }
                >
                  {request.status ||
                    'active'}
                </div>
              </div>

              <div
                className={
                  styles.skills
                }
              >
                <div
                  className={
                    styles.skillBox
                  }
                >
                  <p>Ищу</p>

                  <strong>
                    {request.wantedSkill ||
                      'Не указано'}
                  </strong>
                </div>

                <div
                  className={
                    styles.skillBox
                  }
                >
                  <p>Предлагаю</p>

                  <strong>
                    {request.offeredSkill ||
                      'Не указано'}
                  </strong>
                </div>
              </div>

              <div
                className={
                  styles.description
                }
              >
                {request.description ||
                  'Описание отсутствует'}
              </div>

              <div
                className={
                  styles.actions
                }
              >
                <Link
                  to={`/users/${request.authorId}`}
                  className={
                    styles.profileBtn
                  }
                >
                  Профиль
                </Link>

                <Link
                  to={`/requests/edit/${request.id}`}
                  className={
                    styles.editBtn
                  }
                >
                  Редактировать
                </Link>

                <button
                  className={styles.deleteBtn}
                  onClick={() => {
                    setSelectedRequestId(request.id)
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
          <h3>
            Запросов пока нет
          </h3>

          <p>
            Когда пользователи
            создадут запросы,
            они появятся здесь.
          </p>
        </div>
      )}
      <DeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDeleteRequest}
      />
    </div>
  )
}

export default AdminRequestsPage
