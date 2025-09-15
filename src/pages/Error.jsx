import React from "react";
import { useNavigate } from "react-router";

const Error = () => {
    const navigate = useNavigate();

    return (
        <>
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-6 col-xl-5 text-center">
                            <div className="card border-0 shadow-lg rounded-4 p-5">
                                <div className="mb-4">
                                    <i className="bi bi-exclamation-triangle-fill display-1 text-danger"></i>
                                </div>
                                <h1 className="display-4 fw-bold text-dark mb-3">Oops! Something Went Wrong</h1>
                                <p className="lead text-muted mb-4">The page you're looking for doesn't exist or an error occurred.</p>
                                <div className="d-grid gap-2">
                                    <button
                                        onClick={() => navigate("/")}
                                        className="btn btn-primary btn-lg rounded-pill fw-semibold"
                                    >
                                        <i className="bi bi-house-fill me-2"></i>
                                        Back to Home
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Error;