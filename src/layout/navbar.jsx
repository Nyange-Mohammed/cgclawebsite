import { Link } from "react-router-dom";

export const Navbar = () => {
    return (
        <>
            <div className="wrap">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col">
                            <p className="mb-0 phone"> <Link to="#">Email:info@cgcla.go.tz</Link></p>
                        </div>

                        <div className="col d-flex justify-content-end">
                            <div className="social-media">
                                <p className="mb-0 d-flex">
                                    <Link to="#" className="d-flex align-items-center justify-content-center"><span className="fa fa-facebook fa-brands fa-facebook-f"><i className="sr-only">Facebook</i></span></Link>
                                    <Link to="#" className="d-flex align-items-center justify-content-center"><span className="fa fa-twitter fa-brands fa-twitter"><i className="sr-only">Twitter</i></span></Link>
                                    <Link to="#" className="d-flex align-items-center justify-content-center"><span className="fa fa-instagram fa-brands fa-instagram"><i className="sr-only">Instagram</i></span></Link>
                                    <Link to="#" className="d-flex align-items-center justify-content-center"><span className="fa fa-dribbble fa-brands fa-dribbble"><i className="sr-only">Dribbble</i></span></Link>
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
            <div className="container">
                <div className="row align-items-center bana py-3">
                    <div className="col-2 text-start znz-image">
                        <img src="/assets/images/logo/smz.png" alt="SMZ Logo" className="img-fluid logo-img" width={130} />
                    </div>
                    <div className="col-8 cgcla-name text-center">
                        <h1 className="mb-0">CHIEF GOVERNMENT CHEMIST LABORATORY AGENCY</h1>
                    </div>
                    <div className="col-2 cgcla-image text-end">
                        <img src="/assets/images/logo/logo2.jpeg" alt="CGCLA Logo" className="img-fluid logo-img" width={130} />
                    </div>
                </div>
            </div>

            <nav className="navbar navbar-expand-lg navbar-dark ftco_navbar bg-dark ftco-navbar-light" id="ftco-navbar">
                <div className="container-fluid px-md-5">
                    <Link className="navbar-brand" to="/">cgc<span>la</span></Link>
                    <form action="#" className="searchform order-sm-start order-lg-last">
                        <div className="form-group d-flex">
                            <input type="text" className="form-control pl-3" placeholder="Search" />
                            <button type="submit" placeholder="" className="form-control search"><span className="fa fa-search"></span></button>
                        </div>
                    </form>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#ftco-nav" aria-controls="ftco-nav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="fa fa-bars"></span> Menu
                    </button>
                    <div className="collapse navbar-collapse" id="ftco-nav">
                        <ul className="navbar-nav m-auto">
                            <li className="nav-item active">
                                <Link to="/" className="nav-link">Home</Link>
                            </li>

                            {/* About Us Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    About Us
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/about/background">Background and Introduction</Link>
                                    <Link className="dropdown-item" to="/about/mission-vision">Mission and Vision</Link>
                                    <Link className="dropdown-item" to="/about/advisory-body">Advisory Body</Link>
                                </div>
                            </li>

                            {/* Department Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    Department
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/department/administration-hr-planning">Department of Administration, HR, and Planning</Link>
                                    <Link className="dropdown-item" to="/department/chemical-environment">Department of Chemical and Environment</Link>
                                    <Link className="dropdown-item" to="/department/food-drugs">Department of Food and Drugs</Link>
                                    <Link className="dropdown-item" to="/department/forensic-science">Department of Forensic Science</Link>
                                    <Link className="dropdown-item" to="/department/quality-control">Department of Quality Control</Link>
                                    <Link className="dropdown-item" to="/department/public-relation">Public Relation Unit</Link>
                                    <Link className="dropdown-item" to="/department/legal-service">Legal Service Unit</Link>
                                    <Link className="dropdown-item" to="/department/procurement">Procurement Unit</Link>
                                    <Link className="dropdown-item" to="/department/accounting">Accounting Unit</Link>
                                    <Link className="dropdown-item" to="/department/ict">ICT Unit</Link>
                                    <Link className="dropdown-item" to="/department/internal-audit">Internal Audit Unit</Link>
                                    <Link className="dropdown-item" to="/department/pemba-branch">Pemba Branch Office</Link>
                                </div>
                            </li>

                            {/* Publication Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    Publication
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/publication/customer-services-charter">Customer Services Charter</Link>
                                    <Link className="dropdown-item" to="/publication/document-information">Document and Information</Link>
                                    <Link className="dropdown-item" to="/publication/research">Research</Link>
                                </div>
                            </li>

                            {/* Media Center Dropdown */}
                            <li className="nav-item dropdown">
                                <button type="button" className="nav-link dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                                    Media Center
                                </button>
                                <div className="dropdown-menu">
                                    <Link className="dropdown-item" to="/media-center/picture">Picture</Link>
                                    <Link className="dropdown-item" to="/media-center/video">Video</Link>
                                    <Link className="dropdown-item" to="/media-center/speech">Speech</Link>
                                </div>
                            </li>

                            <li className="nav-item">
                                <Link to="/contact" className="nav-link">Contact Us</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
            {/* <!-- END nav --> */}

        </>
    );
}