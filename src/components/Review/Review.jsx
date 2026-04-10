import styles from './review.module.css'
import image from '../../assets/images/userIcon.png'

function Review({ data }) {
    return (
        <div className={styles.review}>
            <div className={styles.quote}>“</div>

            <div className={styles.comment}>
                <p>{data.comment}</p>
            </div>

            <div className={styles.head}>
                <div className={styles.imageUser}>
                    <img src={image} alt="user" />
                </div>
                <h3>{data.name}</h3>
            </div>
        </div>
    )
}

export default Review