import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as z from "zod";

let userSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(10, "Username must be at most 10 characters"),
    password: z.string().min(6, "Password must be at least 6 characters")
})

const Login = () => {
    let [user, setUser] = useState({ username: "", password: "" })
    let [errors, setErrors] = useState({})
    let navigate = useNavigate()

    const handlechange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        let result = userSchema.safeParse(user)
        if (!result.success) {
            let newErrors = {}
            result.error.issues.forEach(err => newErrors[err.path[0]] = err.message)
            setErrors(() => newErrors)
            return;
        }
        setErrors({})
        try {
            let response = await axios.post('https://dummyjson.com/auth/login', user, { credentials: 'include' })
            localStorage.setItem("token", response.data.accessToken)
            console.log(response);
            setUser({ username: "", password: "" })
            toast.success("Login successful")
            setTimeout(() => {
                navigate("/")
            }, 2000)
        } catch (err) {
            console.log(err);
            toast.error("Login Failed")
        }
    }

    return (
        <>
            <div className="min-vh-100 d-flex align-items-center justify-content-center bg-gradient" 
                 style={{ 
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                 }}>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-6 col-lg-5 col-xl-4">
                            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
                                <div className="card-header bg-primary text-white text-center py-4 border-0">
                                    <div className="mb-3">
                                        <i className="bi bi-shield-lock-fill display-3"></i>
                                    </div>
                                    <h2 className="mb-0 fw-bold">Welcome Back</h2>
                                    <p className="mb-0 opacity-75">Please sign in to your account</p>
                                </div>
                                
                                <div className="card-body p-4">
                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-4">
                                            <label className="form-label fw-semibold text-dark">
                                                <i className="bi bi-person-fill me-2 text-primary"></i>
                                                Username
                                            </label>
                                            <input 
                                                type="text"
                                                className={`form-control form-control-lg rounded-pill border-2 ${errors.username ? 'border-danger' : 'border-light'}`}
                                                value={user.username} 
                                                onChange={handlechange} 
                                                name="username"
                                                placeholder="Enter your username"
                                            />
                                            {errors.username && (
                                                <div className="mt-2">
                                                    <small className="text-danger fw-semibold">
                                                        <i className="bi bi-exclamation-circle me-1"></i>
                                                        {errors.username}
                                                    </small>
                                                </div>
                                            )}
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label fw-semibold text-dark">
                                                <i className="bi bi-lock-fill me-2 text-primary"></i>
                                                Password
                                            </label>
                                            <input 
                                                type="password"
                                                className={`form-control form-control-lg rounded-pill border-2 ${errors.password ? 'border-danger' : 'border-light'}`}
                                                value={user.password} 
                                                onChange={handlechange}  
                                                name="password"
                                                placeholder="Enter your password"
                                            />
                                            {errors.password && (
                                                <div className="mt-2">
                                                    <small className="text-danger fw-semibold">
                                                        <i className="bi bi-exclamation-circle me-1"></i>
                                                        {errors.password}
                                                    </small>
                                                </div>
                                            )}
                                        </div>

                                        <div className="d-grid mb-3">
                                            <button type="submit" className="btn btn-primary btn-lg rounded-pill fw-semibold">
                                                <i className="bi bi-box-arrow-in-right me-2"></i>
                                                Sign In
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                <div className="card-footer bg-light text-center py-3 border-0">
                                    <small className="text-muted">
                                        <i className="bi bi-info-circle me-1"></i>
                                        Secure login with encrypted data
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
