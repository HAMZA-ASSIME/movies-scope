import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import '../styles/nav-header.css';

function NavHeader() {
    const [isHeroHidden, setIsHeroHidden] = useState(false);
    const location = useLocation(); // Get current route

    useEffect(() => {
        const handleScroll = () => {
            const heroSection = document.querySelector(".hero-section");
            if (heroSection) {
                const heroBottom = heroSection.getBoundingClientRect().bottom;
                setIsHeroHidden(heroBottom <= 0);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const isActive = (path) => location.pathname === path ? "active" : "";

    return (
        <>
            <div className={`nav-container ${isHeroHidden ? "scrolled" : ""}`}>
                <div className="container-fluid nav-background">
                    <div className="container">
                        <nav className="navbar navbar-expand-lg position-md-fixed">
                            <div className="container-fluid">
                                {/* Mobile logo */}
                                <Link className="navbar-brand d-md-none" to="/">
                                    <img src="./public/media/imgs/logo-removebg-preview.png" className="logo-img" alt="" />
                                </Link>

                                {/* Toggler button for offcanvas */}
                                <button
                                    className="navbar-toggler"
                                    type="button"
                                    data-bs-toggle="offcanvas"
                                    data-bs-target="#offcanvasNavbar"
                                    aria-controls="offcanvasNavbar"
                                >
                                    <span className="navbar-toggler-icon"></span>
                                </button>

                                {/* Offcanvas Menu */}
                                <div
                                    className="offcanvas offcanvas-end"
                                    tabIndex="-1"
                                    id="offcanvasNavbar"
                                    aria-labelledby="offcanvasNavbarLabel"
                                >
                                    <div className="offcanvas-header">
                                        <h5 className="offcanvas-title" id="offcanvasNavbarLabel">MOVIES SCOPE</h5>
                                        <button
                                            type="button"
                                            className="btn-close text-reset"
                                            data-bs-dismiss="offcanvas"
                                            aria-label="Close"
                                        ></button>
                                    </div>
                                    <div className="offcanvas-body">
                                        {/* Desktop logo */}
                                        <Link className="navbar-brand d-none d-md-flex" to="/">
                                            <img src="./public/media/imgs/logo-removebg-preview.png" className="logo-img" alt="" />
                                            <div className="logo-name">MOVIES SCOPE</div>
                                        </Link>

                                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                                            <li className="nav-item">
                                                <Link className={`nav-link ${isActive("/movies")}`} to="/movies">Filmes</Link>
                                            </li>
                                            <li className="nav-item">
                                                <Link className={`nav-link ${isActive("/qui-sommes-nous")}`} to="/qui-sommes-nous">À propos</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Slider */}
            <section className="hero-section">
                <div id="carouselExampleIndicators" className="carousel slide">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <img src="./public/media/imgs/zero.jpg" className="d-block w-100 img-slider" alt="" />
                        </div>
                        <div className="carousel-item">
                            <img src="./public/media/imgs/much-loved.jpg" className="d-block w-100 img-slider" alt="" />
                        </div>
                        <div className="carousel-item">
                            <img src="./public/media/imgs/film-horses-of-god.webp" className="d-block w-100 img-slider" alt="" />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </section>
        </>
    );
}

export default NavHeader;
