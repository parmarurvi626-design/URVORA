
import { useState } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../context/BagContext";
import products from "../products";

function SearchBox({ mobile = false }) {
  const [search, setSearch] = useState("");

  const filteredProducts = search.trim()
    ? products
        .map((product, index) => ({ ...product, id: index }))
        .filter((product) =>
          product.name.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <div className={`relative ${mobile ? "w-full" : "w-56 lg:w-64"}`}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search products..."
        className="w-full border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-[#172B4D]"
      />

      {search.trim() !== "" && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg border border-gray-100 z-[60] max-h-80 overflow-y-auto">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                onClick={() => setSearch("")}
                className="flex items-center gap-3 p-3 hover:bg-[#F8FAFC] border-b border-gray-100"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 object-cover"
                />

                <div>
                  <p className="text-sm text-[#172B4D]">
                    {product.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    ₹{product.price}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <p className="p-4 text-sm text-gray-500">
              No products found.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function UserIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { bagCount } = useBag();

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full bg-[#172B4D] text-white text-center py-3 px-4 text-xs tracking-wide">
        A little luxury, just for you — discover your daily self-care essentials.
      </div>

      {/* Navigation Bar */}
      <nav className="w-full bg-white px-6 md:px-12 lg:px-16 py-5 flex items-center justify-between border-b border-gray-100 relative">

        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-2xl font-bold tracking-[4px] text-[#172B4D]">
            URVORA
          </h1>

          <p className="text-[8px] md:text-[9px] tracking-[2px] text-gray-500 mt-1">
            THE ART OF EVERYDAY SELF-CARE
          </p>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-700">
          <Link to="/" className="hover:text-[#172B4D] transition">
            Home
          </Link>

          <Link to="/#categories" className="hover:text-[#172B4D] transition">
            Categories
          </Link>

          <Link to="/#products" className="hover:text-[#172B4D] transition">
            Shop
          </Link>

          <Link to="/#about" className="hover:text-[#172B4D] transition">
            About
          </Link>

          <Link to="/#contact" className="hover:text-[#172B4D] transition">
            Contact
          </Link>
        </div>

        {/* Desktop Search */}
        <div className="hidden lg:block">
          <SearchBox />
        </div>

        {/* Login with Profile Icon */}
        <Link
          to="/login"
          className="hidden md:flex items-center gap-2 text-sm text-[#172B4D] hover:opacity-60 transition"
        >
          <UserIcon />
          <span>Login</span>
        </Link>

        {/* Desktop Bag */}
        <Link
          to="/bag"
          className="hidden md:block text-sm text-[#172B4D] hover:opacity-70 transition"
        >
          Bag ({bagCount})
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#172B4D] text-2xl"
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md z-50 flex flex-col px-6 py-5 gap-5 text-sm text-gray-700 md:hidden">

            <SearchBox mobile />

            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/#categories" onClick={() => setMenuOpen(false)}>
              Categories
            </Link>

            <Link to="/#products" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>

            <Link to="/#about" onClick={() => setMenuOpen(false)}>
              About
            </Link>

            <Link to="/#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>

            {/* Mobile Login */}
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <UserIcon />
              <span>Login</span>
            </Link>

            <Link to="/bag" onClick={() => setMenuOpen(false)}>
              Bag ({bagCount})
            </Link>

          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
