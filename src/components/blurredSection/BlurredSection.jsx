import styles from "./BlurredSection.module.css";

// Contains a vertical gradient background
export default function BlurredSection({ backgroundColour, children }) {
    return (
        <div 
            className={styles.blurredSection} 
            style={{  
                background: `linear-gradient(
                    to bottom,
                    ${backgroundColour[1]} 0%,
                    ${backgroundColour[2]} 35%,
                    ${backgroundColour[2]} 75%,
                    ${backgroundColour[2]} 100%
                )`
            }}
        >
            {children}
        </div>
    );
}