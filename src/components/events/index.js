import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { eventsCRUD } from "../../actions/events";
import { useLanguage } from "../../shared/language";

export const Events = () => {
    const { language, t } = useLanguage();
    const [open, setOpen] = useState(false);
    const [index, setIndex] = useState(0);
    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [count, setCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [postsPerPage, setePostPerPage] = useState(10);
    const [nextPage, setNextPage] = useState(0);
    const [value, setValue] = useState("");
    const [sortColumn, setSortColumn] = useState("");
    const [sortType, setSortType] = useState("");

    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            eventsCRUD
                .loadNews(postsPerPage, nextPage, value, "-id")
                .then((resp) => {
                    const responseData = resp.data;
                    const events = Array.isArray(responseData)
                        ? responseData
                        : Array.isArray(responseData?.results)
                            ? responseData.results
                            : [];
                    setData(events);
                    setCount(responseData?.count ?? events.length);
                    setError("");
                })
                .catch((requestError) => {
                    setData([]);
                    setCount(0);
                    setError(requestError.response?.data?.detail || requestError.message || "Unable to load events.");
                })
                .finally(() => {
                    setLoading(false);
                });
        }, 500);

        return () => clearTimeout(timer);
    }, [page, postsPerPage, value, index, nextPage]);

    // Helper: Build a valid image src for both base64 and URL cases
    const resolveImageSrc = (event_img) => {
        if (!event_img) return null;
        // Already a data URL (base64)
        if (event_img.startsWith("data:image")) return event_img;
        // Full http/https URL
        if (event_img.startsWith("http://") || event_img.startsWith("https://")) {
            return event_img;
        }
        // Relative path from backend
        const base = process.env.REACT_APP_API_URL || "";
        return `${base}${event_img.startsWith("/") ? "" : "/"}${event_img}`;
    };

    const capitalizeFirstLetter = (text) =>
        text?.replace(/^(\s*)(\p{L})/u, (_, whitespace, letter) =>
            `${whitespace}${letter.toLocaleUpperCase()}`
        ) || "";

    return (
        <>
            <section className="ftco-section">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>{t("Latest events from our organization")}</h2>
                            <span className="subheading">{t("News & Events")}</span>
                        </div>
                    </div>

                    <div className="row d-flex">


                        <div className="row">
                            {loading ? (
                                <div className="col-12"><p>{t("Loading events...")}</p></div>
                            ) : error ? (
                                <div className="col-12"><p role="alert">{error === "Unable to load events." ? t(error) : `${t("Could not load events: ")}${error}`}</p></div>
                            ) : data.length > 0 ? (
                                data.map((row, index) => (
                                    <div
                                        className="col-md-4 d-flex"
                                        key={row.id || index}
                                    >
                                        <div className="blog-entry event-card align-self-stretch">

                                            {/* Event Image */}
                                            <Link
                                                to={`/detail-event/${row.id}`}
                                                state={{ event: row }}
                                                className="block-20 rounded"
                                                style={{
                                                    backgroundImage: resolveImageSrc(row.event_img)
                                                        ? `url(${resolveImageSrc(row.event_img)})`
                                                        : "none",
                                                    backgroundSize: "cover",
                                                    backgroundPosition: "center",
                                                }}
                                            />

                                            <div className="text mt-3">

                                                {/* Event Information */}
                                                <div className="meta mb-2">

                                                    {/* Date */}
                                                    <div>
                                                        <Link to="#">
                                                            {row.recorded_at
                                                                ? new Date(row.recorded_at).toLocaleDateString(
                                                                    language === "sw" ? "sw-TZ" : "en-GB",
                                                                    {
                                                                        day: "2-digit",
                                                                        month: "long",
                                                                        year: "numeric",
                                                                    }
                                                                )
                                                                : t("No date")}
                                                        </Link>
                                                    </div>

                                                    {/* Recorded By */}
                                                    <div>
                                                        <Link to="#">
                                                            {row.recorded_by
                                                                ? `${row.recorded_by.first_name || ""} ${row.recorded_by.last_name || ""
                                                                }`
                                                                : t("Admin")}
                                                        </Link>
                                                    </div>

                                                    {/* Category */}
                                                    <div>
                                                        <Link to="#">
                                                            {row.category?.name || t("No category")}
                                                        </Link>
                                                    </div>

                                                </div>

                                                {/* Event Name */}
                                                <h3 className="heading">
                                                    <Link to={`/detail-event/${row.id}`} state={{ event: row }}>
                                                        {capitalizeFirstLetter(row.name)}
                                                    </Link>
                                                </h3>

                                                {/* Description */}
                                                <p>
                                                    {row.description}
                                                </p>

                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-12">
                                    <p>{t("No events found.")}</p>
                                </div>
                            )}
                        </div>




                        {/* <div className="col-md-4 d-flex ftco-animate">
                            <div className="blog-entry align-self-stretch">
                                <Link to="blog-single.html" className="block-20 rounded" style={{ backgroundImage: "url('/assets/images/image_2.jpg')" }}>
                                </Link>
                                <div className="text mt-3">
                                    <div className="meta mb-2">
                                        <div><Link to="#">January 30, 2020</Link></div>
                                        <div><Link to="#">Admin</Link></div>
                                        <div><Link to="#" className="meta-chat"><span className="fa fa-comment"></span> 3</Link></div>
                                    </div>
                                    <h3 className="heading"><Link to="#">Even the all-powerful Pointing has no control about the blind texts</Link></h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 d-flex ftco-animate">
                            <div className="blog-entry align-self-stretch">
                                <Link to="blog-single.html" className="block-20 rounded" style={{ backgroundImage: "url('/assets/images/image_3.jpg')" }}>
                                </Link>
                                <div className="text mt-3">
                                    <div className="meta mb-2">
                                        <div><Link to="#">January 30, 2020</Link></div>
                                        <div><Link to="#">Admin</Link></div>
                                        <div><Link to="#" className="meta-chat"><span className="fa fa-comment"></span> 3</Link></div>
                                    </div>
                                    <h3 className="heading"><Link to="#">Even the all-powerful Pointing has no control about the blind texts</Link></h3>
                                </div>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>
        </>
    )
}