
import { useState } from "react";
import { Link } from "react-router-dom";
import { useBag } from "../context/BagContext";

function Checkout() {
  const { bag, clearBag } = useBag();
  const [detailsSubmitted, setDetailsSubmitted] = useState(false);

    const handleContinue = (e) => {
        e.preventDefault();
        setDetailsSubmitted(true);
    };

    const [orderPlaced, setOrderPlaced] = useState(false);

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setOrderPlaced(true);
        clearBag();
    };

  const totalAmount = bag.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (orderPlaced) {
  return (
    <main className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-6">
      <div className="bg-white p-10 text-center shadow-sm max-w-lg">
        <div className="text-5xl mb-5">✓</div>

        <h1 className="text-3xl font-semibold text-[#172B4D]">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4">
          Thank you for shopping with URVORA.
          Your demo order has been placed successfully.
        </p>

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

          {/* Customer Details */}
          <div className="bg-white p-6 md:p-10 shadow-sm">
            <h2 className="text-xl font-semibold text-[#172B4D] mb-6">
              Customer Details
            </h2>

            <form onSubmit={handleContinue}>
              <div className="grid md:grid-cols-2 gap-6">

                <div>
                  <label className="block text-sm mb-2">Full Name</label>
                  <input type="text" placeholder="Enter your full name"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

                <div>
                  <label className="block text-sm mb-2">Email Address</label>
                  <input type="email" placeholder="Enter your email"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

                <div>
                  <label className="block text-sm mb-2">Phone Number</label>
                  <input type="tel" placeholder="Enter your phone number"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

                <div>
                  <label className="block text-sm mb-2">City</label>
                  <input type="text" placeholder="Enter your city"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm mb-2">Delivery Address</label>
                  <textarea placeholder="Enter your complete delivery address"
                    rows="3"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

                <div>
                  <label className="block text-sm mb-2">PIN Code</label>
                  <input type="text" placeholder="Enter your PIN code"
                    required
                    className="w-full border border-gray-300 px-4 py-3 outline-none focus:border-[#172B4D]" />
                </div>

              </div>

              <button
                type="submit"
                className="mt-8 w-full bg-[#172B4D] text-white py-4
                hover:bg-[#263F66]
                active:scale-[0.98]
                transition-all duration-200
                cursor-pointer"
              >
                CONTINUE
             </button>

             {detailsSubmitted && (
                <p className="text-green-700 text-sm mt-4">
                    ✓ Your details have been submitted successfully!
                </p>
             )}

             {detailsSubmitted && (
                <button
                    type="button"
                    onClick={handlePlaceOrder}       
                    className="mt-4 w-full bg-[#172B4D] text-white py-4 hover:bg-[#263F66] active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                    PLACE ORDER
                </button>
             )}

            </form>
          </div>

          {/* Order Summary */}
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
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-6 pt-5">
              <div className="flex justify-between font-semibold text-[#172B4D]">
                <span>Total Amount</span>
                <span>₹{totalAmount}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}

export default Checkout;
