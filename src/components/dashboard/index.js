import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { initDashboardPlugins } from "../../utils";
import { Chief } from "../chief";
import { Events } from "../events";
import { SliderLast } from "../slide";
import { useLanguage } from "../../shared/language";
import { Matangazo } from "../matangazo";
import { Sponsor } from "../sponser";
import { Miongozo } from "../miongozo";

export const DashboardContent = () => {
    const { t } = useLanguage();

    useEffect(() => {
        const cleanup = initDashboardPlugins();
        return cleanup;
    }, []);

    return (
        <>
            {/* #############################################################################  Slider #######################################################################################    */}
            <SliderLast/>

            {/* ############################################################################# Intro #######################################################################################    */}

            <section className="intro py-5 bg-light">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6">
                            <div className="intro-box intro-box-centered w-100 d-flex flex-column align-items-center justify-content-center text-center">
                                <div className="icon d-flex align-items-center justify-content-center">
                                    <span className="fa fa-phone"></span>
                                </div>
                                <div className="text mt-3">
                                    <h4 className="mb-0">{t("Call us: +255-24-2238123,")}<br />{t("Fax +255-24-2233024 ")}</h4>
                                    <span>{t("Address: 146 Bububu Road, 70403 Urban West Maruhubi, Zanzibar P.O. Box 706, Zanzibar, Tanzania")}</span>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="intro-box intro-box-centered w-100 d-flex flex-column align-items-center justify-content-center text-center">
                                <div className="icon d-flex align-items-center justify-content-center">
                                    <span className="fa fa-clock-o"></span>
                                </div>
                                <div className="text mt-3">
                                    <h4 className="mb-0">{t("Opening Hours")}</h4>
                                    <span>{t("Mon - Friday : 7:30 AM - 15:30 PM / Saturday & Sunday: closed")}</span>
                                </div>
                            </div>
                        </div>
                        {/* <div className="col-md-4">
                            <div className="intro-box w-100">
                                <p className="mb-0"><Link to="#" className="btn btn-primary">{t("Make an Appointment")}</Link></p>
                            </div>
                        </div> */}
                    </div>
                </div>
            </section>

            {/* ################################ our Service##################################### */}
            <section className="ftco-section">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>{t("We can help you in different situations")}</h2>
                            <span className="subheading">{t("We offer Services")}</span>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-flask-vial"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">{t("Sampling")}</h3>
                                    <p>{t("Standardized collection, preservation, and chain-of-custody handling of chemical, food, and environmental samples for certified analysis.")}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-microscope"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">{t("Analysis")}</h3>
                                    <p>{t("Advanced chemical, forensic, food, drug, and environmental laboratory testing using state-of-the-art analytical equipment.")}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-clipboard-check"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">{t("Inspection")}</h3>
                                    <p>{t("Comprehensive regulatory inspection and compliance monitoring of imported chemicals, consumer goods, and industrial facilities.")}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 d-flex services align-self-stretch px-4 ftco-animate">
                            <div className="d-block text-center">
                                <div className="icon d-flex justify-content-center align-items-center">
                                    <span className="fa-solid fa-dna"></span>
                                </div>
                                <div className="media-body p-2 mt-3">
                                    <h3 className="heading">{t("DNA")}</h3>
                                    <p>{t("High-precision forensic DNA profiling, paternity testing, genetic identification, and expert technical court reporting.")}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Chief/>

          

            {/* #############################################################################  Testmonies #######################################################################################    */}

            <Matangazo/>
            {/* ####################################### News and Event ############################################################# */}
             <Events/>

              

            {/* ############################################################################# Subcribe ############################################################# */}
            <Miongozo/> 

            {/*###########################################################################################Sponsors #######################################################################################   */}
            
            <Sponsor/>

            {/* ############################################################################# Packages #######################################################################################   */}
            <section className="ftco-section bg-light">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>{t("Life saving packages")}</h2>
                            <span className="subheading">{t("Price & Plans")}</span>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">49</span></span>
                                    <span className="excerpt d-block">{t("Sampling")}</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>{t("1 month dedicated training")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("24/7 in touch on the phone")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Consultation hours")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Personal visit")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("meet & greet")}</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">{t("Get Started")}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">79</span></span>
                                    <span className="excerpt d-block">{t("Analysis")}</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>{t("1 month dedicated training")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("24/7 in touch on the phone")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Consultation hours")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Personal visit")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("meet & greet")}</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">{t("Get Started")}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">109</span></span>
                                    <span className="excerpt d-block">{t("Inspection")}</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>{t("1 month dedicated training")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("24/7 in touch on the phone")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Consultation hours")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Personal visit")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("meet & greet")}</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">{t("Get Started")}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-3 ftco-animate">
                            <div className="block-7">
                                <div className="text-center">
                                    <span className="price"><sup>$</sup> <span className="number">149</span></span>
                                    <span className="excerpt d-block">{t("DNA Testing")}</span>

                                    <ul className="pricing-text mb-5">
                                        <li><span className="fa fa-check mr-2"></span>{t("1 month dedicated training")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("24/7 in touch on the phone")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Consultation hours")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("Personal visit")}</li>
                                        <li><span className="fa fa-check mr-2"></span>{t("meet & greet")}</li>
                                    </ul>

                                    <Link to="#" className="btn btn-primary d-block px-2 py-3">{t("Get Started")}</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}