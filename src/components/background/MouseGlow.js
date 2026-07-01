import { useEffect, useState } from "react";
import styles from "./MouseGlow.module.css";

export default function MouseGlow() {

    const [position, setPosition] = useState({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    });

    useEffect(() => {

        const move = (e) => {

            setPosition({
                x: e.clientX,
                y: e.clientY
            });

        };

        window.addEventListener("mousemove", move);

        return () => window.removeEventListener("mousemove", move);

    }, []);

   return (

    <div
        className={styles.glow}
            style={{
                "--x":`${position.x}px`,
                "--y":`${position.y}px`
            }}
    ></div>

)

}