import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { eventsCRUD } from "../../actions/events";
import { useLanguage } from "../../shared/language";

export const DetailEvent = () => {
  const { language, t } = useLanguage();
  const { id } = useParams();
  const location = useLocation();
  const [event, setEvent] = useState(
    location.state?.event?.id?.toString() === id ? location.state.event : null
  );
  const [loading, setLoading] = useState(!event);
  const [error, setError] = useState("");
  const [latestEvents, setLatestEvents] = useState([]);
  const [latestLoading, setLatestLoading] = useState(true);
  const [latestError, setLatestError] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    let isMounted = true;

    if (location.state?.event?.id?.toString() === id) {
      setEvent(location.state.event);
      setLoading(false);
      setError("");
      return () => {
        isMounted = false;
      };
    }

    setEvent(null);
    setLoading(true);
    eventsCRUD
      .loadEventDetail(id)
      .then((response) => {
        const responseData = response.data;
        const eventData = Array.isArray(responseData)
          ? responseData.find((item) => item.id?.toString() === id)
          : Array.isArray(responseData?.results)
            ? responseData.results.find((item) => item.id?.toString() === id)
            : responseData;

        if (isMounted) {
          setEvent(eventData || null);
          setError(eventData ? "" : "Event not found.");
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setError(
            requestError.response?.data?.detail ||
            requestError.message ||
            "Unable to load event details."
          );
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id, location.state]);

  useEffect(() => {
    let isMounted = true;

    setLatestLoading(true);
    eventsCRUD
      .loadNews(5, 0, searchTerm, "-id")
      .then((response) => {
        const responseData = response.data;
        const events = Array.isArray(responseData)
          ? responseData
          : Array.isArray(responseData?.results)
            ? responseData.results
            : [];

        if (isMounted) {
          setLatestEvents(events);
          setLatestError("");
        }
      })
      .catch((requestError) => {
        if (isMounted) {
          setLatestEvents([]);
          setLatestError(
            requestError.response?.data?.detail ||
            requestError.message ||
            "Unable to load latest events."
          );
        }
      })
      .finally(() => {
        if (isMounted) setLatestLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [searchTerm]);

  const resolveImageSrc = (eventImage) => {
    if (!eventImage) return null;
    if (eventImage.startsWith("data:image")) return eventImage;
    if (eventImage.startsWith("http://") || eventImage.startsWith("https://")) {
      return eventImage;
    }

    const base = process.env.REACT_APP_API_URL || "";
    return `${base}${eventImage.startsWith("/") ? "" : "/"}${eventImage}`;
  };

  const capitalizeFirstLetter = (text) =>
    text?.replace(/^(\s*)(\p{L})/u, (_, whitespace, letter) =>
      `${whitespace}${letter.toLocaleUpperCase()}`
    ) || "";

  const renderSidebar = () => (
    <aside className="event-sidebar">
      <form
        className="event-search"
        onSubmit={(submitEvent) => {
          submitEvent.preventDefault();
          setSearchTerm(searchInput.trim());
        }}
      >
        <label htmlFor="event-search-input">{t("Search events")}</label>
        <div className="event-search-control">
          <input
            id="event-search-input"
            type="search"
            value={searchInput}
            onChange={(changeEvent) => setSearchInput(changeEvent.target.value)}
            placeholder={t("Search here...")}
          />
          <button type="submit" aria-label="Search events">
            <span className="fa fa-search" aria-hidden="true" />
          </button>
        </div>
      </form>

      <section className="latest-events">
        <h2>{t("Latest Posts")}</h2>
        {latestLoading ? (
          <p className="event-sidebar-message">{t("Loading latest posts...")}</p>
        ) : latestError ? (
          <p className="event-sidebar-message" role="alert">
            {latestError === "Unable to load latest events."
              ? t(latestError)
              : latestError}
          </p>
        ) : latestEvents.length > 0 ? (
          <ul>
            {latestEvents.map((latestEvent, index) => (
              <li key={latestEvent.id || index}>
                <Link
                  to={`/detail-event/${latestEvent.id}`}
                  state={{ event: latestEvent }}
                  className="latest-event-link"
                >
                  {latestEvent.event_img && (
                    <img
                      src={resolveImageSrc(latestEvent.event_img)}
                      alt=""
                      className="latest-event-image"
                    />
                  )}
                  <span className="latest-event-copy">
                    <span className="latest-event-name">
                      {capitalizeFirstLetter(latestEvent.name)}
                    </span>
                    {latestEvent.recorded_at && (
                      <span className="latest-event-date">
                        {new Date(latestEvent.recorded_at).toLocaleDateString(language === "sw" ? "sw-TZ" : "en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="event-sidebar-message">
            {searchTerm ? t("No matching posts found.") : t("No recent posts found.")}
          </p>
        )}
      </section>
    </aside>
  );

  if (loading) {
    return (
      <section className="ftco-section event-detail-section">
        <div className="container">
          <div className="row event-page-layout">
            <div className="col-lg-4">{renderSidebar()}</div>
            <div className="col-lg-8">
              <div className="event-detail-message" role="status">
                <span className="fa fa-spinner fa-spin" aria-hidden="true" />
                <p>{t("Loading event details...")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !event) {
    return (
      <section className="ftco-section event-detail-section">
        <div className="container">
          <div className="row event-page-layout">
            <div className="col-lg-4">{renderSidebar()}</div>
            <div className="col-lg-8">
              <div className="event-detail-message" role="alert">
                <p>{error === "Event not found." ? t(error) : error}</p>
                <Link to="/" className="event-detail-back">{t("Back to events")}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const imageSrc = resolveImageSrc(event.event_img);
  const name = event.name?.replace(
    /^(\s*)(\p{L})/u,
    (_, whitespace, letter) => `${whitespace}${letter.toLocaleUpperCase()}`
  );
  const description = event.description?.replace(
    /^(\s*)(\p{L})/u,
    (_, whitespace, letter) => `${whitespace}${letter.toLocaleUpperCase()}`
  );

  return (
    <section className="ftco-section event-detail-section">
      <div className="container">
        <div className="row event-page-layout">
          <div className="col-lg-4">
            {renderSidebar()}
          </div>
          <div className="col-lg-8">
            <article className="event-detail">
              {imageSrc && (
                <div className="event-detail-image-wrap">
                  <img
                    src={imageSrc}
                    alt={name || "Event"}
                    className="event-detail-image"
                  />
                </div>
              )}
              <div className="event-detail-content">
                <span className="event-detail-label">{t("News & Events")}</span>
                <h1>{name}</h1>
                {event.recorded_at && (
                  <p className="event-detail-date">
                    <span className="fa fa-calendar" aria-hidden="true" />
                    {new Date(event.recorded_at).toLocaleDateString(language === "sw" ? "sw-TZ" : "en-GB", {
                      day: "2-digit",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                )}
                <div className="event-detail-divider" />
                <p className="event-detail-description">{description}</p>
                <Link to="/" className="event-detail-back">
                  <span className="fa fa-arrow-left" aria-hidden="true" />
                  {t("Back to events")}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
