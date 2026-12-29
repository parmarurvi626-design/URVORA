
import { useState } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../context/BagContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const {
    bag,
    clearBag,
    coupon,
    subtotal,
    discount,
    deliveryCharges,
    totalAmount,
    markOrderPlaced,
  } = useBag();

  const { user } = useAuth();

  const [detailsSubmitted, setDetailsSubmitted] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [onlinePaymentType, setOnlinePaymentType] = useState("");
  const [upiId, setUpiId] = useState("");
  const [customerDetails, setCustomerDetails] = useState({});
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [orderError, setOrderError] = useState("");

  const handleContinue = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const details = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      address: formData.get("address"),
      pinCode: formData.get("pinCode"),
    };

    setCustomerDetails(details);
    setDetailsSubmitted(true);
    setOrderError("");
  };

  const handlePlaceOrder = async () => {
    if (paymentMethod === "ONLINE" && !onlinePaymentType) {
      alert("Please select an online payment option.");
      return;
    }

    if (
      paymentMethod === "ONLINE" &&
      onlinePaymentType === "UPI" &&
      !upiId.trim()
    ) {
      alert("Please enter your UPI ID.");
      return;
    }

    if (!user?.id) {
      alert("Please log in before placing your order.");
      return;
    }

    if (isPlacingOrder) return;

    setIsPlacingOrder(true);
    setOrderError("");

    const selectedPaymentMethod =
      paymentMethod === "COD"
        ? "Cash on Delivery"
        : onlinePaymentType === "UPI"
        ? `UPI ID (${upiId.trim()})`
        : onlinePaymentType;

    const shippingAddress = [
      customerDetails.fullName,
      customerDetails.phone,
      customerDetails.email,
      customerDetails.address,
      customerDetails.city,
      customerDetails.pinCode,
    ]
      .filter(Boolean)
      .join(", ");

    const orderData = {
      userId: user.id,
      items: bag.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image || "",
        quantity: Number(item.quantity || 1),
        price: Number(item.price),
      })),
      totalAmount: Number(totalAmount),
      shippingAddress,
      paymentMethod: selectedPaymentMethod,
      coupon: coupon || "",
      discount: Number(discount) || 0,
      deliveryCharges: Number(deliveryCharges) || 0,
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place your order.");
      }

      setOrderId(data.order?._id || "");

      markOrderPlaced({
        customer: customerDetails,
        paymentMethod: selectedPaymentMethod,
      });

      setOrderPlaced(true);
      clearBag();
    } catch (error) {
      console.error("Order placement error:", error);
      setOrderError(
        error.message || "Something went wrong. Please try again."
      );
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (orderPlaced) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6">
        <div className="bg-white p-10 text-center shadow-sm max-w-lg">
          <div className="text-5xl mb-5 text-[#476885]">✓</div>

          <h1 className="text-3xl font-semibold text-[#172B4D]">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-4">
            Thank you for shopping with URVORA.
            Your order has been saved successfully.
          </p>

          {orderId && (
            <p className="text-sm text-gray-500 mt-4">
              Order ID: <span className="font-semibold">{orderId}</span>
            </p>
          )}

          <p className="mt-5 text-sm text-[#476885]">
            Payment Method:{" "}
            <span className="font-semibold">
              {paymentMethod === "COD"
                ? "Cash on Delivery"
                : onlinePaymentType === "UPI"
                ? `UPI ID (${upiId})`
                : onlinePaymentType}
            </span>
          </p>

          {paymentMethod === "ONLINE" && (
            <p className="text-xs text-gray-500 mt-2">
              This is a demo selection. No actual online payment
              has been processed.
            </p>
          )}

          <Link
            to="/"
            className="inline-block mt-8 bg-[#172B4D] text-white px-8 py-3"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  if (bag.length === 0) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center px-6">
        <h2 className="text-2xl text-[#172B4D] font-semibold">
          Your bag is empty
        </h2>

        <Link
          to="/"
          className="mt-6 bg-[#172B4D] text-white px-8 py-3"
        >
          CONTINUE SHOPPING
        </Link>
      </main>
    );
  }

  const onlineOptions = [
    { value: "GPay", label: "Google Pay", icon: "G" },
    { value: "PhonePe", label: "PhonePe", icon: "P" },
    { value: "Paytm", label: "Paytm", icon: "₹" },
    { value: "UPI", label: "UPI ID", icon: "U" },
  ];

  return (
    <main className="min-h-screen bg-[#F8FAFC] px-6 md:px-16 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold text-[#172B4D]">
          Checkout
        </h1>

        <p className="text-gray-500 mt-2 mb-10">
          Complete your details to place your order.
        </p>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div className="bg-white p-6 md:p-10 shadow-sm">
            <h2 className="text-xl font-semibold text-[#172B4D] mb-6">
              Customer Details
            </h2>

            <form onSubmit={handleContinue}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your 10-digit phone number"
                    required
                    maxLength={10}
                    minLength={10}
                    pattern="[0-9]{10}"
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);
                    }}
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Enter your city"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm mb-2">
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    placeholder="Enter your complete delivery address"
                    rows="3"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    name="pinCode"
                    placeholder="Enter your PIN code"
                    required
                    maxLength={6}
                    minLength={6}
                    pattern="[0-9]{6}"
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 6);
                    }}
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 w-full bg-[#172B4D] text-white py-4 hover:bg-[#263F66] active:scale-[0.98] transition-all duration-200 cursor-pointer"
              >
                CONTINUE
              </button>

              {detailsSubmitted && (
                <>
                  <p className="text-green-700 text-sm mt-5">
                    ✓ Your delivery details have been submitted successfully!
                  </p>

                  <div className="mt-8">
                    <h2 className="text-xl font-semibold text-[#172B4D] mb-5">
                      Select Payment Method
                    </h2>

                    <div className="space-y-4">
                      <label
                        className={`flex items-center gap-4 border p-5 cursor-pointer transition-all ${
                          paymentMethod === "COD"
                            ? "border-[#172B4D] bg-[#F0F4F8]"
                            : "border-gray-200 hover:border-[#476885]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="COD"
                          checked={paymentMethod === "COD"}
                          onChange={() => setPaymentMethod("COD")}
                          className="accent-[#172B4D] w-4 h-4"
                        />

                        <div>
                          <p className="font-semibold text-[#172B4D]">
                            Cash on Delivery
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            Pay when your order arrives at your doorstep.
                          </p>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-4 border p-5 cursor-pointer transition-all ${
                          paymentMethod === "ONLINE"
                            ? "border-[#172B4D] bg-[#F0F4F8]"
                            : "border-gray-200 hover:border-[#476885]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="ONLINE"
                          checked={paymentMethod === "ONLINE"}
                          onChange={() => setPaymentMethod("ONLINE")}
                          className="accent-[#172B4D] w-4 h-4"
                        />

                        <div>
                          <p className="font-semibold text-[#172B4D]">
                            Online Payment
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            Pay using your preferred UPI app.
                          </p>
                        </div>
                      </label>
                    </div>

                    {paymentMethod === "ONLINE" && (
                      <div className="mt-6 border border-gray-200 p-5">
                        <h3 className="font-semibold text-[#172B4D] mb-4">
                          Choose Your Payment App
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                          {onlineOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() =>
                                setOnlinePaymentType(option.value)
                              }
                              className={`flex items-center gap-3 border p-4 text-left transition-all ${
                                onlinePaymentType === option.value
                                  ? "border-[#172B4D] bg-[#EEF3F7]"
                                  : "border-gray-200 hover:border-[#476885]"
                              }`}
                            >
                              <span className="w-9 h-9 rounded-full bg-[#EEF3F7] text-[#172B4D] flex items-center justify-center font-bold">
                                {option.icon}
                              </span>

                              <span className="text-sm font-medium text-[#172B4D]">
                                {option.label}
                              </span>

                              {onlinePaymentType === option.value && (
                                <span className="ml-auto text-[#476885]">
                                  ✓
                                </span>
                              )}
                            </button>
                          ))}
                        </div>

                        {onlinePaymentType === "UPI" && (
                          <div className="mt-5">
                            <label className="block text-sm font-medium text-[#172B4D] mb-2">
                              Enter your UPI ID
                            </label>

                            <input
                              type="text"
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                              placeholder="example@upi"
                              className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]"
                            />
                          </div>
                        )}

                        <p className="text-xs text-gray-500 mt-4">
                          Demo payment selection only. Real payments
                          require a payment gateway integration.
                        </p>
                      </div>
                    )}
                  </div>

                  {orderError && (
                    <p className="mt-5 text-sm text-red-600">
                      {orderError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handlePlaceOrder}
                    disabled={isPlacingOrder}
                    className="mt-8 w-full bg-[#172B4D] text-white py-4 hover:bg-[#263F66] active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isPlacingOrder ? "PLACING YOUR ORDER..." : "PLACE ORDER"}
                  </button>
                </>
              )}
            </form>
          </div>

          <div className="bg-white p-6 shadow-sm h-fit">
            <h2 className="text-xl font-semibold text-[#172B4D] mb-6">
              Order Summary
            </h2>

            <div className="space-y-5">
              {bag.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-[#172B4D]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-medium">
                    ₹{Number(item.price) * Number(item.quantity || 1)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-6 pt-5 space-y-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>

              {coupon && (
                <>
                  <div className="flex justify-between text-sm text-[#476885]">
                    <span>Coupon Applied</span>
                    <span className="font-semibold">{coupon}</span>
                  </div>

                  <div className="flex justify-between text-sm text-green-700">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                </>
              )}

              <div className="flex justify-between text-sm text-gray-600">
                <span>Delivery Charges</span>
                <span>
                  {deliveryCharges === 0 ? "FREE" : `₹${deliveryCharges}`}
                </span>
              </div>

              {bag.length > 2 && deliveryCharges > 0 && (
                <p className="text-xs text-green-700">
                  ✓ Reduced delivery charges applied on your order!
                </p>
              )}

              <div className="border-t border-gray-200 pt-5 flex justify-between font-semibold text-[#172B4D]">
                <span>Total Amount</span>
                <span className="text-xl">₹{totalAmount}</span>
              </div>
            </div>

            {coupon && discount > 0 && (
              <p className="mt-4 text-xs text-green-700">
                ✓ You saved ₹{discount} with your coupon!
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
