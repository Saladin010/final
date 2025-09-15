import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const Edit = () => {
    let [product, setProduct] = useState({
        id: new Date(),
        name: "",
        price: 0,
        body: "",
        image: "",
        category: ""
    });
    let navigate = useNavigate();
    let { id } = useParams();

    const handleChange = (e) => {
        setProduct({ ...product, [e.target.name]: e.target.value });
    };

    useEffect(() => {
        async function getData() {
            let { data } = await axios.get("http://localhost:3000/products/" + id);
            setProduct(() => data);
        }
        getData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.put("http://localhost:3000/products/" + id, product);
        toast.success("Product edited successfully");
        setTimeout(() => {
            navigate("/");
        }, 2000);
    };

    return (
        <>
            <div className="bg-light py-5 min-vh-100">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 col-xl-6">
                            <div className="text-center mb-5">
                                <h1 className="display-4 fw-bold text-primary mb-3">Edit Product</h1>
                                <div className="bg-primary mx-auto rounded-pill mb-4" style={{ width: "100px", height: "4px" }}></div>
                                <p className="lead text-muted">Update the details of your product</p>
                            </div>

                            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                                <div className="card-header bg-primary text-white text-center py-4 border-0">
                                    <i className="bi bi-pencil-fill display-4 mb-3"></i>
                                    <h3 className="mb-0">Product Information</h3>
                                </div>

                                <div className="card-body p-5">
                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-4">
                                            <div className="col-12">
                                                <label className="form-label fw-semibold text-dark">
                                                    <i className="bi bi-tag-fill me-2 text-primary"></i>
                                                    Product Name
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control form-control-lg rounded-pill border-2"
                                                    value={product.name}
                                                    onChange={handleChange}
                                                    name="name"
                                                    placeholder="Enter product name"
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold text-dark">
                                                    <i className="bi bi-currency-dollar me-2 text-warning"></i>
                                                    Price
                                                </label>
                                                <input
                                                    type="number"
                                                    className="form-control form-control-lg rounded-pill border-2"
                                                    value={product.price}
                                                    onChange={handleChange}
                                                    name="price"
                                                    placeholder="0.00"
                                                    required
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold text-dark">
                                                    <i className="bi bi-list-ul me-2 text-info"></i>
                                                    Category
                                                </label>
                                                <select
                                                    className="form-select form-select-lg rounded-pill border-2"
                                                    value={product.category}
                                                    onChange={handleChange}
                                                    name="category"
                                                    required
                                                >
                                                    <option value="">Select Category</option>
                                                    <option value="Sports">Sports</option>
                                                    <option value="Accessories">Accessories</option>
                                                    <option value="Electronics">Electronics</option>
                                                    <option value="Furniture">Furniture</option>
                                                    <option value="Fashion">Fashion</option>
                                                </select>
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label fw-semibold text-dark">
                                                    <i className="bi bi-image-fill me-2 text-success"></i>
                                                    Product Image URL
                                                </label>
                                                <input
                                                    type="url"
                                                    className="form-control form-control-lg rounded-pill border-2"
                                                    value={product.image}
                                                    onChange={handleChange}
                                                    name="image"
                                                    placeholder="https://example.com/image.jpg"
                                                    required
                                                />
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label fw-semibold text-dark">
                                                    <i className="bi bi-file-text-fill me-2 text-secondary"></i>
                                                    Description
                                                </label>
                                                <textarea
                                                    className="form-control border-2"
                                                    rows="4"
                                                    value={product.body}
                                                    onChange={handleChange}
                                                    name="body"
                                                    placeholder="Enter product description"
                                                    required
                                                ></textarea>
                                            </div>

                                            <div className="col-12">
                                                <div className="d-grid gap-3">
                                                    <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-semibold">
                                                        <i className="bi bi-check-circle me-2"></i>
                                                        Save Changes
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => navigate("/")}
                                                        className="btn btn-outline-secondary btn-lg rounded-pill"
                                                    >
                                                        <i className="bi bi-x-circle me-2"></i>
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Edit;