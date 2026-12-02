
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Transactions from "./pages/Transactions";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import CustomerDetails from "./pages/CustomerDetails";

const slides = [
    {
        tag: "BANKING MADE SIMPLE",
        title: "Bank smarter.\nLive better.",
        description:
            "Experience a better way to manage your money. Banking that moves at your speed.",
        cardTitle: "PREMIUM DEBIT",
        cardNumber: "••••  ••••  ••••  4829",
        balance: "₹ 1,25,000.00",
        accent: "blue",
        icon: "✦",
    },
    {
        tag: "INSTANT TRANSFERS",
        title: "Your money.\nYour control.",
        description:
            "Make deposits, transfer funds and track every transaction with ease.",
        cardTitle: "SMART PAYMENTS",
        cardNumber: "••••  ••••  ••••  7316",
        balance: "₹ 85,450.00",
        accent: "purple",
        icon: "↗",
    },
    {
        tag: "SECURITY FIRST",
        title: "Safe banking.\nEvery moment.",
        description:
            "Enjoy a secure and convenient banking experience designed around you.",
        cardTitle: "SECURE ACCOUNT",
        cardNumber: "••••  ••••  ••••  9021",
        balance: "PROTECTED",
        accent: "cyan",
        icon: "◇",
    },
];

function Home({ darkMode }) {
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length);
        }, 5000);

        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => {
        setActiveSlide((current) => (current + 1) % slides.length);
    };

    const previousSlide = () => {
        setActiveSlide(
            (current) => (current - 1 + slides.length) % slides.length
        );
    };

    const slide = slides[activeSlide];

    return (
        <div className={`bank-home ${darkMode ? "home-dark" : "home-light"}`}>
            <div className="hero-glow glow-one"></div>
            <div className="hero-glow glow-two"></div>

            <section className="bank-hero">
                <div className="hero-content">
                    <div className="hero-tag">
                        <span className="live-dot"></span>
                        {slide.tag}
                    </div>

                    <h1 key={activeSlide} className="hero-heading">
                        {slide.title.split("\n").map((line, index) => (
                            <span key={index}>
                                {index === 1 ? (
                                    <span className="gradient-text">{line}</span>
                                ) : (
                                    line
                                )}
                                <br />
                            </span>
                        ))}
                    </h1>

                    <p
                        key={`description-${activeSlide}`}
                        className="hero-description"
                    >
                        {slide.description}
                    </p>

                    <div className="hero-actions">
                        <Link to="/login" className="hero-primary-btn">
                            Get Started <span>→</span>
                        </Link>

                        <Link to="/register" className="hero-secondary-btn">
                            Create Account
                        </Link>
                    </div>

                    <div className="hero-trust">
                        <span>✦</span>
                        Simple banking. Smarter living.
                    </div>
                </div>

                <div className="slider-section">
                    <div
                        className={`card-scene card-${slide.accent}`}
                        key={activeSlide}
                    >
                        <div className="card-orbit orbit-one"></div>
                        <div className="card-orbit orbit-two"></div>

                        <div className="floating-card">
                            <div className="bank-card-top">
                                <span className="bank-card-logo">◈ BANK</span>
                                <span className="card-chip">▦</span>
                            </div>

                            <div className="card-middle">
                                <span className="card-small-label">
                                    AVAILABLE BALANCE
                                </span>
                                <h2>{slide.balance}</h2>
                            </div>

                            <div className="bank-card-bottom">
                                <div>
                                    <span className="card-small-label">
                                        CARD HOLDER
                                    </span>
                                    <p>YOUR NAME</p>
                                </div>

                                <div className="card-network">
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>

                            <div className="card-number">
                                {slide.cardNumber}
                            </div>

                            <div className="card-shine"></div>
                        </div>

                        <div className="floating-icon icon-top">
                            {slide.icon}
                        </div>

                        <div className="floating-icon icon-bottom">
                            <span>✓</span>
                            <div>
                                <strong>Secure Banking</strong>
                                <small>Protected experience</small>
                            </div>
                        </div>

                        <div className="floating-icon icon-side">
                            <span>↗</span>
                        </div>
                    </div>

                    <div className="slider-controls">
                        <button
                            onClick={previousSlide}
                            aria-label="Previous slide"
                            className="slider-arrow"
                        >
                            ←
                        </button>

                        <div className="slider-dots">
                            {slides.map((item, index) => (
                                <button
                                    key={item.tag}
                                    aria-label={`Go to slide ${index + 1}`}
                                    onClick={() => setActiveSlide(index)}
                                    className={
                                        activeSlide === index ? "active" : ""
                                    }
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextSlide}
                            aria-label="Next slide"
                            className="slider-arrow"
                        >
                            →
                        </button>
                    </div>

                    <p className="slide-counter">
                        0{activeSlide + 1} <span>/ 0{slides.length}</span>
                    </p>
                </div>
            </section>

            <section className="bank-features">
                <div className="feature-item">
                    <span className="feature-icon">↗</span>
                    <div>
                        <h5>Easy Transactions</h5>
                        <p>Manage your money easily</p>
                    </div>
                </div>

                <div className="feature-item">
                    <span className="feature-icon">◇</span>
                    <div>
                        <h5>Secure Banking</h5>
                        <p>Your security matters</p>
                    </div>
                </div>

                <div className="feature-item">
                    <span className="feature-icon">◷</span>
                    <div>
                        <h5>Anytime Access</h5>
                        <p>Bank whenever you need</p>
                    </div>
                </div>
            </section>

            <footer className="bank-footer">
                © 2026 Online Banking System. All rights reserved.
            </footer>
        </div>
    );
}

function AdminProtectedRoute({ children }) {
    const isAdminLoggedIn = sessionStorage.getItem("adminAuth");

    if (!isAdminLoggedIn) {
        return <Navigate to="/admin-login" replace />;
    }

    return children;
}

function App() {
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("bankTheme") === "dark";
    });

    useEffect(() => {
        localStorage.setItem("bankTheme", darkMode ? "dark" : "light");

        document.body.style.backgroundColor = darkMode
            ? "#101426"
            : "#f5f7ff";

        document.body.style.color = darkMode
            ? "#ffffff"
            : "#212529";
    }, [darkMode]);

    return (
        <BrowserRouter>
            <div
                className={`app-wrapper min-vh-100 ${
                    darkMode ? "app-dark" : "app-light"
                }`}
            >
                <nav className="navbar navbar-expand-lg navbar-dark bank-navbar px-4 py-3">
                    <Link className="navbar-brand fw-bold" to="/">
                        <span className="brand-symbol">◈</span> Online Banking
                    </Link>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#bankNavbar"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="bankNavbar">
                        <div className="ms-auto d-flex align-items-center flex-wrap gap-4 mt-3 mt-lg-0">
                            <Link className="bank-nav-link" to="/login">
                                Login
                            </Link>

                            <Link className="bank-nav-link" to="/register">
                                Register
                            </Link>

                            <Link className="bank-nav-link" to="/admin-login">
                                Admin Login
                            </Link>

                            <button
                                className="theme-toggle"
                                onClick={() => setDarkMode(!darkMode)}
                            >
                                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
                            </button>
                        </div>
                    </div>
                </nav>

                <main>
                    <Routes>
                        <Route
                            path="/"
                            element={<Home darkMode={darkMode} />}
                        />

                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/deposit" element={<Deposit />} />
                        <Route path="/withdraw" element={<Withdraw />} />
                        <Route
                            path="/transactions"
                            element={<Transactions />}
                        />
                        <Route
                            path="/admin"
                            element={
                               <AdminProtectedRoute>
                                   <Admin />
                               </AdminProtectedRoute>
                            }
                        />
                        <Route path="/admin-login" element={<AdminLogin />} />

                        <Route
                           path="/admin/customer/:accno"
                           element={
                               <AdminProtectedRoute>
                                  <CustomerDetails />
                               </AdminProtectedRoute>
                           }
                        />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
