import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#0F1217] border-b-[0.5px] border-white/6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-white font-bold text-lg hidden sm:inline">
              Anida
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            <Link to="/" className="hover:text-orange-700 transition">
              HOME
            </Link>
            <Link
              to="/menu"
              className="hover:text-orange-700 transition"
            >
              MENU
            </Link>
            <Link to="/about" className="hover:text-orange-700 transition">
              ABOUT
            </Link>
            <Link to="/blog" className="hover:text-orange-700 transition">
              BLOG
            </Link>
            <Link to="/contact" className="hover:text-orange-700 transition">
              CONTACT US
            </Link>
          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-[#2A3A4A] rounded-lg transition">
              <i className="fas fa-user text-foreground text-lg"></i>
            </button>
            <button className="p-2 hover:bg-[#2A3A4A] rounded-lg transition">
              <i className="fas fa-shopping-cart text-foreground text-lg"></i>
            </button>
            <button className="hidden md:block bg-orange-700 text-white px-6 py-2 rounded font-semibold hover:bg-opacity-90 transition">
              SIGN IN
            </button>
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              <i
                className={`fas ${
                  isOpen ? "fa-times" : "fa-bars"
                } text-foreground text-xl`}
              ></i>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-orange-700 transition py-2"
            >
              HOME
            </Link>
            <Link
              to="/menu"
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-orange-700 transition py-2"
            >
              MENU
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-orange-700 transition py-2"
            >
              ABOUT
            </Link>
            <Link
              to="/blog"
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-orange-700 transition py-2"
            >
              BLOG
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-primary transition py-2"
            >
              CONTACT US
            </Link>
            <button className="bg-orange-700 text-white px-6 py-2 rounded font-semibold hover:bg-opacity-90 transition w-full">
              SIGN IN
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;
