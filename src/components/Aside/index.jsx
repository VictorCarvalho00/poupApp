import logo from '../../assets/logo.svg'
import styles from './aside.module.css'

export const Aside = () => {
    return (
        <aside className={styles.aside} >
            <img src={logo} alt='Logo' />
            <footer className={styles.footer}>
                Desenvolvido por Victor. Projeto fictício sem fins comerciais.
            </footer>
        </aside>
    )
}