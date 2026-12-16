
import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../products";
import { useBag } from "../context/BagContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products[Number(id)];
  const { addToBag } = useBag();

  const [quantity, setQuantity] = useState(1);
  const [addedToBag, setAddedToBag] = useState(false);
  const [selectedImage, setSelectedImage] = useState(
    product?.images?.[0] || product?.image
  );
  const [activeTab, setActiveTab] = useState("description");

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-3xl text-[#172B4D]">Product Not Found</h1>
        <Link to="/" className="mt-5 underline text-[#172B4D]">
          Back to Home
        </Link>
      </div>
    );
  }

  const productImages = product.images?.length
    ? product.images
    : [product.image];

  const handleAddToBag = () => {
    addToBag({ ...product, id: Number(id) }, quantity);
    setAddedToBag(true);
  };

  const handleBuyNow = () => {
    addToBag({ ...product, id: Number(id) }, quantity);
    navigate("/bag");
    };

  const recommendedProducts = products
    .filter((item, index) => {
      return (
        index !== Number(id) &&
        item.category === product.category
      );
    })
    .slice(0, 4);

  return (
    <main className="bg-[#F8FAFC] min-h-screen">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8">
        <p className="text-sm text-gray-500">
          <Link to="/" className="hover:text-[#172B4D]">
            Home
          </Link>
          {" / "}
          {product.category}
          {" / "}
          <span className="text-[#172B4D]">{product.name}</span>
        </p>
      </div>

      {/* Product Main Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Product Gallery */}
          <div className="grid grid-cols-[65px_1fr] md:grid-cols-[85px_1fr] gap-4">

            <div className="flex flex-col gap-3">
              {productImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(img)}
                  className={`border p-1 transition ${
                    selectedImage === img
                      ? "border-[#172B4D]"
                      : "border-gray-200"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-16 md:h-20 object-contain"
                  />
                </button>
              ))}
            </div>

            <div className="bg-[#E8EEF4] min-h-[350px] md:min-h-[500px] flex items-center justify-center">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full max-h-[500px] object-contain"
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-xs tracking-[3px] uppercase text-[#172B4D]">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-medium text-[#172B4D] mt-4">
              {product.name}
            </h1>

            <p className="text-gray-500 text-sm mt-4">
              Discover this essential from the URVORA collection.
            </p>

            <div className="border-t border-b border-[#DCE4EC] py-6 mt-7">
              <p className="text-3xl font-semibold text-[#172B4D]">
                ₹{product.price}
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="text-sm font-medium text-[#172B4D] mb-3">
                Quantity
              </p>

              <div className="flex items-center border border-gray-300 w-fit">
                <button
                  onClick={() =>
                    setQuantity((previous) => Math.max(1, previous - 1))
                  }
                  className="px-5 py-3 hover:bg-[#E8EEF4]"
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span className="px-5 py-3 border-x border-gray-300">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((previous) => previous + 1)
                  }
                  className="px-5 py-3 hover:bg-[#E8EEF4]"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8">

              <button
                onClick={handleAddToBag}
                className="w-full bg-[#172B4D] text-white py-4
                hover:bg-[#263F66] active:scale-[0.98]
                transition-all duration-200 cursor-pointer"
              >
                {addedToBag ? "✓ ADDED TO BAG" : "ADD TO BAG"}
              </button>

              <button
                onClick={handleBuyNow}
                className="border border-[#172B4D] text-[#172B4D] py-4 text-sm tracking-widest hover:bg-[#E8EEF4] transition"
              >
                BUY NOW
              </button>

            </div>

            <p className="text-xs text-gray-500 mt-4">
              Secure shopping with URVORA.
            </p>

            {/* Shopping Benefits */}
            <div className="grid grid-cols-2 gap-3 mt-9">

              {[
                ["Free Delivery", "On eligible orders"],
                ["Easy Returns", "As per return policy"],
                ["Secure Shopping", "Secure checkout"],
                ["URVORA Care", "Here for your routine"],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="bg-[#E8EEF4] p-4"
                >
                  <p className="text-sm font-semibold text-[#172B4D]">
                    {title}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    {description}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* Product Information Tabs */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-[#DCE4EC]">

        <div className="flex flex-wrap gap-6 md:gap-10 border-b border-[#DCE4EC]">

          {[
            ["description", "Description"],
            ["highlights", "Highlights"],
            ["ingredients", "Ingredients"],
            ["usage", "How To Use"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`pb-4 text-sm ${
                activeTab === key
                  ? "text-[#172B4D] border-b-2 border-[#172B4D] font-semibold"
                  : "text-gray-500"
              }`}
            >
              {label}
            </button>
          ))}

        </div>

        <div className="py-8 text-gray-600 leading-7 min-h-28">

          {activeTab === "description" && (
            <p>
              {product.description ||
                `${product.name} is part of the URVORA ${product.category} collection. Detailed product information will be added soon.`}
            </p>
          )}

          {activeTab === "highlights" && (
            <ul className="list-disc pl-5 space-y-2">
                {(product.benefits || []).map((benefit, index) => (
                <li key={index}>{benefit}</li>
                ))}
            </ul>
          )}

          {activeTab === "ingredients" && (
            <p>
              {product.ingredients ||
                "Please refer to the product packaging for ingredient information."}
            </p>
          )}

          {activeTab === "usage" && (
            <p>
              {product.usage ||
                "Usage instructions will be updated soon. Please follow the product packaging instructions."}
            </p>
          )}

        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-[#DCE4EC]">

        <h2 className="text-2xl font-medium text-[#172B4D]">
          Customer Reviews
        </h2>

        {product.reviews?.length > 0 ? (
          <>
            <p className="text-xs text-gray-500 mt-2">
              Sample Reviews — demonstration content, not verified customer feedback.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-8">
              {product.reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white p-6 border border-[#DCE4EC]"
                >
                  <p className="font-medium text-[#172B4D]">
                    {review.name}
                  </p>

                  <p className="text-yellow-500 mt-2">
                    {"⭐".repeat(review.rating)}
                  </p>

                  <p className="text-gray-600 text-sm mt-3">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-gray-500 mt-5">
            No customer reviews available yet.
          </p>
        )}

      </section>

      {/* Recommended Products */}
      {recommendedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-[#DCE4EC]">

          <h2 className="text-2xl font-medium text-[#172B4D]">
            You May Also Like
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-8">

            {recommendedProducts.map((item) => {
              const itemId = products.indexOf(item);

              return (
                <Link
                  key={itemId}
                  to={`/product/${itemId}`}
                  onClick={() => window.scrollTo(0, 0)}
                  className="bg-white p-4 hover:shadow-md transition"
                >
                  <div className="bg-[#E8EEF4] h-40 md:h-56">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <p className="text-xs text-gray-500 mt-4">
                    {item.category}
                  </p>

                  <h3 className="text-sm font-medium text-[#172B4D] mt-2">
                    {item.name}
                  </h3>

                  <p className="font-semibold text-[#172B4D] mt-2">
                    ₹{item.price}
                  </p>
                </Link>
              );
            })}

          </div>
        </section>
      )}

    </main>
  );
}

export default ProductDetails;
