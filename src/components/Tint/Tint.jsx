import styles from "./Tint.module.css";

// Tint component to add a coloured overlay to the background of a section
export default function Tint({ backgroundColour, children }) {
    return (
        <div 
            className={styles.Tint} 
            style={{  
                background: `${backgroundColour[0]} `,
            }}
        >
            {children}
        </div>
    );
}