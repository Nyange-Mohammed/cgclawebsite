import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../shared/language";

export const Navbar = () => {
    const { language, setLanguage, t } = useLanguage();
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <div className="wrap">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col">
                            <p className="mb-0 phone"> <Link to="#">Email:info@cgcla.go.tz</Link></p>
                        </div>

                        <div className="col d-flex justify-content-end">
                            <div className="top-links">
                                <p className="mb-0 d-flex align-items-center">
                                    <Link to="https://zcmp.cgcla.go.tz/">ZCMP</Link>
                                    <span className="top-link-separator" aria-hidden="true">/</span>
                                    <Link to="https://mail.cgcla.go.tz/">STAFF MAIL</Link>
                                    <span className="top-link-separator" aria-hidden="true">/</span>
                                    <Link to="https://eoffice.goz.go.tz/login">E-OFFICE</Link>
                                    <span className="top-link-separator" aria-hidden="true">/</span>
                                    <Link to="https://zgamis.trosmz.go.tz/login">ZGAMIS</Link>
                                    <span className="top-link-separator" aria-hidden="true">/</span>
                                    <Link to="https://eprocurement.zppda.go.tz/">EPROZ</Link>
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
            <div className="container">
                <div className="row align-items-center bana py-3">
                    <div className="col-2 text-start znz-image">
                        <img src="/assets/images/logo/smz.png" alt="SMZ Logo" className="img-fluid logo-img" width={130} />
                    </div>
                    <div className="col-8 cgcla-name text-center">
                        <h1 className="mb-0">CHIEF GOVERNMENT CHEMIST LABORATORY AGENCY</h1>
                    </div>
                    <div className="col-2 cgcla-image text-end">
                        <img src="/assets/images/logo/logo3.jpeg" alt="CGCLA Logo" className="img-fluid logo-img" width={130} />
                    </div>
                </div>
            </div>

            <nav className="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light" id="ftco-navbar">
                <div className="container-fluid px-md-5">
                    <Link className="navbar-brand" to="/">cgc<span>la</span></Link>
                    <div className="dropdown language-dropdown order-sm-start order-lg-last">
                        <button
                            className="language-dropdown-toggle dropdown-toggle"
                            type="button"
                            id="language-dropdown"
                            data-toggle="dropdown"
                            aria-haspopup="true"
                            aria-expanded="false"
                            aria-label={t("Choose language")}
                        >
                            <span className="fa fa-globe" aria-hidden="true"></span>
                            <span>{language === "sw" ? "Kiswahili" : "English"}</span>
                        </button>
                        <div className="dropdown-menu dropdown-menu-right" aria-labelledby="language-dropdown">
                            <button
                                className={`dropdown-item${language === "en" ? " active" : ""}`}
                                type="button"
                                aria-pressed={language === "en"}
                                onClick={() => setLanguage("en")}
                            >
                                English
                            </button>
                            <button
                                className={`dropdown-item${language === "sw" ? " active" : ""}`}
                                type="button"
                                aria-pressed={language === "sw"}
                                onClick={() => setLanguage("sw")}
                            >
                                Kiswahili
                            </button>
                        </div>
                    </div>
                    <button
                        className="navbar-toggler"
                        type="button"
                        aria-controls="ftco-nav"
                        aria-expanded={menuOpen}
                        aria-label="Toggle navigation"
                        onClick={() => setMenuOpen((isOpen) => !isOpen)}
                    >
                        <span className="fa fa-bars"></span> {t("Menu")}
                    </button>
                    <div className={`navbar-collapse navbar-menu${menuOpen ? " show" : ""}`} id="ftco-nav">
                        <ul className="navbar-nav m-auto">
                            <li className="nav-item active">
                                <Link to="/" className="nav-link" onClick={closeMenu}>{t("Home")}</Link>
                            </li>

                            {/* About Us Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    {t("About Us")}
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/about/background" onClick={closeMenu}>{t("Background and Introduction")}</Link>
                                    <Link className="dropdown-item" to="/about/mission-vision" onClick={closeMenu}>{t("Mission and Vision")}</Link>
                                    <Link className="dropdown-item" to="/about/advisory-body" onClick={closeMenu}>{t("Advisory Body")}</Link>
                                </div>
                            </li>

                            {/* Department Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    {t("Department")}
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/department/administration-hr-planning" onClick={closeMenu}>{t("Department of Administration, HR, and Planning")}</Link>
                                    <Link className="dropdown-item" to="/department/chemical-environment" onClick={closeMenu}>{t("Department of Chemical and Environment")}</Link>
                                    <Link className="dropdown-item" to="/department/food-drugs" onClick={closeMenu}>{t("Department of Food and Drugs")}</Link>
                                    <Link className="dropdown-item" to="/department/forensic-science" onClick={closeMenu}>{t("Department of Forensic Science")}</Link>
                                    <Link className="dropdown-item" to="/department/quality-control" onClick={closeMenu}>{t("Department of Quality Control")}</Link>
                                    <Link className="dropdown-item" to="/department/public-relation" onClick={closeMenu}>{t("Public Relation Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/legal-service" onClick={closeMenu}>{t("Legal Service Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/procurement" onClick={closeMenu}>{t("Procurement Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/accounting" onClick={closeMenu}>{t("Accounting Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/ict" onClick={closeMenu}>{t("ICT Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/internal-audit" onClick={closeMenu}>{t("Internal Audit Unit")}</Link>
                                    <Link className="dropdown-item" to="/department/pemba-branch" onClick={closeMenu}>{t("Pemba Branch Office")}</Link>
                                </div>
                            </li>

                            {/* Publication Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    {t("Publication")}
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/publication/customer-services-charter" onClick={closeMenu}>{t("Customer Services Charter")}</Link>
                                    <Link className="dropdown-item" to="/publication/document-information" onClick={closeMenu}>{t("Document and Information")}</Link>
                                    <Link className="dropdown-item" to="/publication/research" onClick={closeMenu}>{t("Research")}</Link>
                                    <Link className="dropdown-item" to="/guidelines" onClick={closeMenu}>{t("Guidelines and Regulations")}</Link>
                                </div>
                            </li>

                            {/* Media Center Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    {t("Media Center")}
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/media-center/picture" onClick={closeMenu}>{t("Picture")}</Link>
                                    <Link className="dropdown-item" to="/media-center/video" onClick={closeMenu}>{t("Video")}</Link>
                                    <Link className="dropdown-item" to="/media-center/speech" onClick={closeMenu}>{t("Speech")}</Link>
                                </div>
                            </li>

                            <li className="nav-item">
                                <Link to="/contact-us" className="nav-link" onClick={closeMenu}>{t("Contact Us")}</Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/faqs" className="nav-link" onClick={closeMenu}>{t("FAQs")}</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            {/* <!-- END nav --> */}

        </>
    );
}