import styles from "./Tint.module.css";

export default function Tint({ backgroundColour, children }) {
    return (
        <div 
            className={styles.Tint} 
            style={{  
                background: `${backgroundColour[0]} `,
                // opacity: 0.8
            }}
        >
            {children}
        </div>
    );
}