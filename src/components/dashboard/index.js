import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { initDashboardPlugins } from "../../utils";
import { Chief } from "../chief";
import { Events } from "../events";

export const DashboardContent = () => {
    useEffect(() => {
        const cleanup = initDashboardPlugins();
        return cleanup;
    }, []);

    return (
        <>
            {/* #############################################################################  Slider #######################################################################################    */}
            <div className="hero-wrap">
                <div className="home-slider owl-carousel">
                    <div className="slider-item" style={{ backgroundImage: "url(/assets/images/bg_1.jpg)" }}>
                        <div className="overlay"></div>
                        <div className="container">
                            <div className="row no-gutters slider-text align-items-center justify-content-center">
                                <div className="col-md-10 ftco-animate">
                                    <div className="text w-100 text-center">
                                        <h2>We are your personal life coach</h2>
                                        <h1 className="mb-4">Discover the secrets of life</h1>
                                        <p><Link to="#" className="btn btn-white">Connect with us</Link></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="slider-item" style={{ backgroundImage: "url(/assets/images/bg_2.jpg)" }}>
                        <div className="overlay"></div>
                        <div className="container">
                            <div className="row no-gutters slider-text align-items-center justify-content-center">
                                <div className="col-md-10 ftco-animate">
                                    <div className="text w-100 text-center">
                                        <h2>Improving the world</h2>
                                        <h1 className="mb-4">Restart your career to be successful</h1>
                                        <p><Link to="#" className="btn btn-white">Connect with us</Link></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="slider-item" style={{ backgroundImage: "url(/assets/images/bg_3.jpg)" }}>
                        <div className="overlay"></div>
                        <div className="container">
                            <div className="row no-gutters slider-text align-items-center justify-content-center">
                                <div className="col-md-10 ftco-animate">
                                    <div className="text w-100 text-center">
                                        <h2>Welcome to lifecoach</h2>
                                        <h1 className="mb-4">We help to reach your goals</h1>
                                        <p><Link to="#" className="btn btn-white">Connect with us</Link></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ############################################################################# Intro #######################################################################################    */}

            <section className="intro py-5 bg-light">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">
                            <div className="intro-box w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center">
                                    <span className="fa fa-phone"></span>
                                </div>
                                <div className="text pl-3">
                                    <h4 className="mb-0">Call us: +255-24-2238123,<br />Fax +255-24-2233024 </h4>
                                    <span>Address: 146 Bububu Road, 70403 Urban West Maruhubi, Zanzibar P.O. Box 706, Zanzibar, Tanzania</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="intro-box w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center">
                                    <span className="fa fa-clock-o"></span>
                                </div>
                                <div className="text pl-3">
                                    <h4 className="mb-0">Opening Hours</h4>
                                    <span>Mon - Friday : 7:30 AM - 15:30 PM / Saturday & Sunday: closed</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="intro-box w-100">
                                <p className="mb-0"><Link to="#" className="btn btn-primary">Make an Appointment</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ################################ our Service##################################### */}
            <section className="ftco-section">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>We can help you in different situations</h2>
                            <span className="subheading">We offer Services</span>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-flask-vial"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">Sampling </h3>
                                    <p>Standardized collection, preservation, and chain-of-custody handling of chemical, food, and environmental samples for certified analysis.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-microscope"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">Analysis</h3>
                                    <p>Advanced chemical, forensic, food, drug, and environmental laboratory testing using state-of-the-art analytical equipment.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-clipboard-check"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">Inspection</h3>
                                    <p>Comprehensive regulatory inspection and compliance monitoring of imported chemicals, consumer goods, and industrial facilities.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-dna"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">DNA</h3>
                                    <p>High-precision forensic DNA profiling, paternity testing, genetic identification, and expert technical court reporting.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Chief/>

            <section className="ftco-counter" id="section-counter">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 col-lg-3 d-flex justify-content-center counter-wrap ftco-animate">
                            <div className="block-18 text-center">
                                <div className="text">
                                    <strong className="number" data-number="50">0</strong>
                                </div>
                                <div className="text">
                                    <span>Years of Experienced</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 d-flex justify-content-center counter-wrap ftco-animate">
                            <div className="block-18 text-center">
                                <div className="text">
                                    <strong className="number" data-number="8500">0</strong>
                                </div>
                                <div className="text">
                                    <span>Successful Entrepreneurs</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 d-flex justify-content-center counter-wrap ftco-animate">
                            <div className="block-18 text-center">
                                <div className="text">
                                    <strong className="number" data-number="378">0</strong>
                                </div>
                                <div className="text">
                                    <span>Companies Founded</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 d-flex justify-content-center counter-wrap ftco-animate">
                            <div className="block-18 text-center">
                                <div className="text">
                                    <strong className="number" data-number="1200">0</strong>
                                </div>
                                <div className="text">
                                    <span>Book, DVD's and Podcasts</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* #############################################################################  Testmonies #######################################################################################    */}

            <section className="ftco-section testimony-section bg-secondary">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section heading-section-white text-center ftco-animate">
                            <h2>Happy Clients &amp; Feedbacks</h2>
                            <span className="subheading">Testimonies</span>
                        </div>
                    </div>
                    <div className="row ftco-animate">
                        <div className="col-md-12">
                            <div className="carousel-testimony owl-carousel ftco-owl">
                                <div className="item">
                                    <div className="testimony-wrap py-4">
                                        <div className="icon d-flex align-items-center justify-content-center"><span className="fa fa-quote-left"></span></div>
                                        <div className="text">
                                            <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                            <div className="d-flex align-items-center">
                                                <div className="user-img" style={{ backgroundImage: "url('/assets/images/person_1.jpg')" }}></div>
                                                <div className="pl-3">
                                                    <p className="name">Roger Scott</p>
                                                    <span className="position">Marketing Manager</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="testimony-wrap py-4">
                                        <div className="icon d-flex align-items-center justify-content-center"><span className="fa fa-quote-left"></span></div>
                                        <div className="text">
                                            <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                            <div className="d-flex align-items-center">
                                                <div className="user-img" style={{ backgroundImage: "url('/assets/images/person_2.jpg')" }}></div>
                                                <div className="pl-3">
                                                    <p className="name">Roger Scott</p>
                                                    <span className="position">Marketing Manager</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="testimony-wrap py-4">
                                        <div className="icon d-flex align-items-center justify-content-center"><span className="fa fa-quote-left"></span></div>
                                        <div className="text">
                                            <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                            <div className="d-flex align-items-center">
                                                <div className="user-img" style={{ backgroundImage: "url('/assets/images/person_3.jpg')" }}></div>
                                                <div className="pl-3">
                                                    <p className="name">Roger Scott</p>
                                                    <span className="position">Marketing Manager</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="testimony-wrap py-4">
                                        <div className="icon d-flex align-items-center justify-content-center"><span className="fa fa-quote-left"></span></div>
                                        <div className="text">
                                            <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                            <div className="d-flex align-items-center">
                                                <div className="user-img" style={{ backgroundImage: "url('/assets/images/person_1.jpg')" }}></div>
                                                <div className="pl-3">
                                                    <p className="name">Roger Scott</p>
                                                    <span className="position">Marketing Manager</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="item">
                                    <div className="testimony-wrap py-4">
                                        <div className="icon d-flex align-items-center justify-content-center"><span className="fa fa-quote-left"></span></div>
                                        <div className="text">
                                            <p className="mb-4">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                                            <div className="d-flex align-items-center">
                                                <div className="user-img" style={{ backgroundImage: "url('/assets/images/person_2.jpg')" }}></div>
                                                <div className="pl-3">
                                                    <p className="name">Roger Scott</p>
                                                    <span className="position">Marketing Manager</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* ####################################### News and Event ############################################################# */}
             <Events/>

            {/* ############################################################################# Subcribe ############################################################# */}
            <section className="ftco-section ftco-no-pb ftco-no-pt">
                <div className="container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="bg-secondary w-100 rounded p-4">
                                <div className="row">
                                    <div className="col-md-7 d-flex align-items-center">
                                        <h2 className="mb-3 mb-sm-0" style={{ color: "black", fontSize: "18px" }}>Subcribe for our weekly tips</h2>
                                    </div>
                                    <div className="col-md-5 d-flex align-items-center">
                                        <form action="#" className="subscribe-form">
                                            <div className="form-group d-flex">
                                                <input type="text" className="form-control" placeholder="Enter email address"/>
                                                    <input type="submit" value="Subscribe" className="submit px-3"/>
                                            </div>
                                        </form>

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ############################################################################# Packages #######################################################################################   */}
            <section className="ftco-section bg-light">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>Life saving packages</h2>
                            <span className="subheading">Price &amp; Plans</span>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">49</span></span>
                                    <span className="excerpt d-block">Sampling</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>1 month dedicated training</li>
                                        <li><span className="fa fa-check mr-2"></span>24/7 in touch on the phone</li>
                                        <li><span className="fa fa-check mr-2"></span>Consultation hours</li>
                                        <li><span className="fa fa-check mr-2"></span>Personal visit</li>
                                        <li><span className="fa fa-check mr-2"></span>meet &amp; greet</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">Get Started</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">79</span></span>
                                    <span className="excerpt d-block">Analysis</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>1 month dedicated training</li>
                                        <li><span className="fa fa-check mr-2"></span>24/7 in touch on the phone</li>
                                        <li><span className="fa fa-check mr-2"></span>Consultation hours</li>
                                        <li><span className="fa fa-check mr-2"></span>Personal visit</li>
                                        <li><span className="fa fa-check mr-2"></span>meet &amp; greet</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">Get Started</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">109</span></span>
                                    <span className="excerpt d-block">Inspection</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>1 month dedicated training</li>
                                        <li><span className="fa fa-check mr-2"></span>24/7 in touch on the phone</li>
                                        <li><span className="fa fa-check mr-2"></span>Consultation hours</li>
                                        <li><span className="fa fa-check mr-2"></span>Personal visit</li>
                                        <li><span className="fa fa-check mr-2"></span>meet &amp; greet</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">Get Started</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">149</span></span>
                                    <span className="excerpt d-block">DNA Testing</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>1 month dedicated training</li>
                                        <li><span className="fa fa-check mr-2"></span>24/7 in touch on the phone</li>
                                        <li><span className="fa fa-check mr-2"></span>Consultation hours</li>
                                        <li><span className="fa fa-check mr-2"></span>Personal visit</li>
                                        <li><span className="fa fa-check mr-2"></span>meet &amp; greet</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">Get Started</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}