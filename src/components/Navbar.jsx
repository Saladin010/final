import React from "react";
import { NavLink } from 'react-router'

const Navbar = () => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
                <div className="container">
                    <NavLink className="navbar-brand fw-bold fs-3" to="/">
                        <i className="bi bi-shop me-2 text-primary"></i>
                        <span className="text-gradient">ProductStore</span>
                    </NavLink>

                    <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <div className="navbar-nav ms-auto">
                            <NavLink 
                                to='/' 
                                className={({ isActive }) => 
                                    `nav-link px-3 py-2 rounded-pill mx-1 fw-semibold transition ${
                                        isActive ? 'bg-primary text-white' : 'text-light hover-primary'
                                    }`
                                }
                            >
                                <i className="bi bi-house-fill me-2"></i>
                                Home
                            </NavLink>

                            {localStorage.getItem("token") && (
                                <NavLink 
                                    to='/profile' 
                                    className={({ isActive }) => 
                                        `nav-link px-3 py-2 rounded-pill mx-1 fw-semibold transition ${
                                            isActive ? 'bg-success text-white' : 'text-light hover-success'
                                        }`
                                    }
                                >
                                    <i className="bi bi-person-circle me-2"></i>
                                    Profile
                                </NavLink>
                            )}

                            {!localStorage.getItem("token") && (
                                <NavLink 
                                    to='/auth/login' 
                                    className={({ isActive }) => 
                                        `nav-link px-3 py-2 rounded-pill mx-1 fw-semibold transition ${
                                            isActive ? 'bg-warning text-dark' : 'text-light hover-warning'
                                        }`
                                    }
                                >
                                    <i className="bi bi-box-arrow-in-right me-2"></i>
                                    Login
                                </NavLink>
                            )}

                            {localStorage.getItem("token") && (
                                <button 
                                    className="nav-link px-3 py-2 rounded-pill mx-1 fw-semibold btn border-0 text-light hover-danger"
                                    onClick={() => {
                                        localStorage.removeItem("token");
                                        window.location.reload();
                                    }}
                                >
                                    <i className="bi bi-box-arrow-right me-2"></i>
                                    Logout
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar;
