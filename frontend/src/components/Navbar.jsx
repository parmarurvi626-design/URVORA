
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useBag } from "../context/BagContext";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import products from "../products";

function SearchIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}

function OffersIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20.59 13.41 13.4 20.6a2 2 0 0 1-2.82 0L3.4 13.4a2 2 0 0 1 0-2.82l7.19-7.19A2 2 0 0 1 12 2.8h7.2a2 2 0 0 1 2 2v7.2a2 2 0 0 1-.61 1.41Z" />
      <circle cx="16.5" cy="7.5" r="1" />
      <path d="m8 15 6-6" />
      <path d="M8.5 9.5h.01M13.5 14.5h.01" />
    </svg>
  );
}

function SearchBox({ mobile = false }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filteredProducts = search.trim()
    ? products
        .map((product, index) => ({ ...product, id: index }))
        .filter((product) =>
          product.name.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 5)
    : [];

  return (
    <div className={`relative ${mobile ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Search products"
        aria-expanded={open}
        className="text-[#172B4D] hover:text-[#476885] transition duration-300 p-2"
      >
        <SearchIcon />
      </button>

      {open && (
        <div className={`absolute top-full mt-3 right-0 ${
          mobile ? "w-full" : "w-72"
        } bg-white p-3 rounded-lg shadow-xl border border-[#E5EBF1] z-[100]`}>
          <input
            autoFocus
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Discover something..."
            className="w-full bg-[#F8FAFC] border border-[#E5EBF1] rounded-full px-4 py-3 text-xs tracking-wide text-[#172B4D] outline-none focus:border-[#476885]"
          />

          {search.trim() !== "" && (
            <div className="mt-2 max-h-64 overflow-y-auto">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={() => {
                      setSearch("");
                      setOpen(false);
                    }}
                    className="flex items-center gap-3 p-3 hover:bg-[#F8FAFC] transition border-b border-gray-100 last:border-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-sm"
                    />
                    <div>
                      <p className="text-sm text-[#172B4D]">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#476885] mt-1">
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
      )}
    </div>
  );
}

function UserIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 8h14l1 13H4L5 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

function WishlistDropdown({ wishlist, toggleWishlist, open, setOpen }) {
  const wishlistProducts = wishlist
    .map((id) => ({
      ...products[id],
      id,
    }))
    .filter((product) => product.name);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`Wishlist, ${wishlist.length} items`}
        aria-expanded={open}
        className="relative text-[#172B4D] hover:text-[#476885] transition duration-300 p-2"
      >
        <HeartIcon />

        <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#172B4D] text-white text-[10px]">
          {wishlist.length}
        </span>
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-4 w-[320px] sm:w-[370px] max-w-[90vw] bg-white rounded-xl shadow-2xl border border-[#E8EDF2] z-[100] overflow-hidden">

          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8EDF2]">
            <div>
              <h3 className="text-[#172B4D] font-semibold tracking-wide">
                My Wishlist
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {wishlist.length} saved {wishlist.length === 1 ? "item" : "items"}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close wishlist"
              className="text-gray-400 hover:text-[#172B4D] text-xl"
            >
              ×
            </button>
          </div>

          {wishlistProducts.length > 0 ? (
            <div className="max-h-[380px] overflow-y-auto p-3">
              {wishlistProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-3 p-3 hover:bg-[#F8FAFC] rounded-lg transition"
                >
                  <Link
                    to={`/product/${product.id}`}
                    onClick={() => setOpen(false)}
                    className="shrink-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-contain bg-[#F8FAFC] rounded-md"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={() => setOpen(false)}
                      className="text-sm font-medium text-[#172B4D] hover:text-[#476885] line-clamp-2"
                    >
                      {product.name}
                    </Link>

                    <p className="text-sm text-[#476885] mt-1">
                      ₹{product.price}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="text-xs text-gray-400 hover:text-red-500 mt-2 underline underline-offset-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 px-5 text-center">
              <div className="flex justify-center mb-3 text-[#476885]">
                <HeartIcon />
              </div>

              <h4 className="text-[#172B4D] font-medium">
                Your wishlist is empty
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Save your favourite products and find them here.
              </p>

              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="mt-5 px-6 py-3 bg-[#172B4D] text-white text-xs tracking-widest hover:bg-[#263F66] transition"
              >
                EXPLORE PRODUCTS
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function scrollToTop() {
  document.documentElement.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });

  document.body.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);

  const { bagCount } = useBag();
  const { user } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();

  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const firstName = user?.name?.trim().split(/\s+/)[0];

  useEffect(() => {
    setWishlistOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const timer = setTimeout(() => {
        const section = document.getElementById(
          location.hash.substring(1)
        );

        section?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname === "/" && !location.hash) {
      requestAnimationFrame(() => {
        scrollToTop();
      });
    }
  }, [location.pathname, location.hash]);

  const handleHomeClick = (e) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname !== "/" || location.hash) {
      navigate("/", { replace: location.pathname === "/" });
    }

    requestAnimationFrame(() => {
      scrollToTop();
    });

    setTimeout(() => {
      scrollToTop();
    }, 150);
  };

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "Categories", to: "/#categories" },
    { name: "Shop", to: "/#products" },
    { name: "About", to: "/#about" },
    { name: "Contact", to: "/#contact" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl border-b border-[#E8EDF2] shadow-[0_3px_18px_rgba(23,43,77,0.04)]">

        <div className="px-5 md:px-10 lg:px-16 py-4 md:py-5 flex items-center justify-between gap-5">

          {/* Logo */}
          <Link
            to="/"
            onClick={handleHomeClick}
            className="shrink-0 group"
          >
            <h1 className="text-2xl md:text-3xl font-semibold tracking-[5px] text-[#172B4D] transition-all duration-300 group-hover:tracking-[6px]">
              URVORA
            </h1>
            <p className="text-[7px] md:text-[8px] tracking-[2.5px] text-[#476885] mt-1 text-center">
              THE ART OF EVERYDAY SELF-CARE
            </p>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9 text-[12px] tracking-[1px] text-[#40536B]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={
                  link.name === "Home"
                    ? handleHomeClick
                    : undefined
                }
                className="luxury-nav-link hover:text-[#172B4D] transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5">

            <SearchBox />

            <WishlistDropdown
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              open={wishlistOpen}
              setOpen={setWishlistOpen}
            />

            {/* Shopping Bag */}
            <Link
              to="/bag"
              aria-label="Shopping bag"
              data-bag-target
              className="relative text-[#172B4D] hover:text-[#476885] transition duration-300 p-2"
            >
              <BagIcon />
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#172B4D] text-white text-[10px]">
                {bagCount}
              </span>
            </Link>

            {/* Offers */}
            <Link
              to="/offers"
              aria-label="Offers and coupons"
              title="Offers & Coupons"
              className="text-[#172B4D] hover:text-[#476885] transition duration-300 p-2"
            >
              <OffersIcon />
            </Link>

            {/* Account */}
            <Link
              to={user ? "/settings" : "/login"}
              aria-label="Account"
              className="flex items-center gap-2 text-[#172B4D] hover:text-[#476885] transition duration-300 p-2"
            >
              <UserIcon />
              {user && (
                <span className="text-sm font-medium max-w-28 truncate">
                  {firstName}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#172B4D] p-2 hover:bg-[#F8FAFC] rounded-full transition"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-[#E8EDF2] shadow-xl px-6 py-7 flex flex-col gap-6 luxury-mobile-menu">

            <SearchBox mobile />

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                onClick={
                  link.name === "Home"
                    ? handleHomeClick
                    : closeMenu
                }
                className="text-sm tracking-[1.5px] text-[#172B4D] hover:text-[#476885] transition"
              >
                {link.name}
              </Link>
            ))}

            <div className="h-px bg-[#E8EDF2]" />

            <div className="flex items-center gap-7">

              {/* Mobile Wishlist */}
              <WishlistDropdown
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
                open={wishlistOpen}
                setOpen={setWishlistOpen}
              />

              {/* Mobile Bag */}
              <Link
                to="/bag"
                onClick={closeMenu}
                aria-label="Shopping bag"
                data-bag-target
                className="relative text-[#172B4D] hover:text-[#476885] transition"
              >
                <BagIcon />
                <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-[#172B4D] text-white text-[10px]">
                  {bagCount}
                </span>
              </Link>

              {/* Mobile Offers */}
              <Link
                to="/offers"
                onClick={closeMenu}
                aria-label="Offers and coupons"
                title="Offers & Coupons"
                className="text-[#172B4D] hover:text-[#476885] transition"
              >
                <OffersIcon />
              </Link>

              {/* Mobile Account */}
              <Link
                to={user ? "/settings" : "/login"}
                onClick={closeMenu}
                aria-label="Account"
                className="flex items-center gap-2 text-[#172B4D] hover:text-[#476885] transition"
              >
                <UserIcon />
                {user && (
                  <span className="text-sm font-medium max-w-28 truncate">
                    {firstName}
                  </span>
                )}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;
