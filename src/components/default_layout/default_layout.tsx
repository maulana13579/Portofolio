"use client";
import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "aos/dist/aos.css";
import Navbar from "../navbar/navbar";
import Footer from "../footer/footer";

interface DefaultLayoutProps {
    children: React.ReactNode;
}


export default function DefaultLayout({ children }: DefaultLayoutProps) {
return (
    <>
        <main>
            <Navbar />
            {children}
            <Footer />
        </main>
        <ToastContainer />
    </>
    );
}
