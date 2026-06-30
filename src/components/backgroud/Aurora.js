import styles from "./Aurora.module.css";

export default function Aurora() {
    return (
        <div className={styles.container}>
            <div className={`${styles.blob} ${styles.blue}`}></div>

            <div className={`${styles.blob} ${styles.purple}`}></div>
        </div>
    );
}