import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";
import Footer from "../components/Footer";

const Default = () => {
    return (
        <>
            <div className="d-flex flex-column min-vh-100 bg-light">
                <Navbar />
                <main className="flex-grow-1">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </>
    );
};

export default Default;