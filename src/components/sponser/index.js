import { useLanguage } from "../../shared/language";

export const Sponsor = () => {
    const { t } = useLanguage();
    const sponsors = [
        { name: "World Health Organization", icon: "fa-earth-africa" },
        { name: "Swedish Chemical Agency", icon: "fa-flask" },
        { name: "USD AIDS", icon: "fa-ribbon" },
        { name: "SADCAS", icon: "fa-certificate" },
        { name: "COSTECH", icon: "fa-building-columns" },
        { name: "OPCW", icon: "fa-shield-halved" },
    ];

    return (
        <div className="sponsor-section">
            <div className="container">
                <div className="row justify-content-center pb-5 mb-3">
                    <div className="col-md-7 heading-section text-center ftco-animate">
                        <h2>{t("Our Sponsors")}</h2>
                        <span className="subheading">{t("We are grateful for the support of our sponsors")}</span>
                    </div>
                </div>
                <div className="row">
                    {sponsors.map(({ name, icon }) => (
                        <div className="col-md-4 col-sm-6 mb-4" key={name}>
                            <div className="sponsor-card">
                                <span className={`fa-solid ${icon} sponsor-card-icon`} aria-hidden="true"></span>
                                <h3>{name}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};