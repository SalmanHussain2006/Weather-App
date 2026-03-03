import styles from "./styles.module.css";
import snow from "../../assets/icons/snow.svg"
import eye from "../../assets/icons/eye-open.svg"
import raindrop from "../../assets/icons/icon.svg"
import indicator from "../../assets/icons/indicator.svg"

export default function FullForecastTop() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.map}></div>  
            <div className={styles.frame4}>
                <div className={styles.frame693}>
                    <div className={styles.visibility}>
                        <div className={styles.component5}>
                            <img src={eye} alt="eye icon" />
                            <p className={styles.visibility}>Visibility</p>
                        </div>
                        <p className={styles.km}>22km</p>
                        <p className={styles.perfect}>Perfectly clear view</p>
                        <div className={styles.eyeopen}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <g clip-path="url(#clip0_241_513)">
                                    <path d="M22.0025 12C20.3555 8.56003 15.9716 4.99997 11.9999 5C8.02826 4.99997 3.64435 8.56003 1.99731 12C3.64435 15.44 8.02826 19 11.9999 19C15.9716 19 20.3555 15.44 22.0025 12Z" stroke="#ACACAC" stroke-width="2"/>
                                    <path d="M14.9999 12C14.9999 13.6569 13.6568 15 11.9999 15C10.3431 15 8.99991 13.6569 8.99991 12C8.99991 10.3431 10.3431 9 11.9999 9C13.6568 9 14.9999 10.3431 14.9999 12Z" stroke="#ACACAC" stroke-width="2"/>
                                </g>
                                <defs>
                                    <clipPath id="clip0_241_513">
                                    <rect width="24" height="24" fill="white"/>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </div>
                    <div className={styles.iceAndDriving}>
                        <div className={styles.drivingrisk}>
                            <p className={styles.low}>Low</p>
                            <p className={styles.statement}>Low likelihood of sudden hazards</p>
                            <p className={styles.statement2}>Surface conditions mostly dry or lightly damp</p>
                            <div className={styles.component6}>
                                <p className={styles.drivingTitle}>Driving Risk</p>
                                <div className={styles.car}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M20 18V12.3246C20 12.1096 19.9653 11.896 19.8974 11.6921L18.4558 7.36754C18.1836 6.55086 17.4193 6 16.5585 6H7.44152C6.58066 6 5.81638 6.55086 5.54415 7.36754L4.10263 11.6921C4.03466 11.896 4 12.1096 4 12.3246V18M20 18H4M20 18V19.5C20 19.7761 19.7761 20 19.5 20C19.2239 20 19 19.7761 19 19.5V18M4 18V19.5C4 19.7761 4.22386 20 4.5 20C4.77614 20 5 19.7761 5 19.5V18M4.33333 11H19.6667M8 14V15M16 14V15" stroke="#ACACAC" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                            <div className={styles.group}>
                                <div className={styles.subtract}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="413" height="4" viewBox="0 0 413 4" fill="none">
                                    <path d="M39.9951 0C39.5339 0.588528 39.2686 1.2711 39.2686 2C39.2686 2.7289 39.5339 3.41147 39.9951 4H2C0.895435 3.99999 0 3.10457 0 2C0 0.895431 0.895431 4.65575e-08 2 0H39.9951ZM411 0C412.105 5.3473e-06 413 0.895434 413 2C413 3.10457 412.105 4 411 4H49.375C49.8363 3.41143 50.1016 2.72898 50.1016 2C50.1016 1.27102 49.8363 0.588569 49.375 0H411Z" fill="url(#paint0_linear_2053_551)"/>
                                        <defs>
                                            <linearGradient id="paint0_linear_2053_551" x1="0" y1="0" x2="371.7" y2="0" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#4792F2"/>
                                            <stop offset="0.151298" stop-color="#65DB7C"/>
                                            <stop offset="0.347984" stop-color="#F5E753"/>
                                            <stop offset="0.589142" stop-color="#E63A52"/>
                                            <stop offset="1" stop-color="#75212D"/>
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>
                                <div className={styles.ellipse}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="6" height="4" viewBox="0 0 6 4" fill="none">
                                        <ellipse cx="2.7082" cy="2" rx="2.7082" ry="2" fill="white"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <div className={styles.icerisk}>
                            <div className={styles.component5A}>
                                <img src={snow} alt="snow icon" />
                                <p className={styles.iceRisk}>ICE RISK</p>
                            </div>
                            <p className={styles.veryLow}>Very Low</p>
                            <p className={styles.moderateTemp}>Moderate temp. in last 24h</p>
                            <p className={styles.noIcyPatches}>No icy patches on roads.</p>
                        </div>
                    </div>
                    <div className={styles.rainful}>
                        <p className={styles.rainfulText1}>0 mm</p>
                        <p className={styles.rainfulText2}>in last 24h</p>
                        <div className={styles.component6A}>
                            <p className={styles.rainfulText4}>Rainfall</p>
                            <div className={styles.rainfulIcon}>
                                <img src={raindrop} alt="raindrop icon" />
                            </div>
                        </div>
                        <p className={styles.rainfulText3}>4 mm expected in next 24h</p>
                    </div>
                    <div className={styles.windspeed}>
                        <div className={styles.component5B}>
                            <div className={styles.windIcon}></div>
                            <p className={styles.windSpeedTitle}>Wind-Speed</p>
                        </div>
                        <p className={styles.windSpeedValue}>22.4 km/h</p>
                        <p className={styles.windSpeedDescription}>Moderate breeze</p>
                        
                    </div>
                </div>
            </div>
            <div className={styles.frame694}>
                <div className={styles.group682}>
                    <div className={styles.rectangle3}></div>
                    <div className={styles.group674}>
                        <p className={styles.today}>Today</p>
                        <p className={styles.date}>Mar, 10</p>
                    </div>
                    <div className={styles.frame7}>
                        <div className={styles.now}>
                            <div className={styles.hrAhead}></div>
                            <p className={styles.nowTemp}>14°</p>
                            <p className={styles.nowLabel}>Now</p>
                            <div className={styles.Icon1}></div>
                        </div>
                        <div className={styles.hr1}>
                            <div className={styles.hrAhead}></div>
                            <p className={styles.nowTemp}>14°</p>
                            <p className={styles.nowLabel}>5PM</p>
                            <div className={styles.Icon2}></div>
                        </div>
                        <div className={styles.hr2}>
                            <div className={styles.hrAhead}></div>
                            <p className={styles.nowTemp}>12°</p>
                            <p className={styles.nowLabel}>6PM</p>
                            <div className={styles.Icon3}></div>
                        </div>
                        <div className={styles.hr3}>
                            <div className={styles.hrAhead}></div>
                            <p className={styles.nowTemp}>12°</p>
                            <p className={styles.nowLabel}>7PM</p>
                            <div className={styles.Icon4}></div>
                        </div>
                        <div className={styles.hr4}>
                            <div className={styles.hrAhead}></div>
                            <p className={styles.nowTemp}>10°</p>
                            <p className={styles.nowLabel}>8PM</p>
                            <div className={styles.Icon5}></div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.frame6}>
                <div className={styles.component1}>
                    <p className={styles.location}>Mile End</p>
                    <p className={styles.temps}>Max: 15°  Min: 10°</p>
                    <p className={styles.temperature}>14°</p>
                </div>
                <div className={styles.weatherIcon}></div>
            </div>
            <div className={styles.frame141}></div>
            <div className={styles.indicator}>
                <img src={indicator} alt="indicator icon" />
            </div>
            
        </div>
    )
}