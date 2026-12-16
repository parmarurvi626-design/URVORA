import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useBag } from "../context/BagContext";
import products from "../products";

function ProductSection() {
  const { addToBag } = useBag();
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

  const filteredProducts =
    selectedCategory === "All Products"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  return (
    <section
      id="products"
      className="py-24 px-8 md:px-16 bg-[#F8FAFC]"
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

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-3 text-sm transition duration-300 border ${
              selectedCategory === category
                ? "bg-[#172B4D] text-white border-[#172B4D]"
                : "bg-white text-[#172B4D] border-gray-300 hover:bg-[#172B4D] hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product, index) => (
          <div
            key={`${product.name}-${index}`}
            className="bg-white p-5 shadow-sm hover:shadow-md transition duration-300"
          >
            <Link to={`/product/${products.indexOf(product)}`}>
              <div className="h-64 bg-[#E8EEF4]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              <p className="text-xs tracking-widest text-[#172B4D] uppercase">
                {product.category}
              </p>

              <h3 className="mt-2 text-gray-800 font-medium">
                {product.name}
              </h3>
            </Link>

            <p className="text-sm text-gray-500 mt-2">
              {product.category} essential for your daily routine.
            </p>

            <p className="text-lg font-semibold text-[#172B4D] mt-3">
              ₹{product.price}
            </p>

            <button
              onClick={() => {
                const productId = products.indexOf(product);
                addToBag({ ...product, id: productId });
                setAddedProductId(productId);
              }}
              className="w-full bg-[#172B4D] text-white py-3 mt-3 hover:bg-[#263F66] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              {addedProductId === products.indexOf(product)
                ? "✓ ADDED TO BAG"
                : "ADD TO BAG"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSection;