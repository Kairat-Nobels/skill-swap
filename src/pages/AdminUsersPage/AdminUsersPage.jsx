import { useEffect, useState } from 'react'
import styles from './adminUsersPage.module.css'
import { clearAuthData, getCurrentUser, usersApi } from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [selectedUserId, setSelectedUserId] =
    useState(null)

  const currentUser = getCurrentUser()

  useEffect(() => {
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

  const handleDeleteUser = async () => {
    try {
      await usersApi.remove(selectedUserId)

      setUsers((prev) =>
        prev.filter(
          (user) =>
            user.id !== selectedUserId
        )
      )

      if (
        currentUser &&
        String(currentUser.id) ===
        String(selectedUserId)
      ) {
        clearAuthData()
      }
    } catch (error) {
      console.error(
        'Ошибка удаления пользователя:',
        error
      )

      alert(
        error.message ||
        'Не удалось удалить пользователя'
      )
    }
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyBox}>
          <h3>Загрузка...</h3>
          <p>Подгружаем пользователей платформы.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h2>Пользователи</h2>
          <p>Управление зарегистрированными пользователями платформы</p>
        </div>

        <div className={styles.countBox}>
          Всего: <span>{users.length}</span>
        </div>
      </div>

      {users.length ? (
        <div className={styles.grid}>
          {users.map((user) => {
            const isCurrentUser =
              String(currentUser?.id) === String(user.id)

            return (
              <div key={user.id} className={styles.card}>
                <div className={styles.top}>
                  <img
                    src={
                      user.image ||
                      'https://randomuser.me/api/portraits/lego/1.jpg'
                    }
                    alt={user.name}
                  />

                  <div className={styles.info}>
                    <h3>{user.name || 'Без имени'}</h3>
                    <p>{user.title || 'Student'}</p>
                    <span>{user.university || 'University'}</span>
                  </div>
                </div>

                <div className={styles.body}>
                  <div className={styles.row}>
                    <strong>Email:</strong>
                    <span>{user.email || '—'}</span>
                  </div>

                  <div className={styles.row}>
                    <strong>Роль:</strong>
                    <span>{user.role || 'user'}</span>
                  </div>

                  <div className={styles.row}>
                    <strong>Рейтинг:</strong>
                    <span>{Number(user.rating || 0).toFixed(1)}</span>
                  </div>

                  <div className={styles.row}>
                    <strong>Telegram:</strong>
                    <span>{user.telegram || '—'}</span>
                  </div>

                  <div className={styles.tags}>
                    {user.tags?.length ? (
                      user.tags.map((tag, index) => (
                        <span key={index}>{tag}</span>
                      ))
                    ) : (
                      <span className={styles.emptyTag}>Без навыков</span>
                    )}
                  </div>
                </div>

                <div className={styles.actions}>
                  {!isCurrentUser && (
                    <button
                      className={styles.deleteBtn}
                      onClick={() => {
                        setSelectedUserId(user.id)
                        setDeleteOpen(true)
                      }}
                    >
                      Удалить
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className={styles.emptyBox}>
          <h3>Пользователей пока нет</h3>
          <p>
            Когда кто-то зарегистрируется на платформе, он появится здесь.
          </p>
        </div>
      )}
      <DeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDeleteUser}
      />
    </div>
  )
}

export default AdminUsersPage
