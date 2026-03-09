import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex items-center justify-between h-24">
          {/* Brand Name */}
          <Link to="/">
            <h1 className="font-primary text-2xl uppercase tracking-[0.35em] text-black font-bold cursor-pointer">
              Prime Holiday
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-10">
            <Link
              to="/"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              Home
            </Link>

            <Link
              to="/tour"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              Tour
            </Link>
            <Link
              to="/gallery"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              Gallery
            </Link>

            <Link
              to="/blog"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              Blog
            </Link>

            <Link
              to="/about"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="font-primary text-md uppercase tracking-[0.30em] text-black/90 font-semibold hover:text-black transition"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile Menu */}
          <button className="text-black text-2xl md:hidden font-bold">
            ☰
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
