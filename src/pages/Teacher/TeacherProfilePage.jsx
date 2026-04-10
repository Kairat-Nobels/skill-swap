import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getDoctors } from "../../redux/slices/doctorsSlice"
import DoctorModalForm from "../../components/DoctorModalForm/DoctorModalForm"
import { Button } from "rsuite"
import styles from "./teacherLayout.module.css"

export default function TeacherProfilePage() {
  const dispatch = useDispatch()
  const { doctors, loading } = useSelector((s) => s.doctorsReducer)

  const teacherId = Number(localStorage.getItem("teacherId"))
  const myTeacher = doctors.find((d) => Number(d.id) === teacherId)

  const [open, setOpen] = useState(false)

  useEffect(() => {
    dispatch(getDoctors())
  }, [dispatch])

  if (loading) return <div className={styles.state}>Загрузка...</div>
  if (!myTeacher) return <div className={`${styles.state} ${styles.stateError}`}>Профиль не найден</div>

  return (
    <div>
      <h4 className={styles.pageTitle}>Мой профиль</h4>

      <div className={styles.profileRow}>
        <div className={styles.avatar}>
          <img src={myTeacher.img} alt="teacher" />
        </div>

        <div className={styles.profileInfo}>
          <p className={styles.name}>{myTeacher.name}</p>
          <div className={styles.meta}>{myTeacher.subject}</div>
          {myTeacher.about ? <div className={styles.about}>{myTeacher.about}</div> : null}

          <Button appearance="primary" style={{ marginTop: 12 }} onClick={() => setOpen(true)}>
            Редактировать
          </Button>
        </div>
      </div>

      <DoctorModalForm open={open} onClose={() => setOpen(false)} doctorData={myTeacher} />
    </div>
  )
}