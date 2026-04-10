import { useEffect, useMemo, useState } from 'react'
import styles from './servicePage.module.css'
import { useSelector } from 'react-redux'
import Spinner from '../../components/Spinner/Spinner'

function ServicePage() {
    const { services: schedules, loading, error } = useSelector(state => state.servicesReducer)

    const classList = useMemo(
        () => Array.from(new Set((schedules || []).map(s => s.class))).filter(Boolean),
        [schedules]
    )

    const teacherList = useMemo(() => {
        const all = (schedules || []).flatMap(s =>
            (s.schedule || []).flatMap(day => (day.lessons || []).map(lesson => lesson.teacher))
        )
        return Array.from(new Set(all)).filter(Boolean)
    }, [schedules])

    const [selectedClass, setSelectedClass] = useState('')
    const [selectedTeacher, setSelectedTeacher] = useState('')

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    // если данные загрузились впервые — ставим "Все классы"
    useEffect(() => {
        if (classList.length && selectedClass === '') {
            setSelectedClass('') // все классы
        }
    }, [classList])

    const filtered = useMemo(() => {
        const byClass = (schedules || []).filter(sch => (selectedClass ? sch.class === selectedClass : true))

        return byClass
            .map(sch => ({
                ...sch,
                schedule: (sch.schedule || [])
                    .map(day => ({
                        ...day,
                        lessons: (day.lessons || []).filter(lesson =>
                            selectedTeacher ? lesson.teacher === selectedTeacher : true
                        )
                    }))
                    .filter(day => day.lessons.length > 0)
            }))
            .filter(sch => sch.schedule.length > 0)
    }, [schedules, selectedClass, selectedTeacher])

    return (
        <div className={styles.page}>
            <div className={styles.head}>
                <h2 className={styles.title}>Расписание</h2>
                <p className={styles.subTitle}>Выберите класс и/или преподавателя.</p>
            </div>

            <div className={styles.filters}>
                <div className={styles.selectWrap}>
                    <label className={styles.label}>Класс</label>
                    <select
                        value={selectedClass}
                        onChange={e => setSelectedClass(e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Все классы</option>
                        {classList.map(cls => (
                            <option key={cls} value={cls}>{cls}</option>
                        ))}
                    </select>
                </div>

                <div className={styles.selectWrap}>
                    <label className={styles.label}>Преподаватель</label>
                    <select
                        value={selectedTeacher}
                        onChange={e => setSelectedTeacher(e.target.value)}
                        className={styles.select}
                    >
                        <option value="">Все преподаватели</option>
                        {teacherList.map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className={styles.scheduleWrap}>
                {loading ? (
                    <div className={styles.center}>
                        <Spinner />
                    </div>
                ) : error ? (
                    <div className="fetchError">
                        <p>😕 Error: {error}</p>
                        <p>Проверьте Интернет и обновите страницу</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className={styles.noData}>Нет расписания по выбранным параметрам</div>
                ) : (
                    filtered.map(sch => (
                        <div key={sch.id} className={styles.classBlock}>
                            <div className={styles.classHeader}>
                                <h3 className={styles.classTitle}>Класс {sch.class}</h3>
                                <div className={styles.classPill}>Неделя</div>
                            </div>

                            <div className={styles.daysGrid}>
                                {sch.schedule.map(day => (
                                    <div className={styles.dayCard} key={day.day}>
                                        <div className={styles.dayTop}>
                                            <div className={styles.dayName}>{day.day}</div>
                                            <div className={styles.dayCount}>{day.lessons.length} урок(ов)</div>
                                        </div>

                                        <div className={styles.lessonsList}>
                                            {day.lessons.map(lesson => (
                                                <div className={styles.lessonRow} key={lesson.number}>
                                                    <div className={styles.time}>
                                                        <span>{lesson.timeStart}</span>
                                                        <span className={styles.timeDash}>–</span>
                                                        <span>{lesson.timeEnd}</span>
                                                    </div>

                                                    <div className={styles.lessonInfo}>
                                                        <p className={styles.subject}>{lesson.subject}</p>
                                                        <p className={styles.teacher}>{lesson.teacher}</p>
                                                        <p className={styles.room}>{lesson.room}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default ServicePage