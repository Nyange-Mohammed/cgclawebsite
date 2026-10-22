import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../shared/language";

const WHATSAPP_NUMBER = "255242238123";
const currentYear = new Date().getFullYear();

export const Footer = () => {
    const { t } = useLanguage();
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);

    const handleSubscribe = (event) => {
        event.preventDefault();
        if (!email.trim()) {
            return;
        }
        setSubscribed(true);
        setEmail("");
    };

    return (
        <>
            <footer className="site-footer" id="contact">
                <div className="site-footer-inner">
                    <div className="site-footer-brand">
                        <div className="site-footer-logo-wrap">
                            <img
                                src="/assets/images/logo/logo2.jpeg"
                                alt={t("Chief Government Chemist Laboratory Agency")}
                            />
                        </div>
                        <h2 className="site-footer-title">{t("Chief Government Chemist Laboratory Agency")}</h2>
                        <p className="site-footer-tagline">
                            {t("A hub of laboratory excellence, public safety and chemical quality assurance")}
                        </p>
                        <div className="site-footer-social">
                            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                                <span className="fa fa-facebook" />
                            </a>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                                <span className="fa fa-instagram" />
                            </a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                                <span className="fa fa-youtube-play" />
                            </a>
                        </div>
                    </div>

                    <div className="site-footer-col">
                        <h3>{t("Explore")}</h3>
                        <ul>
                            <li><Link to="/about/background">{t("About the Agency")}</Link></li>
                            <li><Link to="/about/mission-vision">{t("Mission and Vision")}</Link></li>
                            <li><Link to="/department/forensic-science">{t("Forensic Science")}</Link></li>
                            <li><Link to="/publication/research">{t("Research")}</Link></li>
                            <li><Link to="/media-center/picture">{t("Media Center")}</Link></li>
                            <li><Link to="/faqs">{t("FAQs")}</Link></li>
                            <li><Link to="/#contact">{t("Contact Us")}</Link></li>
                        </ul>
                    </div>

                    <div className="site-footer-col">
                        <h3>{t("Quick Links")}</h3>
                        <ul>
                            <li><a href="https://www.zanzibar.go.tz" target="_blank" rel="noreferrer">Ikulu Zanzibar</a></li>
                            <li><a href="https://www.tanzania.go.tz" target="_blank" rel="noreferrer">Ikulu Tanzania</a></li>
                            <li><a href="https://www.zanzibarassembly.go.tz" target="_blank" rel="noreferrer">Baraza la Wawakilishi</a></li>
                            <li><a href="https://www.mohz.go.tz" target="_blank" rel="noreferrer">MOHZ</a></li>
                            <li><a href="https://www.gcla.go.tz" target="_blank" rel="noreferrer">GCLA</a></li>
                            <li><a href="https://www.who.int" target="_blank" rel="noreferrer">World Health Organization</a></li>
                            <li><Link to="/guidelines">{t("Guidelines and Regulations")}</Link></li>
                            <li><Link to="/publication/document-information">{t("Document and Information")}</Link></li>
                        </ul>
                    </div>

                    <div className="site-footer-col site-footer-contact">
                        <h3>{t("Contact")}</h3>
                        <ul>
                            <li>
                                <span className="fa fa-map-marker" aria-hidden="true" />
                                <span>
                                    CGCLA
                                    <br />
                                    {t("146 Bububu Road, P.O. Box 759")}
                                    <br />
                                    {t("Maruhubi, Zanzibar")}
                                </span>
                            </li>
                            <li>
                                <span className="fa fa-envelope" aria-hidden="true" />
                                <a href="mailto:info@cgcla.go.tz">info@cgcla.go.tz</a>
                            </li>
                            <li>
                                <span className="fa fa-phone" aria-hidden="true" />
                                <a href="tel:+255242238123">+255 24 223 8123</a>
                            </li>
                            <li>
                                <span className="fa fa-clock-o" aria-hidden="true" />
                                <span>{t("Mon – Fri, 07:30 – 15:30")}</span>
                            </li>
                        </ul>
                    </div>

                    <div className="site-footer-col site-footer-newsletter">
                        <h3>{t("Newsletter")}</h3>
                        <p>{t("Get occasional updates. No spam.")}</p>
                        {subscribed ? (
                            <p className="site-footer-subscribed">{t("Thank you for subscribing.")}</p>
                        ) : (
                            <form className="site-footer-subscribe" onSubmit={handleSubscribe}>
                                <label className="sr-only" htmlFor="footer-newsletter">
                                    {t("Your Email")}
                                </label>
                                <input
                                    id="footer-newsletter"
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="you@example.com"
                                    required
                                />
                                <button type="submit">{t("Subscribe")}</button>
                            </form>
                        )}
                    </div>
                </div>

                <div className="site-footer-bottom">
                    <a
                        className="site-footer-whatsapp"
                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <span className="fa fa-whatsapp" aria-hidden="true" />
                        {t("Chat with us")}
                    </a>
                    <p className="site-footer-copy">
                        © {currentYear} {t("Chief Government Chemist Laboratory Agency")}. {t("All rights reserved.")}
                    </p>
                    <button
                        type="button"
                        className="site-footer-rafiki"
                        onClick={() => setChatOpen((open) => !open)}
                        aria-expanded={chatOpen}
                    >
                        <img src="/assets/images/logo/logo2.jpeg" alt="" />
                        <span>
                            <strong>CGCLA</strong>
                            {t("Ask me")}
                        </span>
                    </button>
                </div>
            </footer>

            {chatOpen && (
                <div className="site-footer-chat" role="dialog" aria-label={t("Ask me")}>
                    <div className="site-footer-chat-head">
                        <strong>CGCLA</strong>
                        <button type="button" onClick={() => setChatOpen(false)} aria-label={t("Close")}>
                            ×
                        </button>
                    </div>
                    <p>{t("Hello. How can we help you today? Use WhatsApp or email info@cgcla.go.tz for laboratory services.")}</p>
                </div>
            )}

            <div id="ftco-loader" className="show fullscreen">
                <svg className="circular" width="48px" height="48px">
                    <circle
                        className="path-bg"
                        cx="24"
                        cy="24"
                        r="22"
                        fill="none"
                        strokeWidth="4"
                        stroke="#eeeeee"
                    />
                    <circle
                        className="path"
                        cx="24"
                        cy="24"
                        r="22"
                        fill="none"
                        strokeWidth="4"
                        strokeMiterlimit="10"
                        stroke="#F96D00"
                    />
                </svg>
            </div>
        </>
    );
};
