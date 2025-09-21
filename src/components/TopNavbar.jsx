import React from "react";
import { useTheme } from "../providers/ThemeProvider.jsx";

export default function TopNavbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar bg-body-tertiary sticky-top border-bottom">
      <div className="container d-flex align-items-center justify-content-between">
        {/* Brand (logo + text) */}
        <a className="navbar-brand d-flex align-items-center gap-2" href="#">
          <span className="brand-logo">
            <i className="fa-solid fa-house-signal"></i>
          </span>
          <span className="fw-semibold">Nova Control</span>
        </a>

        {/* Only Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="theme-toggle btn btn-light btn-sm d-flex align-items-center gap-2"
          type="button"
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <>
              <i className="fa-solid fa-moon"></i>
              <span>Dark</span>
            </>
          ) : (
            <>
              <i className="fa-solid fa-sun text-light"></i>
              <span className="text-light">Light</span>
            </>
          )}
        </button>
      </div>
    </nav>
  );
}
