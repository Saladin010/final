import React from "react";

const Card = ({ product, children }) => {
    return (
        <>
            <div className="col">
                <div className="card border-0 shadow-lg rounded-4 overflow-hidden h-100">
                    <div className="position-relative">
                        <img
                            src={product.image}
                            className="card-img-top"
                            alt={product.name}
                            height="250"
                        />
                        <div className="position-absolute top-0 start-0 p-3">
                            <span className="badge bg-warning text-dark rounded-pill px-3 py-2">
                                {product.category}
                            </span>
                        </div>
                        <div className="position-absolute top-0 end-0 p-3">
                            <span className="badge bg-success rounded-pill px-3 py-2 fs-6">
                                ${product.price}
                            </span>
                        </div>
                    </div>
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="card-title fw-bold text-dark mb-0">{product.name}</h5>
                            <span className="badge bg-info text-dark">{product.id}</span>
                        </div>
                        <p className="card-text text-muted mb-4">{product.body}</p>
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Card;