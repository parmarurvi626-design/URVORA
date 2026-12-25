
import { useState } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../context/BagContext";

function Bag() {
  const {
    bag,
    updateQuantity,
    removeFromBag,
    clearBag,
    coupon,
    applyCoupon,
    removeCoupon,
    subtotal,
    discount,
    totalAmount,
  } = useBag();

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState("");
  const [couponSuccess, setCouponSuccess] = useState(false);

  const handleApplyCoupon = () => {
    const result = applyCoupon(couponInput);

    setCouponMessage(result.message);
    setCouponSuccess(result.success);

    if (result.success) {
      setCouponInput("");
    }
  };

  const handleRemoveCoupon = () => {
    removeCoupon();
    setCouponMessage("Coupon removed.");
    setCouponSuccess(false);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 md:px-16 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-light text-[#172B4D]">
          Your Shopping Bag
        </h1>

        <p className="text-gray-500 mt-3">
          Review your selected essentials.
        </p>

        {bag.length === 0 ? (
          <div className="text-center py-24 bg-white mt-10">
            <h2 className="text-2xl text-[#172B4D]">
              Your bag is empty
            </h2>

            <p className="text-gray-500 mt-3">
              Discover something special from URVORA.
            </p>

            <Link
              to="/"
              className="inline-block mt-7 bg-[#172B4D] text-white px-8 py-4 text-sm tracking-widest"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_350px] gap-10 mt-10">
            <div className="space-y-5">
              {bag.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-5 flex flex-col sm:flex-row gap-6"
                >
                  <Link
                    to={`/product/${item.id ?? ""}`}
                    className="w-full sm:w-36 h-36 bg-[#E8EEF4] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </Link>

                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-gray-500">
                      {item.category}
                    </p>

                    <h2 className="text-lg font-medium text-[#172B4D] mt-2">
                      {item.name}
                    </h2>

                    <p className="text-lg font-semibold text-[#172B4D] mt-3">
                      ₹{item.price}
                    </p>

                    <div className="flex items-center gap-4 mt-5">
                      <div className="flex items-center border border-gray-300">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="px-3 py-2"
                        >
                          −
                        </button>

                        <span className="px-3 py-2 border-x border-gray-300">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="px-3 py-2"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromBag(item.id)}
                        className="text-sm text-red-500 underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <p className="font-semibold text-[#172B4D]">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-white p-7 h-fit">
              <h2 className="text-xl font-semibold text-[#172B4D]">
                Order Summary
              </h2>

              {/* Coupon Section */}
              <div className="mt-7 border border-[#E5EAF0] rounded-xl p-4">
                <h3 className="font-semibold text-[#172B4D]">
                  Have a coupon?
                </h3>

                <p className="text-xs text-gray-500 mt-1">
                  Apply your URVORA coupon and save more.
                </p>

                {coupon ? (
                  <div className="mt-4 rounded-lg bg-[#EDF5F0] p-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs text-green-700">
                          APPLIED COUPON
                        </p>
                        <p className="font-bold text-[#172B4D] mt-1">
                          {coupon}
                        </p>
                      </div>

                      <button
                        onClick={handleRemoveCoupon}
                        className="text-xs font-semibold text-red-500 underline"
                      >
                        REMOVE
                      </button>
                    </div>

                    {discount > 0 ? (
                      <p className="text-xs text-green-700 mt-2">
                        You are saving ₹{discount}!
                      </p>
                    ) : (
                      <p className="text-xs text-orange-600 mt-2">
                        Your bag no longer meets this coupon's requirements.
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="flex mt-4 gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) =>
                          setCouponInput(e.target.value.toUpperCase())
                        }
                        placeholder="Enter coupon code"
                        className="min-w-0 flex-1 border border-gray-300 rounded-lg px-3 py-3 text-sm outline-none focus:border-[#476885]"
                      />

                      <button
                        onClick={handleApplyCoupon}
                        className="bg-[#172B4D] text-white px-4 rounded-lg text-xs font-semibold hover:bg-[#263F66]"
                      >
                        APPLY
                      </button>
                    </div>
                  </>
                )}

                {couponMessage && (
                  <p
                    className={`mt-3 text-xs ${
                      couponSuccess || couponMessage === "Coupon removed."
                        ? "text-green-700"
                        : "text-red-500"
                    }`}
                  >
                    {couponMessage}
                  </p>
                )}
              </div>

              <div className="flex justify-between mt-7 text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {coupon && (
                <div className="flex justify-between mt-4 text-green-700">
                  <span>Coupon Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}

              <div className="flex justify-between mt-4 text-gray-600">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6 flex justify-between">
                <span className="font-semibold text-[#172B4D]">
                  Total
                </span>

                <span className="font-semibold text-xl text-[#172B4D]">
                  ₹{totalAmount}
                </span>
              </div>

              <button
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to remove all products?"
                    )
                  ) {
                    clearBag();
                    setCouponMessage("");
                  }
                }}
                className="w-full mt-5 border border-red-500 text-red-500 py-3 hover:bg-red-500 hover:text-white active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                REMOVE ALL
              </button>

              <Link
                to="/checkout"
                className="block w-full text-center bg-[#172B4D] text-white py-4 mt-6 hover:bg-[#263F66] transition"
              >
                PROCEED TO CHECKOUT
              </Link>

              <Link
                to="/"
                className="block text-center text-sm text-[#172B4D] underline mt-5"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Bag;
