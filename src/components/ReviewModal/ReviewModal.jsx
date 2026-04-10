import { useEffect, useState } from 'react'
import styles from './reviewModal.module.css'
import { useDispatch, useSelector } from 'react-redux'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import SuccessMessage from '../SuccessMessage/SuccessMessage'
import SpinnerModal from '../SpinnerModal/SpinnerModal'
import { createReview, getReviews } from '../../redux/slices/reviewsSlice'

function ReviewModal({ setModal }) {
    const [result, setResult] = useState(false)
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [comment, setComment] = useState('')
    const [isValid, setIsValid] = useState(false)

    const dispatch = useDispatch()
    const { error, loading, success } = useSelector(state => state.reviewsReducer)

    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => (document.body.style.overflow = '')
    }, [])

    const closeModal = (e) => {
        // закрываем только по клику на оверлей, и только если не показываем результат
        if (e.target === e.currentTarget && !result) {
            document.body.style.overflow = ''
            setModal(false)
        }
    }

    const handlePhoneNumberChange = (event) => {
        let input = event.target.value
        input = input.replace(/\D/g, '')

        if (!/^(2\d{2}|5\d{2}|7\d{2}|9\d{2})\d{6}$/.test(input)) {
            setIsValid(false)
            setPhone(input)
            return
        }

        input = input.replace(/^(\d{3})(\d{3})(\d{3})$/, '($1)-$2-$3')
        setIsValid(/^\(\d{3}\)-\d{3}-\d{3}$/.test(input))
        setPhone(input)
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setResult(true)

        dispatch(createReview({
            name,
            phone,
            comment
        }))
    }

    const handleClose = () => {
        document.body.style.overflow = ''
        setModal(false)
    }

    const handleResultClose = () => {
        dispatch(getReviews())
        document.body.style.overflow = ''
        setModal(false)
        setResult(false)
    }

    return (
        <div onClick={closeModal} className={styles.window}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <div>
                        <h2 className={styles.title}>Оставить отзыв</h2>
                        <p className={styles.subTitle}>Нам важно ваше мнение — оно помогает становиться лучше.</p>
                    </div>

                    <button type="button" className={styles.closeX} onClick={handleClose} aria-label="close">
                        ✕
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    {result ? (
                        loading ? (
                            <div className={styles.loading}>
                                <SpinnerModal />
                                <p>Отзыв отправляется...</p>
                            </div>
                        ) : (
                            <div className={styles.result}>

                                <div className={styles.msg}>
                                    {error ? <ErrorMessage message={error} /> : <SuccessMessage message={success} />}
                                </div>
                                <button type="button" className={styles.closeBtn} onClick={handleResultClose}>
                                    Закрыть
                                </button>
                            </div>
                        )
                    ) : (
                        <>
                            <div className={styles.grid}>
                                <div className={styles.field}>
                                    <label>Имя</label>
                                    <input
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        required
                                        type="text"
                                        placeholder="Ваше имя"
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="phone">Телефон</label>
                                    <input
                                        type="tel"
                                        placeholder="777222333"
                                        id="phone"
                                        value={phone}
                                        onChange={handlePhoneNumberChange}
                                        required
                                    />
                                    {!isValid && phone.length > 0 && (
                                        <div className={styles.helperError}>Номер телефона введён неправильно</div>
                                    )}
                                </div>

                                <div className={`${styles.field} ${styles.full}`}>
                                    <label>Отзыв</label>
                                    <textarea
                                        maxLength={320}
                                        value={comment}
                                        onChange={e => setComment(e.target.value)}
                                        required
                                        rows={4}
                                        placeholder="Напишите пару слов…"
                                    />
                                    <div className={styles.counter}>{comment.length}/320</div>
                                </div>
                            </div>

                            <button disabled={!isValid} className={styles.submit} type="submit">
                                Отправить
                            </button>
                        </>
                    )}
                </form>
            </div>
        </div>
    )
}

export default ReviewModal