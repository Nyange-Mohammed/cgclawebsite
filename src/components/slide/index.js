import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { slidersCRUD } from "../../actions/slide";
import { useLanguage } from "../../shared/language";

export const SliderLast = () => {
    const { t } = useLanguage();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const sliderRef = useRef(null);

    useEffect(() => {
        let isMounted = true;

        slidersCRUD
            .loadSliders(10, 0, "", "-id")
            .then((response) => {
                const responseData = response.data;
                const sliders = Array.isArray(responseData)
                    ? responseData
                    : Array.isArray(responseData?.results)
                        ? responseData.results
                        : responseData &&
                            typeof responseData === "object" &&
                            ("slider_img" in responseData ||
                                "name" in responseData ||
                                "description" in responseData)
                            ? [responseData]
                            : [];

                if (isMounted) {
                    setData(sliders);
                    setError("");
                }
            })
            .catch((requestError) => {
                if (isMounted) {
                    setData([]);
                    setError(
                        requestError.response?.data?.detail ||
                        requestError.message ||
                        "Unable to load sliders."
                    );
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    useLayoutEffect(() => {
        if (loading || error || data.length === 0) return undefined;

        const $ = window.$;
        if (!$?.fn?.owlCarousel || !sliderRef.current) return undefined;

        const slider = $(sliderRef.current);
        slider.owlCarousel({
            loop: data.length > 1,
            autoplay: data.length > 1,
            autoplayTimeout: 5000,
            smartSpeed: 700,
            margin: 0,
            nav: data.length > 1,
            dots: data.length > 1,
            autoplayHoverPause: false,
            items: 1,
            navText: [
                "<span class='fa fa-chevron-left'></span>",
                "<span class='fa fa-chevron-right'></span>",
            ],
            responsive: {
                0: { items: 1 },
                600: { items: 1 },
                1000: { items: 1 },
            },
        });

        return () => {
            if (slider.data("owl.carousel")) {
                slider.trigger("destroy.owl.carousel");
            }
        };
    }, [data, error, loading]);

    const resolveImageSrc = (sliderImage) => {
        if (!sliderImage) return null;
        if (sliderImage.startsWith("data:image")) return sliderImage;
        if (sliderImage.startsWith("http://") || sliderImage.startsWith("https://")) {
            return sliderImage;
        }

        const base = process.env.REACT_APP_API_URL || "";
        return `${base}${sliderImage.startsWith("/") ? "" : "/"}${sliderImage}`;
    };

    const capitalizeWords = (text) =>
        text?.toLocaleLowerCase().replace(/(^|[\s'-])(\p{L})/gu, (_, separator, letter) =>
            `${separator}${letter.toLocaleUpperCase()}`
        ) || "";

    return (
        <div className="hero-wrap home-slider-wrap">
            {loading ? (
                <div className="container">
                    <div className="row slider-text align-items-center justify-content-center" role="status">
                        <div className="col-md-10 text-center">
                            <p>{t("Loading slides...")}</p>
                        </div>
                    </div>
                </div>
            ) : error ? (
                <div className="container">
                    <div className="row slider-text align-items-center justify-content-center">
                        <div className="col-md-10 text-center">
                            <p role="alert">{t("Could not load slides: ")}{error}</p>
                        </div>
                    </div>
                </div>
            ) : data.length > 0 ? (
                <div className="home-slider owl-carousel" ref={sliderRef}>
                    {data.map((row, index) => {
                        const imageSrc = resolveImageSrc(row.slider_img);

                        return (
                            <div
                                className="slider-item"
                                key={row.id || index}
                                style={{
                                    backgroundImage: imageSrc
                                        ? `url("${imageSrc}")`
                                        : "url(/assets/images/bg_1.jpg)",
                                }}
                            >
                                <div className="overlay" />
                                <div className="container">
                                    <div className="row no-gutters slider-text align-items-center justify-content-center">
                                        <div className="col-md-10 ftco-animate">
                                            <div className="text w-100 text-center">
                                                <h2>{capitalizeWords(row.name)}</h2>
                                                <h1 className="mb-4">{capitalizeWords(row.description)}</h1>
                                                <p>
                                                    <a href="/#contact-us" className="btn btn-white">
                                                        {t("Connect with us")}
                                                    </a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="container">
                    <div className="row slider-text align-items-center justify-content-center">
                        <div className="col-md-10 text-center">
                            <p>{t("No slides found.")}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
