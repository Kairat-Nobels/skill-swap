import { NavLink } from 'react-router-dom'
import styles from './footer.module.css'

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.inner}>
                    <div className={styles.left}>
                        <NavLink className={styles.logo} to="/">
                            <div className={styles.logoMark}>S</div>
                            <div className={styles.logoText}>
                                <div className={styles.logoTitle}>SkillSwap</div>
                                <div className={styles.logoSub}>
                                    Обмен навыками среди студентов
                                </div>
                            </div>
                        </NavLink>

                        <p className={styles.description}>
                            Платформа для поиска студентов, обмена практическими
                            навыками, публикации портфолио и удобной связи через
                            Telegram и WhatsApp.
                        </p>
                    </div>

                    <div className={styles.center}>
                        <h3>Навигация</h3>
                        <ul className={styles.links}>
                            <li>
                                <NavLink to="/">Главная</NavLink>
                            </li>
                            <li>
                                <NavLink to="/skills">Каталог навыков</NavLink>
                            </li>
                            <li>
                                <NavLink to="/login">Вход</NavLink>
                            </li>
                            <li>
                                <NavLink to="/register">Регистрация</NavLink>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.right}>
                        <h3>Контакты</h3>

                        <div className={styles.socials}>
                            <a
                                href="https://t.me/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Telegram
                            </a>
                            <a
                                href="https://wa.me/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                WhatsApp
                            </a>
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Instagram
                            </a>
                        </div>

                        <NavLink to="/register" className={styles.ctaBtn}>
                            Начать сейчас
                        </NavLink>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <span>© {new Date().getFullYear()} SkillSwap</span>
                    <span className={styles.dot}>•</span>
                    <span>Все права защищены</span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
