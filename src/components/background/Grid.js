import styles from "./Grid.module.css";

export default function Grid() {
    return (
        <div className={styles.container}>
            <svg
                className={styles.grid}
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>

                    <pattern
                        id="gridPattern"
                        width="60"
                        height="60"
                        patternUnits="userSpaceOnUse"
                    >

                        <path
                            d="M 60 0 L 0 0 0 60"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                        />

                    </pattern>

                </defs>

                <rect
                    width="100%"
                    height="100%"
                    fill="url(#gridPattern)"
                />

            </svg>
        </div>
    );
}