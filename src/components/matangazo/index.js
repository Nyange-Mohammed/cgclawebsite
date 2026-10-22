import { useEffect, useState } from "react";
import { useLanguage } from "../../shared/language";
import { announcementsCRUD } from "../../actions/announcement";
import { publicationsCRUD } from "../../actions/publication";

const sampleVideos = ["Event Video 1", "Event Video 2", "Event Video 3"];
const proficiencyTestingPartners = [
    {
        name: "UNODC",
        description: "UNODC proficiency testing description",
        url: "https://www.unodc.org/",
        icon: "fa-globe",
    },
    {
        name: "CTS Forensics",
        description: "CTS proficiency testing description",
        url: "https://cts-forensics.com/",
        icon: "fa-dna",
    },
    {
        name: "TBS",
        description: "TBS proficiency testing description",
        url: "https://www.tbs.go.tz/",
        icon: "fa-flask",
    },
    {
        name: "KEBS",
        description: "KEBS proficiency testing description",
        url: "https://www.kebs.org/",
        icon: "fa-vial",
    },
];
const getRecords = (responseData) => {
    if (Array.isArray(responseData)) return responseData;
    if (Array.isArray(responseData?.results)) return responseData.results;
    if (responseData && typeof responseData === "object" && "id" in responseData) {
        return [responseData];
    }
    return [];
};

const capitalizeFirstLetter = (value) =>
    value?.replace(/^(\s*)(\p{L})/u, (_, whitespace, letter) =>
        `${whitespace}${letter.toLocaleUpperCase()}`
    ) || "";

const formatPublishedAge = (recordedAt, language) => {
    if (!recordedAt) return "";

    const timestamp = Date.parse(recordedAt);
    if (!Number.isFinite(timestamp)) return "";

    const elapsedDays = Math.max(0, Math.floor((Date.now() - timestamp) / 86400000));
    const months = Math.floor(elapsedDays / 30);
    const years = Math.floor(months / 12);
    const [value, unit] = years > 0
        ? [years, "year"]
        : months > 0
            ? [months, "month"]
            : [elapsedDays, "day"];
    const relativeAge = new Intl.RelativeTimeFormat(
        language === "sw" ? "sw" : "en",
        { numeric: "always" }
    ).format(-value, unit);

    return language === "en"
        ? relativeAge.replace(/^[a-z]/, (letter) => letter.toUpperCase())
        : relativeAge;
};

const resolveFileUrl = (file) => {
    if (typeof file !== "string" || !file) return null;
    if (/^(data:|https?:\/\/)/i.test(file)) return file;

    const baseUrl = process.env.REACT_APP_API_URL || "";
    return `${baseUrl}${file.startsWith("/") ? "" : "/"}${file}`;
};

