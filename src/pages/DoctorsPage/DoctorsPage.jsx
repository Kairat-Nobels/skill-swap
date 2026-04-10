import { useSelector } from 'react-redux'
import styles from './doctorsPage.module.css'
import DoctorCard from '../../components/DoctorCard/DoctorCard'
import { useEffect } from 'react'
import Footer from '../../components/Footer/Footer'
import Spinner from '../../components/Spinner/Spinner'

function DoctorsPage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const { doctors, loading, error } = useSelector(state => state.doctorsReducer)

  return (
    <>
      <div className={styles.page}>
        <div className={styles.head}>
          <h2 className={styles.title}>Наши учителя</h2>
          <p className={styles.subTitle}>Профессиональная команда, которая помогает детям расти и развиваться.</p>
        </div>

        {loading ? (
          <div className={styles.center}>
            <Spinner />
          </div>
        ) : error ? (
          <div className={styles.center}>
            <div className="fetchError">
              <p>😕 Error: {error}</p>
              <p>Проверьте Интернет и обновите страницу</p>
            </div>
          </div>
        ) : (
          <div className={styles.grid}>
            {doctors?.map(t => <DoctorCard key={t.id} data={t} />)}
          </div>
        )}
      </div>

      <Footer />
    </>
  )
}

export default DoctorsPage