import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logoArea}>
        <img src="/4808321.png" alt="Logo" className={styles.logo} />
      </div>

      <h1 className={styles.title}>API-MOVIES</h1>
    </nav>
  );
}
