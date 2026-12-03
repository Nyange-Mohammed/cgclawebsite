export const ContactUs = () => {
    return (
        <section className="contact-offices">
            <header className="contact-offices-heading">
                <span>Get in touch</span>
                <h1>Contact Us</h1>
            </header>

            <div className="contact-office-row">
                <div className="contact-office-details">
                    <span className="contact-office-icon fa fa-map-marker" aria-hidden="true" />
                    <div className="contact-office-header">
                        <h2>Head Quarter</h2>
                        <h3>Unguja Office</h3>
                    </div>
                    <address>
                        Bububu Road, Maruhubi Unguja
                        <br />
                        P.O. Box: 779
                    </address>
                    <ul>
                        <li>
                            <span>Phone:</span> <a href="tel:+255242238123">+255242238123</a>
                        </li>
                        <li>
                            <span>Fax:</span> +255 242228124
                        </li>
                        <li>
                            <span>Email:</span> <a href="mailto:inf@cgcla.go.tz">inf@cgcla.go.tz</a>
                        </li>
                    </ul>
                </div>
                <div className="contact-office-map">
                    <iframe
                        title="Google Map - Unguja Office"
                        src="https://maps.google.com/maps?q=Bububu%20Road%2C%20Maruhubi%2C%20Unguja%2C%20Zanzibar&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>

            <div className="contact-office-row">
                <div className="contact-office-details">
                    <span className="contact-office-icon fa fa-map-marker" aria-hidden="true" />
                    <div className="contact-office-header">
                        <h2>Pemba Branch</h2>
                        <h3>Pemba Office</h3>
                    </div>
                    <address>P.O. Box: 201</address>
                    <ul>
                        <li>
                            <span>Phone:</span> <a href="tel:+255776081567">+255776081567</a>
                        </li>
                        <li>
                            <span>Fax:</span> +255 6797707177
                        </li>
                        <li>
                            <span>Email:</span> <a href="mailto:pemba@cgcla.go.tz">pemba@cgcla.go.tz</a>
                        </li>
                    </ul>
                </div>
                <div className="contact-office-map">
                    <iframe
                        title="Google Map - Pemba Office"
                        src="https://maps.google.com/maps?q=Pemba%20Office%2C%20Pemba%2C%20Tanzania&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </div>
        </section>
    );
};
