import styles from "./BlurSection.module.css";

export default function BlurSection({ backgroundColour, children }) {
    return (
        <div 
            className={styles.blurSection} 
            style={{  
                background: `linear-gradient(
                to bottom, 
                transparent 0%, 
                ${backgroundColour[0]} 30%, 
                ${backgroundColour[1]} 60%, 
                ${backgroundColour[2]} 100%)`
            }}
        >
            {children}
        </div>
    );
}