const getDownloadFilename = (name, file) => {
    const safeName = (name || "announcement")
        .replace(/[<>:"/\\|?*]/g, "-")
        .replace(/\p{Cc}/gu, "")
        .trim() || "announcement";
    const mimeType = typeof file === "string"
        ? file.match(/^data:([^;,]+)/i)?.[1]?.toLowerCase()
        : undefined;
    const extension = mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ? ".docx"
        : mimeType === "application/pdf"
            ? ".pdf"
            : "";

    return `${safeName}${extension}`;
};

export const Matangazo = () => {
    const { language, t } = useLanguage();
    const [announcements, setAnnouncements] = useState([]);
    const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);
    const [announcementError, setAnnouncementError] = useState("");
    const [publications, setPublications] = useState([]);
    const [loadingPublications, setLoadingPublications] = useState(true);
    const [publicationError, setPublicationError] = useState("");

    useEffect(() => {
        let isCurrent = true;

        announcementsCRUD
            .loadAnnouncements(10, 0, "", "-id")
            .then(({ data }) => {
                if (!isCurrent) return;
                setAnnouncements(getRecords(data));
                console.log("Fetched announcements:", data);
                setAnnouncementError("");
            })
            .catch((requestError) => {
                if (!isCurrent) return;
                setAnnouncements([]);
                const message =
                    requestError.response?.data?.detail ||
                    requestError.message ||
                    "Unable to load announcements.";
                setAnnouncementError(
                    typeof message === "string" ? message : JSON.stringify(message)
                );
            })
            .finally(() => {
                if (isCurrent) setLoadingAnnouncements(false);
            });

        publicationsCRUD
            .loadPublications(10, 0, "", "-id")
            .then(({ data }) => {
                if (!isCurrent) return;
                setPublications(getRecords(data));
                console.log("Publications data:", data); // Debugging line
                setPublicationError("");
            })
            .catch((requestError) => {
                if (!isCurrent) return;
                setPublications([]);
                const message =
                    requestError.response?.data?.detail ||
                    requestError.message ||
                    "Unable to load publications.";
                setPublicationError(
                    typeof message === "string" ? message : JSON.stringify(message)
                );
            })
            .finally(() => {
                if (isCurrent) setLoadingPublications(false);
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    return (
        <section className="ftco-section public-info-section">
            <div className="container">
                <div className="row justify-content-center pb-5 mb-3">
                    <div className="col-md-7 heading-section text-center">
                        <h2>{t("Public Notices")}</h2>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-4 mb-4">
                        <article className="public-info-card public-info-announcement-card">
                            <div className="public-info-card-body">
                                <span className="fa fa-bullhorn public-info-icon" aria-hidden="true"></span>
                                <h3>{t("Important Announcements")}</h3>
                                {loadingAnnouncements ? (
                                    <p className="public-info-status" role="status">{t("Loading announcements...")}</p>
                                ) : announcementError ? (
                                    <p className="public-info-status" role="alert">
                                        {t("Could not load announcements: ")}{announcementError}
                                    </p>
                                ) : announcements.length > 0 ? (
                                    <ul className="public-info-entry-list">
                                        {announcements.map((announcement, index) => {
                                            const title = capitalizeFirstLetter(
                                                announcement.name ||
                                                announcement.description ||
                                                t("Untitled announcement")
                                            );
                                            const publishedAge = formatPublishedAge(announcement.recorded_at, language);
                                            const fileUrl = resolveFileUrl(announcement.file);
                                            const filename = getDownloadFilename(announcement.name, announcement.file || "");
                                            const isDataUrl = announcement.file?.startsWith("data:");

                                            return (
                                                <li className="public-info-entry-item" key={announcement.id || index}>
                                                    <span className="fa fa-file-text-o public-info-entry-icon" aria-hidden="true"></span>
                                                    <div className="public-info-entry-details">
                                                        <h4>{title}</h4>
                                                        
                                                        {publishedAge && (
                                                            <p>{t("Published")} {publishedAge}</p>
                                                        )}
                                                        {fileUrl && (
                                                            <a
                                                                className="public-info-download-link"
                                                                href={fileUrl}
                                                                download={filename}
                                                                target={isDataUrl ? undefined : "_blank"}
                                                                rel={isDataUrl ? undefined : "noreferrer"}
                                                            >
                                                                <span className="fa fa-download" aria-hidden="true"></span>
                                                                {" "}{t("Download announcement")}
                                                            </a>
                                                        )}
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                ) : (
                                    <p className="public-info-status">{t("No announcements found.")}</p>
                                )}
                            </div>
                        </article>
                    </div>
                    <div className="col-md-4 mb-4">
                        <article className="public-info-card public-info-video-card">
                            <div className="public-info-card-body">
                                <span className="fa fa-video-camera public-info-icon" aria-hidden="true"></span>
                                <h3>{t("Event Videos")}</h3>
                                <span className="public-info-sample-label">{t("Sample videos")}</span>
                                <ul className="public-info-entry-list">
                                    {sampleVideos.map((videoTitle) => (
                                        <li className="public-info-entry-item" key={videoTitle}>
                                            <div className="public-info-video-thumbnail">
                                                <img
                                                    src="/assets/images/image_2.jpg"
                                                    alt=""
                                                    className="public-info-image"
                                                />
                                                <span className="public-info-play-icon fa fa-play" aria-hidden="true"></span>
                                            </div>
                                            <h4>{t(videoTitle)}</h4>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </div>
                    <div className="col-md-4 mb-4">
                        <article className="public-info-card public-info-document-card">
                            <div className="public-info-card-body">
                                <span className="fa fa-file-text-o public-info-icon" aria-hidden="true"></span>
                                <h3>{t("Important Documents")}</h3>
                                {loadingPublications ? (
                                    <p className="public-info-status" role="status">{t("Loading documents...")}</p>
                                ) : publicationError ? (
                                    <p className="public-info-status" role="alert">
                                        {t("Could not load documents: ")}{publicationError}
                                    </p>
                                ) : publications.length > 0 ? (
                                    <ul className="public-info-entry-list">
                                        {publications.map((publication, index) => {
                                            const title = capitalizeFirstLetter(
                                                publication.name ||
                                                publication.description ||
                                                t("Untitled document")
                                            );
                                            const publishedAge = formatPublishedAge(publication.recorded_at, language);
                                            const fileUrl = resolveFileUrl(publication.file);
                                            const filename = getDownloadFilename(publication.name, publication.file || "");
                                            const isDataUrl = publication.file?.startsWith("data:");

                                            return (
                                                <li className="public-info-entry-item" key={publication.id || index}>
                                                    <span className="fa fa-file-pdf-o public-info-entry-icon" aria-hidden="true"></span>
                                                    <div className="public-info-entry-details">
                                                        <h4>{title}</h4>
                                                        {publishedAge && <p>{t("Published")} {publishedAge}</p>}
                                                        {fileUrl && (
                                                            <a
                                                                className="public-info-download-link"
                                                                href={fileUrl}
                                                                download={filename}
                                                                target={isDataUrl ? undefined : "_blank"}
                                                                rel={isDataUrl ? undefined : "noreferrer"}
                                                            >
                                                                <span className="fa fa-download" aria-hidden="true"></span>
                                                                {" "}{t("Download document")}
                                                            </a>
                                                        )}
                                                    </div>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                ) : (
                                    <p className="public-info-status">{t("No documents found.")}</p>
                                )}
                            </div>
                        </article>
                    </div>
                    <div className="col-md-4 mb-4">
                        <article className="public-info-card public-info-proficiency-card">
                            <div className="public-info-card-body">
                                <span className="fa-solid fa-clipboard-check public-info-icon" aria-hidden="true"></span>
                                <h3>{t("Proficiency Testing")}</h3>
                                <p className="public-info-proficiency-intro">
                                    {t("CGCLA proficiency testing introduction")}
                                </p>
                                <ul className="public-info-proficiency-list">
                                    {proficiencyTestingPartners.map(({ name, description, url, icon }) => (
                                        <li key={name} className="public-info-proficiency-item">
                                            <span className={`fa-solid ${icon} public-info-proficiency-icon`} aria-hidden="true"></span>
                                            <a href={url} target="_blank" rel="noreferrer">
                                                <strong>{name}</strong>
                                                <span>{t(description)}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    </div>
                </div>
            </div>
        </section>
    );
};