import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const visitorStorageKey = "cgcla.visits";
const visitorSessionKey = "cgcla.visitRecorded";

const countVisitsByPeriod = (visits, now) => {
    const dayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(dayStart);
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const quarterStart = new Date(now.getFullYear(), Math.floor(now.getMonth() / 3) * 3, 1);
    const yearStart = new Date(now.getFullYear(), 0, 1);

    const countSince = (start) => visits.filter((visit) => visit >= start.getTime()).length;

    return {
        day: countSince(dayStart),
        week: countSince(weekStart),
        month: countSince(monthStart),
        quarter: countSince(quarterStart),
        year: countSince(yearStart),
    };
};

export const Footer = () => {
    const [visitorCounts, setVisitorCounts] = useState({ day: 0, week: 0, month: 0, quarter: 0, year: 0 });

    useEffect(() => {
        try {
            const now = new Date();
            const yearStart = new Date(now.getFullYear(), 0, 1).getTime();
            const storedVisits = JSON.parse(window.localStorage.getItem(visitorStorageKey) || "[]");
            const visits = Array.isArray(storedVisits)
                ? storedVisits.filter((visit) => Number.isFinite(visit) && visit >= yearStart)
                : [];

            if (!window.sessionStorage.getItem(visitorSessionKey)) {
                visits.push(now.getTime());
                window.localStorage.setItem(visitorStorageKey, JSON.stringify(visits));
                window.sessionStorage.setItem(visitorSessionKey, "true");
            }

            setVisitorCounts(countVisitsByPeriod(visits, now));
        } catch {
            setVisitorCounts({ day: 0, week: 0, month: 0, quarter: 0, year: 0 });
        }
    }, []);

    return (
        <>
            <footer className="footer">
                <div className="container-fluid px-lg-5">
                    <div className="row">
                        <div className="col-md-9 py-5">
                            <div className="row">
                                <div className="col-md-4 mb-md-0 mb-4">
                                    <h2 className="footer-heading">About us</h2>
                                    <p className="footer-about-description">Chief Government Chemist Laboratory was established in 1908 as a small laboratory under the Ministry of Health, in 1925 it was shifted to the Ministry of Agriculture in which its duties were related to researches on crops such as cloves, spices, fruits, soil analysis and livestock products especially milk and industrial products. Police cases and Forensic chemistry were later included among the activities performed by the laboratory. In 1994, the laboratory was shifted back to the Ministry of Health.</p>
                                    <ul className="ftco-footer-social p-0">
                                        <li className="ftco-animate"><Link to="#" data-toggle="tooltip" data-placement="top" title="Twitter"><span className="fa fa-twitter fa-brands fa-twitter"></span></Link></li>
                                        <li className="ftco-animate"><Link to="#" data-toggle="tooltip" data-placement="top" title="Facebook"><span className="fa fa-facebook fa-brands fa-facebook-f"></span></Link></li>
                                        <li className="ftco-animate"><Link to="#" data-toggle="tooltip" data-placement="top" title="Instagram"><span className="fa fa-instagram fa-brands fa-instagram"></span></Link></li>
                                    </ul>
                                </div>
                                <div className="col-md-8">
                                    <div className="row justify-content-center">
                                        <div className="col-md-12 col-lg-10">
                                            <div className="row">
                                                <div className="col-md-4 mb-md-0 mb-4">
                                                    <h2 className="footer-heading">Useful Sites</h2>
                                                    <ul className="list-unstyled">
                                                        <li><Link to="#" className="py-1 d-block">Ikulu Zanzibar</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">Ikulu Tanzania</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">Baraza la Wawakilshi</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">MOHZ</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">GCLA</Link></li>
                                                    </ul>
                                                </div>
                                                <div className="col-md-4 mb-md-0 mb-4">
                                                    <h2 className="footer-heading">Support</h2>
                                                    <ul className="list-unstyled">
                                                        <li><Link to="#" className="py-1 d-block">World Health Orgaziation</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">Swedish Chemical Agency</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">USD AIDS</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">SADCAS</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">COSTECH</Link></li>
                                                        <li><Link to="#" className="py-1 d-block">OPCW</Link></li>

                                                    </ul>
                                                </div>
                                                <div className="col-12 col-lg-4 mb-md-0 mb-4">
                                                    <h2 className="footer-heading">Visitors</h2>
                                                    <ul className="visitor-stats list-unstyled">
                                                        <li className="visitor-stat">
                                                            <span className="visitor-stat-label">Today</span>
                                                            <strong className="visitor-stat-value">{visitorCounts.day}</strong>
                                                        </li>
                                                        <li className="visitor-stat">
                                                            <span className="visitor-stat-label">This week</span>
                                                            <strong className="visitor-stat-value">{visitorCounts.week}</strong>
                                                        </li>
                                                        <li className="visitor-stat">
                                                            <span className="visitor-stat-label">This month</span>
                                                            <strong className="visitor-stat-value">{visitorCounts.month}</strong>
                                                        </li>
                                                        <li className="visitor-stat">
                                                            <span className="visitor-stat-label">This quarter</span>
                                                            <strong className="visitor-stat-value">{visitorCounts.quarter}</strong>
                                                        </li>
                                                        <li className="visitor-stat visitor-stat-year">
                                                            <span className="visitor-stat-label">This year</span>
                                                            <strong className="visitor-stat-value">{visitorCounts.year}</strong>
                                                        </li>
                                                    </ul>
                                                    <small className="visitor-stats-note">Recorded in this browser</small>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row mt-md-5">
                                <div className="col-md-12">
                                    <p className="copyright">
                                        Copyright &copy;<script>document.write(new Date().getFullYear());</script> All rights reserved | This Website is made with <i className="fa fa-heart" aria-hidden="true"></i> by <Link to="https://www.cgcla.go.tz" target="_blank">Cgcla.go.tz</Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-3 py-md-5 py-4 aside-stretch-right pl-lg-5">
                            <h2 className="footer-heading">Free consultation</h2>
                            <form action="#" className="form-consultation">
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="Your Name" />
                                </div>
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="Your Email" />
                                </div>
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="Subject" />
                                </div>
                                <div className="form-group">
                                    <textarea name="" id="" cols="30" rows="3" className="form-control" placeholder="Message"></textarea>
                                </div>
                                <div className="form-group">
                                    <button type="submit" className="form-control submit px-3">Send A Message</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </footer>




            <div
                id="ftco-loader" className="show fullscreen">
                <svg className="circular" width="48px" height="48px">

                    <circle
                        className="path-bg"
                        cx="24"
                        cy="24"
                        r="22"
                        fill="none"
                        strokeWidth="4"
                        stroke="#eeeeee"
                    />
                    <circle
                        className="path"
                        cx="24"
                        cy="24"
                        r="22"
                        fill="none"
                        strokeWidth="4"
                        strokeMiterlimit="10"
                        stroke="#F96D00"
                    />
                </svg>
            </div>
        </>
    );
}