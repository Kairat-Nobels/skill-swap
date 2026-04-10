import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getUmk } from "../../redux/slices/umkSlice"
import styles from "./umkPublicPage.module.css"

export default function UmkPublicPage() {
  const dispatch = useDispatch()
  const { items, loading, error } = useSelector(s => s.umkReducer)

  useEffect(() => { dispatch(getUmk()) }, [dispatch])

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.center}>Загрузка...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.page}>
        <div className={styles.centerError}>{error}</div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.head}>
          <h2 className={styles.title}>УМК</h2>
          <p className={styles.subTitle}>
            Учебно-методические материалы по предметам и классам.
          </p>
        </div>

        <div className={styles.grid}>
          {items?.map((x) => (
            <article key={x.id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.cardTitle}>{x.title}</div>

                <div className={styles.meta}>
                  <span className={styles.badge}>{x.subject || "Предмет не указан"}</span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.metaText}>
                    {x.grade ? `${x.grade} класс` : "класс не указан"}
                  </span>
                  <span className={styles.dot}>•</span>
                  <span className={styles.metaText}>{x.ownerName || "—"}</span>
                </div>
              </div>

              {x.description ? (
                <div className={styles.desc}>{x.description}</div>
              ) : (
                <div className={styles.descMuted}>Описание отсутствует</div>
              )}

              {x.url ? (
                <a className={styles.linkBtn} href={x.url} target="_blank" rel="noreferrer">
                  Открыть материал
                </a>
              ) : (
                <button className={styles.linkBtnDisabled} type="button" disabled>
                  Ссылка отсутствует
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}