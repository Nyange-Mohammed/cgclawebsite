import { useEffect, useState } from "react";
import { chiefsCRUD } from "../../actions/chief";
import { useLanguage } from "../../shared/language";

export const Chief = () => {
    const { language, t } = useLanguage();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;
        const timer = setTimeout(() => {
            chiefsCRUD
                .loadChiefs(10, 0, "", "-id")
                .then((response) => {
                    const responseData = response.data;
                    const chiefs = Array.isArray(responseData)
                        ? responseData
                        : Array.isArray(responseData?.results)
                            ? responseData.results
                            : responseData &&
                                typeof responseData === "object" &&
                                ("id" in responseData ||
                                    "chief_img" in responseData ||
                                    "name" in responseData ||
                                    "title" in responseData)
                                ? [responseData]
                                : [];

                    if (isMounted) {
                        setData(chiefs);
                        setError("");
                    }
                })
                .catch((requestError) => {
                    if (isMounted) {
                        setData([]);
                        setError(
                            requestError.response?.data?.detail ||
                            requestError.message ||
                            "Unable to load chief information."
                        );
                    }
                })
                .finally(() => {
                    if (isMounted) {
                        setLoading(false);
                    }
                });
        }, 500);

        return () => {
            isMounted = false;
            clearTimeout(timer);
        };
    }, [t]);

    const resolveImageSrc = (chiefImage) => {
        if (!chiefImage) return null;
        if (chiefImage.startsWith("data:image")) return chiefImage;
        if (chiefImage.startsWith("http://") || chiefImage.startsWith("https://")) {
            return chiefImage;
        }

        const base = process.env.REACT_APP_API_URL || "";
        return `${base}${chiefImage.startsWith("/") ? "" : "/"}${chiefImage}`;
    };

    return (
        <section className="ftco-section chief-section">
            <div className="container">
                <div className="chief-heading">
                    <span className="chief-eyebrow">{t("Our leadership")}</span>
                    <h2>{t("Meet the Chief")}</h2>
                    <p>{t("Leading our commitment to science, safety, and public service.")}</p>
                </div>

                {loading ? (
                    <div className="chief-message">{t("Loading chief information...")}</div>
                ) : error ? (
                    <div className="chief-message" role="alert">
                        {error === "Unable to load chief information."
                            ? t(error)
                            : `${t("Could not load chief information: ")}${error}`}
                    </div>
                ) : data.length > 0 ? (
                    <div className="chief-profiles">
                        {data.map((row, index) => {
                            const imageSrc = resolveImageSrc(row.chief_img);
                            const chiefName = row.name?.trim();
                            const displayName = chiefName
                                ? chiefName
                                    .toLocaleLowerCase()
                                    .replace(/(^|[\s'-])(\p{L})/gu, (_, separator, letter) =>
                                        `${separator}${letter.toLocaleUpperCase()}`
                                    )
                                : t("Chief Government Chemist");
                            const displayTitle = row.title
                                ? row.title
                                    .trim()
                                    .toLocaleLowerCase()
                                    .replace(/(^|[\s'-])(\p{L})/gu, (_, separator, letter) =>
                                        `${separator}${letter.toLocaleUpperCase()}`
                                    )
                                : "";
                            const term = [row.start_date, row.end_date]
                                .filter((date) => date != null)
                                .join(" – ");

                            return (
                                <article className="chief-card" key={row.id || index}>
                                    <div className="chief-photo-wrap">
                                        <img
                                            src={imageSrc || "/assets/images/about.jpg"}
                                            alt={chiefName || row.title || t("Chief Government Chemist")}
                                            className="chief-photo"
                                        />
                                        {row.status != null && (
                                            <span className={`chief-status${row.status ? " is-current" : ""}`}>
                                                <span aria-hidden="true" className="chief-status-dot" />
                                                {row.status ? t("Currently serving") : t("Former chief")}
                                            </span>
                                        )}
                                    </div>

                                    <div className="chief-profile">
                                        <span className="chief-eyebrow">{t("Chief Government Chemist")}</span>
                                        <h3>{displayName}</h3>
                                        {displayTitle && <p className="chief-title">{displayTitle}</p>}
                                        <div className="chief-divider" />
                                        <p className="chief-description">
                                            {row.description || t("Dedicated to advancing science and serving the community.")}
                                        </p>

                                        <div className="chief-details">
                                            {term && (
                                                <div className="chief-detail">
                                                    <span className="chief-detail-label">{t("Term of service")}</span>
                                                    <span className="chief-detail-value">{term}</span>
                                                </div>
                                            )}
                                            {row.recorded_at && (
                                                <div className="chief-detail">
                                                    <span className="chief-detail-label">{t("Profile updated")}</span>
                                                    <span className="chief-detail-value">
                                                        {new Date(row.recorded_at).toLocaleDateString(language === "sw" ? "sw-TZ" : "en-GB", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="chief-message">{t("No chief information found.")}</div>
                )}
            </div>
        </section>
    );
};
