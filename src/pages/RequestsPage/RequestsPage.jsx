import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './requestsPage.module.css'

import {
  requestsApi,
  getCurrentUser,
} from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function RequestsPage() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [selectedRequestId, setSelectedRequestId] =
    useState(null)
  const currentUser = getCurrentUser()

  useEffect(() => {
    window.scrollTo(0, 0)

    const loadRequests = async () => {
      try {
        const data = await requestsApi.getAll()

        setRequests(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Ошибка загрузки запросов:', error)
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
          (item) => item.id !== selectedRequestId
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
      <section className={styles.requestsSection}>
        <div className="container">
          <div className={styles.emptyBox}>
            <h2>Загрузка...</h2>

            <p>
              Подгружаем запросы
              пользователей.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={styles.requestsSection}>
      <div className="container">
        <div className={styles.hero}>
          <div>
            <div className={styles.badge}>
              SkillSwap Exchange
            </div>

            <h1>
              Обмен навыками между
              студентами
            </h1>

            <p>
              Пользователи могут
              публиковать запросы,
              искать нужные навыки
              и предлагать свои знания
              взамен.
            </p>
          </div>

          {currentUser ? (
            <Link
              to="/requests/create"
              className={styles.createBtn}
            >
              Создать запрос
            </Link>
          ) : (
            <Link
              to="/login"
              className={styles.createBtn}
            >
              Войти для публикации
            </Link>
          )}
        </div>

        {requests.length ? (
          <div className={styles.grid}>
            {requests.map((request) => {
              const isOwner =
                currentUser &&
                Number(currentUser.id) ===
                Number(request.authorId)

              return (
                <div
                  key={request.id}
                  className={styles.card}
                >
                  <div className={styles.top}>
                    <div className={styles.user}>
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
                    className={styles.skills}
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
                        styles.arrow
                      }
                    >
                      ⇄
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
                    className={styles.actions}
                  >
                    <Link
                      to={`/users/${request.authorId}`}
                      className={
                        styles.profileBtn
                      }
                    >
                      Профиль
                    </Link>

                    {request.telegram ? (
                      <a
                        href={`https://t.me/${request.telegram.replace(
                          '@',
                          ''
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className={
                          styles.contactBtn
                        }
                      >
                        Связаться
                      </a>
                    ) : (
                      <Link
                        to={`/users/${request.authorId}`}
                        className={
                          styles.contactBtn
                        }
                      >
                        Связаться
                      </Link>
                    )}

                    {isOwner && (
                      <>
                        <Link
                          to={`/requests/edit/${request.id}`}
                          className={
                            styles.editBtn
                          }
                        >
                          ✏️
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
                      </>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className={styles.emptyBox}>
            <h2>
              Запросов пока нет
            </h2>

            <p>
              Станьте первым
              пользователем,
              который создаст
              запрос на обмен
              навыками.
            </p>
          </div>
        )}
      </div>
      <DeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDeleteRequest}
      />
    </section>
  )
}

export default RequestsPage
