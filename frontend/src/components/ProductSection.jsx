
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBag } from "../context/BagContext";
import { useWishlist } from "../context/WishlistContext";
import products from "../products";

function ProductSection() {
  const { addToBag } = useBag();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const location = useLocation();

  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [addedProductId, setAddedProductId] = useState(null);

  const categories = [
    "All Products",
    "Skincare",
    "Body Care",
    "Hair Care",
    "Wellness",
  ];

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromURL = params.get("category");

    if (categories.includes(categoryFromURL)) {
      setSelectedCategory(categoryFromURL);
    } else {
      setSelectedCategory("All Products");
    }

    if (location.hash === "#products") {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [location.search, location.hash]);

  const flyToBag = (image) => {
    if (!image) return;

    const bagTarget = [
      ...document.querySelectorAll("[data-bag-target]"),
    ].find((element) => {
      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });

    if (!bagTarget) return;

    const imageRect = image.getBoundingClientRect();
    const bagRect = bagTarget.getBoundingClientRect();

    const flyingImage = document.createElement("img");
    flyingImage.src = image.src;

    Object.assign(flyingImage.style, {
      position: "fixed",
      top: `${imageRect.top}px`,
      left: `${imageRect.left}px`,
      width: `${imageRect.width}px`,
      height: `${imageRect.height}px`,
      objectFit: "contain",
      zIndex: "999999",
      pointerEvents: "none",
      transition: "all 800ms cubic-bezier(0.22, 1, 0.36, 1)",
      transform: "translate(0, 0) scale(1)",
      opacity: "1",
    });

    document.body.appendChild(flyingImage);
    flyingImage.getBoundingClientRect();

    const moveX =
      bagRect.left + bagRect.width / 2 -
      (imageRect.left + imageRect.width / 2);

    const moveY =
      bagRect.top + bagRect.height / 2 -
      (imageRect.top + imageRect.height / 2);

    requestAnimationFrame(() => {
      flyingImage.style.transform =
        `translate(${moveX}px, ${moveY}px) scale(0.12)`;

      flyingImage.style.opacity = "0.2";
    });

    setTimeout(() => {
      flyingImage.remove();

      bagTarget.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.2)" },
          { transform: "scale(1)" },
        ],
        { duration: 350 }
      );
    }, 850);
  };

  const handleAddToBag = (product, event) => {
    const productId = products.indexOf(product);

    const image = event.currentTarget
      .closest(".product-card")
      ?.querySelector(".product-image");

    flyToBag(image);

    addToBag({ ...product, id: productId });
    setAddedProductId(productId);

    setTimeout(() => {
      setAddedProductId((current) =>
        current === productId ? null : current
      );
    }, 1500);
  };

  const filteredProducts =
    selectedCategory === "All Products"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <section
      id="products"
      className="w-full py-24 px-5 md:px-10 lg:px-16 bg-[#F8FAFC] overflow-hidden"
    >
      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] text-gray-500 mb-3">
          OUR COLLECTION
        </p>

        <h2 className="text-3xl md:text-4xl font-light text-[#172B4D] tracking-tight">
          Everyday Essentials
        </h2>

        <p className="text-gray-500 mt-4">
          Discover your new self-care favourites.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-3 text-sm transition duration-300 border ${
              selectedCategory === category
                ? "bg-[#172B4D] text-white border-[#172B4D]"
                : "bg-white text-[#172B4D] border-gray-300 hover:bg-[#172B4D] hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 w-full min-w-0">
        {filteredProducts.map((product, index) => {
          const productId = products.indexOf(product);
          const wishlisted = isWishlisted(productId);

          return (
            <div
              key={`${product.name}-${index}`}
              className="product-card w-full min-w-0 bg-white p-4 md:p-5 shadow-sm hover:shadow-md transition duration-300 flex flex-col h-full"
            >
              {/* Product Image and Wishlist Heart */}
              <div className="relative w-full">
                <Link
                  to={`/product/${productId}`}
                  className="block w-full min-w-0"
                >
                  <div className="w-full h-64 bg-[#F8FAFC] flex items-center justify-center overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-image block w-full h-full object-contain"
                    />
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleWishlist(productId)}
                  aria-label={
                    wishlisted
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  title={
                    wishlisted
                      ? "Remove from wishlist"
                      : "Add to wishlist"
                  }
                  className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    fill={wishlisted ? "#E45B78" : "none"}
                    stroke={wishlisted ? "#E45B78" : "#172B4D"}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                  </svg>
                </button>
              </div>

              <Link
                to={`/product/${productId}`}
                className="block"
              >
                <p className="text-xs tracking-widest text-[#172B4D] uppercase mt-4">
                  {product.category}
                </p>

                <h3 className="mt-2 text-gray-800 font-medium leading-relaxed">
                  {product.name}
                </h3>
              </Link>

              <p className="text-sm text-gray-500 mt-2">
                {product.category} essential for your daily routine.
              </p>

              <p className="text-lg font-semibold text-[#172B4D] mt-auto pt-4">
                ₹{product.price}
              </p>

              <button
                onClick={(event) =>
                  handleAddToBag(product, event)
                }
                className="w-full bg-[#172B4D] text-white py-3 mt-3 shrink-0 hover:bg-[#263F66] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                {addedProductId === productId
                  ? "✓ ADDED TO BAG"
                  : "ADD TO BAG"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default ProductSection;
