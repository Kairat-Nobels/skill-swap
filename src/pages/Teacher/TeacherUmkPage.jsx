import { useEffect, useMemo, useState } from "react"
import { Button } from "rsuite"
import { useDispatch, useSelector } from "react-redux"
import { getUmk, deleteUmk } from "../../redux/slices/umkSlice"
import UmkModalForm from "../../components/UmkModelForm/UmkModalForm"
import UmkTable from "../../Tables/UmkTable/UmkTable"
import DeleteModal from "../../components/DeleteModalNew/DeleteModalNew"
import styles from "./teacherLayout.module.css"

export default function TeacherUmkPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector((s) => s.umkReducer)
  const { doctors } = useSelector((s) => s.doctorsReducer)

  const teacherId = Number(localStorage.getItem("teacherId"))
  const teacher = doctors?.find((d) => Number(d.id) === teacherId)

  const [modalOpen, setModalOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  useEffect(() => {
    dispatch(getUmk())
  }, [dispatch])

  const myItems = useMemo(() => {
    return items.filter((x) => Number(x.ownerId) === teacherId)
  }, [items, teacherId])

  const handleAdd = () => {
    setEditItem({ __createForTeacher: true })
    setModalOpen(true)
  }

  const handleEdit = (row) => {
    if (Number(row.ownerId) !== teacherId) return
    setEditItem(row)
    setModalOpen(true)
  }

  return (
    <div>
      <div className={styles.sectionHeader}>
        <h4 className={styles.pageTitle}>Мои материалы УМК</h4>
        <Button color="#3498ff" appearance="ghost" onClick={handleAdd}>
          + Добавить материал
        </Button>
      </div>

      {loading ? (
        <div className={styles.state}>Загрузка...</div>
      ) : error ? (
        <div className={`${styles.state} ${styles.stateError}`}>{String(error)}</div>
      ) : (
        <UmkTable
          data={myItems}
          onEdit={handleEdit}
          onDelete={(row) => {
            if (Number(row.ownerId) !== teacherId) return
            setDeleteTarget(row)
          }}
        />
      )}

      <UmkModalForm
        open={modalOpen}
        onClose={() => {
          setEditItem(null)
          setModalOpen(false)
        }}
        data={editItem}
        teacherContext={{
          teacherId,
          teacherName: teacher?.name || "Учитель",
        }}
      />

      {deleteTarget && (
        <DeleteModal
          open={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          id={deleteTarget.id}
          deleteFunc={deleteUmk}
          refreshFunc={getUmk}
        />
      )}
    </div>
  )
}