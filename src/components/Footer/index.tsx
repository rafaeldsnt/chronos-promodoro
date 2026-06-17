import styles from './styles.module.css'



export function Footer(){

    return (
        <footer className={styles.footer}>
            <a href=''>Como funciona o Pomodoro</a>
           
            <a href=''>Chronos Pomodo &copy; {new Date().getFullYear()} - Feito com 💚 </a>
        </footer>
    )
}