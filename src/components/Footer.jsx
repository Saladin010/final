import { NavLink } from "react-router";

const Footer = () => {
    return (
        <>
            <footer className="bg-dark text-white py-5 mt-auto">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-lg-4 col-md-6">
                            <h3 className="fw-bold mb-3">
                                <i className="bi bi-shop me-2 text-primary"></i>
                                ProductStore
                            </h3>
                            <p className="text-muted mb-4">
                                Your trusted destination for quality products and an exceptional shopping experience. Discover the best deals today!
                            </p>
                            <div className="d-flex gap-3">
                                <a href="https://facebook.com" className="btn btn-outline-light btn-sm rounded-circle" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-facebook"></i>
                                </a>
                                <a href="https://twitter.com" className="btn btn-outline-light btn-sm rounded-circle" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-twitter"></i>
                                </a>
                                <a href="https://instagram.com" className="btn btn-outline-light btn-sm rounded-circle" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-instagram"></i>
                                </a>
                                <a href="https://linkedin.com" className="btn btn-outline-light btn-sm rounded-circle" target="_blank" rel="noopener noreferrer">
                                    <i className="bi bi-linkedin"></i>
                                </a>
                            </div>
                        </div>

                        <div className="col-lg-2 col-md-6">
                            <h5 className="fw-bold text-primary mb-3">Quick Links</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <NavLink 
                                        to="/" 
                                        className={({ isActive }) => 
                                            `text-decoration-none text-light hover-primary ${isActive ? "fw-semibold text-primary" : ""}`
                                        }
                                    >
                                        <i className="bi bi-house me-2"></i>
                                        Home
                                    </NavLink>
                                </li>
                                <li className="mb-2">
                                    <NavLink 
                                        to="/products/new" 
                                        className={({ isActive }) => 
                                            `text-decoration-none text-light hover-primary ${isActive ? "fw-semibold text-primary" : ""}`
                                        }
                                    >
                                        <i className="bi bi-plus-circle me-2"></i>
                                        Add Product
                                    </NavLink>
                                </li>
                                {localStorage.getItem("token") ? (
                                    <li className="mb-2">
                                        <NavLink 
                                            to="/profile" 
                                            className={({ isActive }) => 
                                                `text-decoration-none text-light hover-primary ${isActive ? "fw-semibold text-primary" : ""}`
                                            }
                                        >
                                            <i className="bi bi-person-circle me-2"></i>
                                            Profile
                                        </NavLink>
                                    </li>
                                ) : (
                                    <li className="mb-2">
                                        <NavLink 
                                            to="/auth/login" 
                                            className={({ isActive }) => 
                                                `text-decoration-none text-light hover-primary ${isActive ? "fw-semibold text-primary" : ""}`
                                            }
                                        >
                                            <i className="bi bi-box-arrow-in-right me-2"></i>
                                            Login
                                        </NavLink>
                                    </li>
                                )}
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <h5 className="fw-bold text-primary mb-3">Contact Us</h5>
                            <ul className="list-unstyled">
                                <li className="mb-2">
                                    <i className="bi bi-geo-alt-fill me-2 text-success"></i>
                                    <span className="text-muted">123 Product Street, Store City, PC 12345</span>
                                </li>
                                <li className="mb-2">
                                    <i className="bi bi-telephone-fill me-2 text-success"></i>
                                    <a href="tel:+1234567890" className="text-decoration-none text-light hover-primary">
                                        +1 (234) 567-890
                                    </a>
                                </li>
                                <li className="mb-2">
                                    <i className="bi bi-envelope-fill me-2 text-success"></i>
                                    <a href="mailto:support@productstore.com" className="text-decoration-none text-light hover-primary">
                                        support@productstore.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <h5 className="fw-bold text-primary mb-3">Newsletter</h5>
                            <p className="text-muted mb-3">Subscribe to get the latest updates and offers!</p>
                            <form>
                                <div className="input-group">
                                    <input
                                        type="email"
                                        className="form-control rounded-pill-start border-2"
                                        placeholder="Enter your email"
                                        aria-label="Email for newsletter"
                                    />
                                    <button className="btn btn-primary rounded-pill-end" type="submit">
                                        <i className="bi bi-envelope-check me-2"></i>
                                        Subscribe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="row mt-5 pt-4 border-top border-secondary">
                        <div className="col-12 text-center">
                            <p className="text-muted mb-0">
                                &copy; {new Date().getFullYear()} ProductStore. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;