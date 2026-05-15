import { useEffect, useState } from 'react'
import styles from './adminCategoriesPage.module.css'
import { categoriesApi } from '../../api/mokky'
import DeleteModal from '../../components/DeleteModal/DeleteModal'

function AdminCategoriesPage() {
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const [selectedCategoryId, setSelectedCategoryId] =
    useState(null)
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await categoriesApi.getAll()
        setCategories(Array.isArray(data) ? data : [])
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error)
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  const handleAddCategory = async (e) => {
    e.preventDefault()

    const trimmedValue = newCategory.trim()

    if (!trimmedValue) return

    const exists = categories.some(
      (category) => category.name.toLowerCase() === trimmedValue.toLowerCase()
    )

    if (exists) {
      alert('Такая категория уже существует')
      return
    }

    try {
      const createdCategory = await categoriesApi.create({
        name: trimmedValue,
      })

      setCategories((prev) => [...prev, createdCategory])
      setNewCategory('')
    } catch (error) {
      alert(error.message || 'Ошибка при добавлении категории')
    }
  }
  const handleDeleteCategory = async () => {
    try {
      await categoriesApi.remove(
        selectedCategoryId
      )

      setCategories((prev) =>
        prev.filter(
          (category) =>
            category.id !==
            selectedCategoryId
        )
      )
    } catch (error) {
      alert(
        error.message ||
        'Ошибка при удалении категории'
      )
    }
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyBox}>
          <h3>Загрузка...</h3>
          <p>Подгружаем категории платформы.</p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <div>
          <h2>Категории</h2>
          <p>Управление категориями навыков платформы</p>
        </div>

        <div className={styles.countBox}>
          Всего: <span>{categories.length}</span>
        </div>
      </div>

      <div className={styles.formCard}>
        <h3>Добавить новую категорию</h3>

        <form onSubmit={handleAddCategory} className={styles.form}>
          <input
            type="text"
            placeholder="Введите название категории"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />

          <button type="submit">Добавить</button>
        </form>
      </div>

      {categories.length ? (
        <div className={styles.grid}>
          {categories.map((category) => (
            <div key={category.id} className={styles.card}>
              <div className={styles.cardInfo}>
                <h3>{category.name}</h3>
                <p>ID: {category.id}</p>
              </div>

              <button
                className={styles.deleteBtn}
                onClick={() => {
                  setSelectedCategoryId(category.id)
                  setDeleteOpen(true)
                }}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.emptyBox}>
          <h3>Категорий пока нет</h3>
          <p>Добавь первую категорию, чтобы начать наполнять платформу.</p>
        </div>
      )}
      <DeleteModal
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onDelete={handleDeleteCategory}
      />
    </div>
  )
}

export default AdminCategoriesPage
