import { Link } from "react-router-dom";
export const Chief = () =>{
    return(
        <>
            <section className="ftco-section bg-light">
                <div className="container">
                    <div className="row justify-content-center pb-5 mb-3">
                        <div className="col-md-7 heading-section text-center ftco-animate">
                            <h2>Our Chief Government Chemist</h2>
                            <span className="subheading">DR Farid Mzee Mpatani</span>
                        </div>
                    </div>
                    <div className="row d-flex no-gutters">
                        <div className="col-md-6 d-flex">
                            <div className="img img-video d-flex align-self-stretch align-items-center justify-content-center justify-content-md-end mb-4 mb-sm-0" style={{ backgroundImage: "url('/assets/images/about.jpg')" }}>
                                <Link to="https://vimeo.com/45830194" className="icon-video popup-vimeo d-flex justify-content-center align-items-center">
                                    <span className="fa fa-play"></span>
                                </Link>
                            </div>
                        </div>
                        <div className="col-md-6 pl-md-5 py-md-5">
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-account"></span></div>
                                <div className="text pl-4">
                                    <h4>Accountability</h4>
                                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-skills"></span></div>
                                <div className="text pl-4">
                                    <h4>Expertise</h4>
                                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-performance"></span></div>
                                <div className="text pl-4">
                                    <h4>Speed</h4>
                                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                                </div>
                            </div>
                            <div className="services-2 w-100 d-flex">
                                <div className="icon d-flex align-items-center justify-content-center"><span className="flaticon-event"></span></div>
                                <div className="text pl-4">
                                    <h4>Delivery</h4>
                                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}