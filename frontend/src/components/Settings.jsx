
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useBag } from "../context/BagContext";
import products from "../products";


// Load customer reviews
const loadCustomerReviews = () => {
  try {
    const savedReviews =
      JSON.parse(localStorage.getItem("urvora-customer-reviews")) || {};

    return Object.entries(savedReviews).flatMap(
      ([productId, reviews]) => {
        const product = products[Number(productId)];

        if (!product || !Array.isArray(reviews)) {
          return [];
        }

        return reviews.map((review, index) => ({
          ...review,
          product,
          productId: Number(productId),
          reviewId: `${productId}-${index}`,
        }));
      }
    );
  } catch {
    return [];
  }
};

const menuItems = [
  { id: "profile", label: "My Profile", icon: "user-round" },
  { id: "orders", label: "My Orders", icon: "package" },
  { id: "addresses", label: "My Addresses", icon: "map-pin" },
  { id: "wishlist", label: "My Wishlist", icon: "heart" },
  { id: "reviews", label: "My Reviews", icon: "star" },
  { id: "faq", label: "Help & FAQs", icon: "help-circle" },
  { id: "security", label: "Account Settings", icon: "settings" },
];

function Settings() {
  const { user, logout } = useAuth();
  const { wishlist, toggleWishlist } = useWishlist();
  const { getOrders } = useBag();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("profile");
  const [openFaq, setOpenFaq] = useState(null);

  // Load customer orders
  const [orders, setOrders] = useState(() => getOrders());

  const faqItems = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our products, add your favourites to your bag, and complete checkout using your preferred payment method.",
    },
    {
      question: "What payment methods are available?",
      answer:
        "URVORA offers Cash on Delivery and online payment selections including Google Pay, PhonePe, Paytm and UPI ID. Online payment selections are currently demo options.",
    },
    {
      question: "How are delivery charges calculated?",
      answer:
        "Delivery charges depend on product prices and the number of different products in your order. Orders containing more than four different products receive free delivery.",
    },
    {
      question: "Can I save multiple delivery addresses?",
      answer:
        "Yes! Visit My Addresses to add, edit, delete or select your default delivery address.",
    },
    {
      question: "How can I manage my wishlist?",
      answer:
        "Visit My Wishlist to view your saved products or remove products you no longer want.",
    },
    {
      question: "How can I delete a product review?",
      answer:
        "Visit My Reviews and select Delete Review below the review you want to remove.",
    },
    {
      question: "How can I contact URVORA?",
      answer:
        "You can use the Contact section on our website to reach out to the URVORA team.",
    },
  ];

  const wishlistProducts = wishlist
    .map((id) => ({
      ...products[id],
      id,
    }))
    .filter((product) => product.name);

  // Customer reviews
  const [customerReviews, setCustomerReviews] = useState(
    loadCustomerReviews
  );

  // Delete customer review
  const handleDeleteReview = (review) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) return;

    try {
      const savedReviews =
        JSON.parse(
          localStorage.getItem("urvora-customer-reviews")
        ) || {};

      const productId = String(review.productId);
      const reviewIndex = Number(
        review.reviewId.split("-").pop()
      );

      if (!Array.isArray(savedReviews[productId])) return;

      savedReviews[productId] = savedReviews[productId].filter(
        (_, index) => index !== reviewIndex
      );

      if (savedReviews[productId].length === 0) {
        delete savedReviews[productId];
      }

      localStorage.setItem(
        "urvora-customer-reviews",
        JSON.stringify(savedReviews)
      );

      setCustomerReviews(loadCustomerReviews());

      alert("Your review has been deleted.");
    } catch {
      alert("Unable to delete your review. Please try again.");
    }
  };

  const storageKey = `urvoraAddresses_${user?.email || "guest"}`;

  const [addresses, setAddresses] = useState(() => {
    try {
      const savedAddresses = localStorage.getItem(storageKey);
      return savedAddresses ? JSON.parse(savedAddresses) : [];
    } catch {
      return [];
    }
  });

  const emptyAddress = {
    type: "Home",
    name: user?.name || "",
    phone: "",
    house: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  };

  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const activeItem = menuItems.find(
    (item) => item.id === activeSection
  );

  const defaultAddress = addresses.find(
    (address) => address.isDefault
  );

  const saveAddresses = (updatedAddresses) => {
    setAddresses(updatedAddresses);
    localStorage.setItem(storageKey, JSON.stringify(updatedAddresses));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSaveAddress = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(addressForm.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    let updatedAddresses;

    if (editingAddressId) {
      updatedAddresses = addresses.map((address) =>
        address.id === editingAddressId
          ? {
              ...addressForm,
              id: editingAddressId,
              isDefault: address.isDefault,
            }
          : address
      );
    } else {
      const newAddress = {
        ...addressForm,
        id: Date.now(),
        isDefault: addresses.length === 0,
      };

      updatedAddresses = [...addresses, newAddress];
    }

    saveAddresses(updatedAddresses);
    setAddressForm(emptyAddress);
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  const handleEditAddress = (address) => {
    setAddressForm({
      type: address.type,
      name: address.name,
      phone: address.phone,
      house: address.house,
      street: address.street,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });

    setEditingAddressId(address.id);
    setShowAddressForm(true);
  };

  const handleDeleteAddress = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmDelete) return;

    let updatedAddresses = addresses.filter(
      (address) => address.id !== id
    );

    if (
      updatedAddresses.length > 0 &&
      !updatedAddresses.some((address) => address.isDefault)
    ) {
      updatedAddresses[0] = {
        ...updatedAddresses[0],
        isDefault: true,
      };
    }

    saveAddresses(updatedAddresses);
  };

  const handleDefaultAddress = (id) => {
    const updatedAddresses = addresses.map((address) => ({
      ...address,
      isDefault: address.id === id,
    }));

    saveAddresses(updatedAddresses);
  };

  const handleCancelAddress = () => {
    setAddressForm(emptyAddress);
    setEditingAddressId(null);
    setShowAddressForm(false);
  };

  return (
    <section className="min-h-screen bg-[#F8FAFC]">

      {/* Top Heading */}
      <div className="px-5 md:px-12 lg:px-20 pt-10 pb-7">
        <p className="text-[10px] tracking-[4px] text-[#476885] uppercase mb-3">
          Your URVORA Experience
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#172B4D]">
          My Account
        </h1>
      </div>

      {/* Welcome Banner */}
      <div className="mx-5 md:mx-12 lg:mx-20 mb-9">
        <div className="relative overflow-hidden rounded-sm bg-gradient-to-r from-[#172B4D] via-[#263F60] to-[#476885] px-7 py-12 md:px-14 md:py-16">

          <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -right-10 -top-16 w-60 h-60 rounded-full border border-white/10" />
          <div className="absolute right-16 -bottom-32 w-72 h-72 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-xl">
            <p className="text-[10px] md:text-xs tracking-[4px] text-white/65 uppercase mb-5">
              A little space for yourself
            </p>

            <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight">
              Hello, {user?.name?.split(" ")[0] || "Beautiful"}.
            </h2>

            <p className="text-sm md:text-base text-white/75 mt-4 leading-7">
              Your personal space, thoughtfully designed for you.
            </p>

            <div className="w-20 h-px bg-white/60 mt-7" />
          </div>

          <div className="absolute right-10 bottom-8 hidden md:block text-white/20">
            <span className="text-3xl">🌸</span>
          </div>
        </div>
      </div>

      {/* Main Account Area */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-12 lg:px-20 pb-14">

        <div className="grid grid-cols-1 md:grid-cols-[290px_1fr] gap-7 lg:gap-8">

          {/* Left Navigation */}
          <aside className="bg-white border border-[#E3EAF0] rounded-sm overflow-hidden h-fit">

            <div className="bg-[#172B4D] text-white px-6 py-8 text-center">

              <div className="w-16 h-16 rounded-full bg-white/15 border border-white/30 mx-auto flex items-center justify-center mb-4">
                <span className="text-2xl">✧</span>
              </div>

              <p className="text-xs text-white/65 tracking-wide">
                Welcome back,
              </p>

              <h3 className="text-xl font-serif mt-2">
                {user?.name || "URVORA User"}
              </h3>

              <p className="text-xs text-white/65 mt-2 break-all">
                {user?.email || ""}
              </p>
            </div>

            <div className="p-4 md:p-5">

              <p className="text-[10px] tracking-[3px] text-[#476885] uppercase px-3 pt-2 pb-4">
                Account Menu
              </p>

              <div className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);

                      if (item.id === "orders") {
                        setOrders(getOrders());
                      }
                    }}
                    className={`group w-full flex items-center gap-3 px-3 py-3.5 text-sm transition-all duration-300 border-l-[3px] ${
                      activeSection === item.id
                        ? "bg-[#EAF0F5] text-[#172B4D] border-[#476885] font-semibold"
                        : "text-gray-600 border-transparent hover:bg-[#F8FAFC] hover:text-[#172B4D]"
                    }`}
                  >
                    {(() => {
                      const icons = {
                        "user-round": "👤",
                        package: "📦",
                        "map-pin": "📍",
                        heart: "♡",
                        star: "☆",
                        "help-circle": "?",
                        settings: "⚙",
                      };

                     const Icon = icons[item.icon] || UserRound;

                    return <span className="text-2xl">{icons[item.icon]}</span>;
                  })()}

                    <span className="flex-1 text-left">
                      {item.label}
                    </span>

                    {item.id === "wishlist" && wishlist.length > 0 && (
                      <span className="text-[10px] bg-[#EAF0F5] text-[#172B4D] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                        {wishlist.length}
                      </span>
                    )}

                    {item.id === "reviews" && customerReviews.length > 0 && (
                      <span className="text-[10px] bg-[#EAF0F5] text-[#172B4D] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                        {customerReviews.length}
                      </span>
                    )}

                    {item.id === "orders" && orders.length > 0 && (
                      <span className="text-[10px] bg-[#EAF0F5] text-[#172B4D] rounded-full min-w-5 h-5 flex items-center justify-center px-1">
                        {orders.length}
                      </span>
                    )}

                    <span
                      className={`text-xl ${
                        activeSection === item.id ? "text-[#172B4D]" : "text-gray-400"
                      }`}
                    >
                      ›
                    </span>
                  </button>
                ))}
              </div>

              <div className="border-t border-[#E5EBF1] mt-5 pt-4">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-3 text-sm text-gray-600 hover:text-red-500 hover:bg-red-50 transition"
                >
                  <span className="text-xl text-gray-400">›</span>
                  Sign Out
                </button>
              </div>
            </div>
          </aside>

          {/* Right Content */}
          <main className="bg-white border border-[#E3EAF0] rounded-sm p-6 md:p-9 lg:p-10 min-h-[480px]">

            <div className="pb-6 border-b border-[#E8EDF2] mb-8">

              <p className="text-[10px] tracking-[3px] text-[#476885] uppercase mb-3">
                Your Personal Space
              </p>

              <h2 className="text-3xl md:text-4xl font-serif text-[#172B4D]">
                {activeItem?.label}
              </h2>

              <p className="text-sm text-gray-500 mt-3">
                {activeSection === "profile"
                  ? "Your personal information associated with your URVORA account."
                  : activeSection === "faq"
                  ? "We're here to help with your URVORA experience."
                  : `Manage your ${activeItem?.label.toLowerCase()} at URVORA.`}
              </p>
            </div>

            {/* My Profile */}
            {activeSection === "profile" && (
              <div>

                <div className="border border-[#E8EDF2] p-5 md:p-7">

                  <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-7">

                    <div className="flex flex-col items-center justify-center sm:border-r border-[#E5EBF1] sm:pr-6">

                      <div className="w-28 h-28 rounded-full bg-[#EAF0F5] flex items-center justify-center text-[#476885]">
                        <icon name="user-round" size="3xl" />
                      </div>

                      <p className="text-xs text-[#476885] mt-4">
                        URVORA Member
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 py-2">

                      <div>
                        <p className="text-[10px] tracking-[2px] text-[#476885] uppercase mb-3">
                          Full Name
                        </p>
                        <p className="text-base font-serif text-[#172B4D]">
                          {user?.name || "Not available"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] tracking-[2px] text-[#476885] uppercase mb-3">
                          Mobile Number
                        </p>
                        <p className="text-sm text-gray-500">
                          {defaultAddress?.phone || "Not added yet"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] tracking-[2px] text-[#476885] uppercase mb-3">
                          Email Address
                        </p>
                        <p className="text-sm text-[#172B4D] break-all">
                          {user?.email || "Not available"}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] tracking-[2px] text-[#476885] uppercase mb-3">
                          Delivery Address
                        </p>
                        <p className="text-sm text-gray-500 leading-6">
                          {defaultAddress
                            ? `${defaultAddress.house}, ${defaultAddress.street}, ${defaultAddress.city}, ${defaultAddress.state} - ${defaultAddress.pincode}`
                            : "Not added yet"}
                        </p>
                      </div>

                    </div>
                  </div>
                </div>

                <div className="mt-7 bg-[#EAF0F5] px-5 py-5 md:px-7 flex items-start gap-4">

                  <div className="text-[#476885] mt-1">
                    <icon name="sparkles" size="xl" />
                  </div>

                  <p className="text-xs md:text-sm text-[#172B4D] leading-6">
                    Your profile displays the information saved with your
                    account and your default delivery address. You can manage
                    your saved addresses from the My Addresses section.
                  </p>
                </div>

              </div>
            )}

            {/* My Orders */}
            {activeSection === "orders" && (
              <div>
                <div className="mb-7">
                  <h3 className="text-xl font-serif text-[#172B4D]">
                    Your Shopping Journey
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {orders.length} {orders.length === 1 ? "order" : "orders"} placed
                    with URVORA.
                  </p>
                </div>

                {orders.length > 0 ? (
                  <div className="space-y-6">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-[#E3EAF0] p-5 md:p-6"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8EDF2] pb-4">
                          <div>
                            <p className="text-[10px] tracking-widest text-[#476885] uppercase">
                              Order ID
                            </p>

                            <p className="text-sm font-semibold text-[#172B4D] mt-1">
                              {order.id}
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                              {order.date
                                ? new Date(order.date).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "numeric",
                                      month: "long",
                                      year: "numeric",
                                    }
                                  )
                                : "Date unavailable"}
                            </p>
                          </div>

                          <span className="text-xs bg-[#EAF0F5] text-[#172B4D] px-4 py-2 w-fit">
                            {order.status || "Order Placed"}
                          </span>
                        </div>

                        <div className="py-5 space-y-4">
                          {(order.items || []).map((item, index) => (
                            <div
                              key={`${item.id}-${index}`}
                              className="flex items-center gap-4"
                            >
                              <div className="w-16 h-16 bg-[#F8FAFC] flex-shrink-0">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-contain"
                                />
                              </div>

                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-[#172B4D] font-medium">
                                  {item.name}
                                </p>

                                <p className="text-xs text-gray-500 mt-1">
                                  Quantity: {item.quantity || 1}
                                </p>
                              </div>

                              <p className="text-sm font-medium text-[#172B4D]">
                                ₹
                                {Number(item.price) *
                                  Number(item.quantity || 1)}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-[#E8EDF2] pt-4 space-y-2">
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Subtotal</span>
                            <span>₹{order.subtotal ?? 0}</span>
                          </div>

                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Discount</span>
                            <span>- ₹{order.discount || 0}</span>
                          </div>

                          <div className="flex justify-between text-xs text-gray-500">
                            <span>Delivery Charges</span>
                            <span>₹{order.deliveryCharges || 0}</span>
                          </div>

                          <div className="flex justify-between text-sm font-semibold text-[#172B4D] pt-2">
                            <span>Total Payable</span>
                            <span>₹{order.totalAmount ?? 0}</span>
                          </div>

                          {order.paymentMethod && (
                            <div className="flex justify-between text-xs text-gray-500 pt-2">
                              <span>Payment Method</span>
                              <span>{order.paymentMethod}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 border border-dashed border-[#DCE4EC]">
                    <icon name="package" size="3xl" color="#476885" />

                    <h3 className="text-2xl font-serif text-[#172B4D] mt-5">
                      No Orders Yet
                    </h3>

                    <p className="text-sm text-gray-500 mt-3 max-w-sm mx-auto leading-6">
                      Your purchases will appear here once you place your
                      first order. Thank you for choosing URVORA.
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate("/#products")}
                      className="mt-6 bg-[#172B4D] text-white px-7 py-3 text-xs tracking-widest hover:bg-[#476885] transition"
                    >
                      EXPLORE PRODUCTS
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* My Addresses */}
            {activeSection === "addresses" && (
              <div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                  <div>
                    <h3 className="text-xl font-serif text-[#172B4D]">
                      Your Saved Places
                    </h3>
                    <p className="text-xs text-gray-500 mt-2">
                      Manage your delivery addresses with ease.
                    </p>
                  </div>

                  {!showAddressForm && (
                    <button
                      onClick={() => {
                        setAddressForm(emptyAddress);
                        setEditingAddressId(null);
                        setShowAddressForm(true);
                      }}
                      className="flex items-center justify-center gap-2 bg-[#172B4D] text-white px-6 py-3 text-xs tracking-wider hover:bg-[#476885] transition"
                    >
                      <icon name="plus" size="sm" />
                      ADD NEW ADDRESS
                    </button>
                  )}
                </div>

                {showAddressForm && (
                  <form
                    onSubmit={handleSaveAddress}
                    className="border border-[#E3EAF0] p-5 md:p-7 mb-8"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-serif text-[#172B4D]">
                        {editingAddressId ? "Edit Address" : "Add New Address"}
                      </h3>

                      <button
                        type="button"
                        onClick={handleCancelAddress}
                        className="text-gray-400 hover:text-red-500"
                      >
                        <icon name="x" size="lg" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.name}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              name: e.target.value,
                            })
                          }
                          placeholder="Enter your full name"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          minLength={10}
                          pattern="[0-9]{10}"
                          inputMode="numeric"
                          value={addressForm.phone}
                          onChange={(e) => {
                            const value = e.target.value;

                            setAddressForm({
                              ...addressForm,
                              phone: value.replace(/\D/g, "").slice(0, 10),
                            });
                          }}
                          placeholder="Enter 10-digit mobile number"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                        <p className="text-[11px] text-gray-400 mt-1">
                          Enter exactly 10 digits.
                        </p>
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          House / Flat Number *
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.house}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              house: e.target.value,
                            })
                          }
                          placeholder="House / Flat number"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          Street / Area *
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.street}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              street: e.target.value,
                            })
                          }
                          placeholder="Street / Area"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              city: e.target.value,
                            })
                          }
                          placeholder="City"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          State *
                        </label>
                        <input
                          type="text"
                          required
                          value={addressForm.state}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              state: e.target.value,
                            })
                          }
                          placeholder="State"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          PIN Code *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={6}
                          pattern="[0-9]{6}"
                          inputMode="numeric"
                          value={addressForm.pincode}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              pincode: e.target.value
                                .replace(/\D/g, "")
                                .slice(0, 6),
                            })
                          }
                          placeholder="6-digit PIN code"
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#476885] mb-2">
                          Address Type
                        </label>
                        <select
                          value={addressForm.type}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              type: e.target.value,
                            })
                          }
                          className="w-full border border-[#DCE4EC] px-4 py-3 text-sm outline-none focus:border-[#476885] bg-white"
                        >
                          <option value="Home">Home</option>
                          <option value="Work">Work</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 mt-7">
                      <button
                        type="submit"
                        className="bg-[#172B4D] text-white px-8 py-3 text-xs tracking-wider hover:bg-[#476885] transition"
                      >
                        {editingAddressId ? "UPDATE ADDRESS" : "SAVE ADDRESS"}
                      </button>

                      <button
                        type="button"
                        onClick={handleCancelAddress}
                        className="border border-[#DCE4EC] text-[#476885] px-8 py-3 text-xs tracking-wider hover:bg-[#F8FAFC] transition"
                      >
                        CANCEL
                      </button>
                    </div>
                  </form>
                )}

                {addresses.length === 0 && !showAddressForm ? (
                  <div className="text-center py-14 border border-dashed border-[#DCE4EC]">
                    <icon name="map-pin" size="3xl" color="#476885" />

                    <h3 className="text-xl font-serif text-[#172B4D] mt-5">
                      No Saved Addresses Yet
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                      Add your first address for a smoother shopping experience.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {addresses.map((address) => (
                      <div
                        key={address.id}
                        className={`border p-5 md:p-6 ${
                          address.isDefault
                            ? "border-[#476885] bg-[#F8FAFC]"
                            : "border-[#E3EAF0]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div className="flex items-center gap-2">
                            <span className="text-[#476885]">
                              <icon name="map-pin" size="lg" />
                            </span>

                            <span className="text-sm font-semibold text-[#172B4D]">
                              {address.type}
                            </span>
                          </div>

                          {address.isDefault && (
                            <span className="text-[10px] tracking-wider uppercase bg-[#EAF0F5] text-[#172B4D] px-3 py-1">
                              Default
                            </span>
                          )}
                        </div>

                        <h4 className="text-base font-serif text-[#172B4D]">
                          {address.name}
                        </h4>

                        <p className="text-sm text-gray-500 leading-6 mt-2">
                          {address.house}, {address.street},
                          <br />
                          {address.city}, {address.state} - {address.pincode}
                        </p>

                        <p className="text-sm text-gray-500 mt-3">
                          +91 {address.phone}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 border-t border-[#E3EAF0] mt-5 pt-4">
                          <button
                            onClick={() => handleEditAddress(address)}
                            className="text-xs text-[#476885] hover:text-[#172B4D] flex items-center gap-1"
                          >
                            <icon name="pencil" size="xs" />
                            Edit
                          </button>

                          <button
                            onClick={() => handleDeleteAddress(address.id)}
                            className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                          >
                            <icon name="trash-2" size="xs" />
                            Delete
                          </button>

                          {!address.isDefault && (
                            <button
                              onClick={() => handleDefaultAddress(address.id)}
                              className="text-xs text-[#476885] hover:text-[#172B4D]"
                            >
                              Set as Default
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* Wishlist */}
            {activeSection === "wishlist" && (
              <div>
                <div className="flex items-center justify-between mb-7">
                  <div>
                    <h3 className="text-xl font-serif text-[#172B4D]">
                      Your Favourites
                    </h3>
                    <p className="text-xs text-gray-500 mt-2">
                      {wishlistProducts.length} saved{" "}
                      {wishlistProducts.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>

                {wishlistProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                    {wishlistProducts.map((product) => (
                      <div
                        key={product.id}
                        className="border border-[#E3EAF0] bg-white p-4 hover:shadow-md transition flex flex-col h-full"
                      >
                        <Link
                          to={`/product/${product.id}`}
                          className="flex-1 flex flex-col"
                        >
                          <div className="w-full h-48 bg-[#F8FAFC] flex items-center justify-center overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-contain"
                            />
                          </div>

                          <p className="text-[10px] tracking-widest text-[#476885] uppercase mt-4">
                            {product.category}
                          </p>

                          <h4 className="text-sm font-medium text-[#172B4D] mt-2 min-h-[40px]">
                            {product.name}
                          </h4>

                          <p className="text-base font-semibold text-[#172B4D] mt-3">
                            ₹{product.price}
                          </p>
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          className="w-full mt-auto pt-3 border border-[#172B4D] text-[#172B4D] py-2.5 text-xs tracking-widest hover:bg-[#172B4D] hover:text-white transition"
                        >
                          REMOVE FROM WISHLIST
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 border border-dashed border-[#DCE4EC]">
                    <icon name="heart" size="3xl" color="#476885" />

                    <h3 className="text-2xl font-serif text-[#172B4D] mt-5">
                      Your Wishlist is Empty
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                      Save your favourite products and they will appear here.
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate("/#products")}
                      className="mt-6 bg-[#172B4D] text-white px-7 py-3 text-xs tracking-widest hover:bg-[#263F66] transition"
                    >
                      EXPLORE PRODUCTS
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* My Reviews */}
            {activeSection === "reviews" && (
              <div>

                <div className="mb-7">
                  <h3 className="text-xl font-serif text-[#172B4D]">
                    Your Reviews
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    {customerReviews.length}{" "}
                    {customerReviews.length === 1 ? "review" : "reviews"} submitted
                  </p>
                </div>

                {customerReviews.length > 0 ? (
                  <div className="space-y-5">

                    {customerReviews.map((review) => (
                      <div
                        key={review.reviewId}
                        className="border border-[#E3EAF0] p-5 md:p-6 flex flex-col sm:flex-row gap-5"
                      >

                        <Link
                          to={`/product/${review.productId}`}
                          className="w-full sm:w-32 h-32 bg-[#F8FAFC] flex-shrink-0 flex items-center justify-center"
                        >
                          <img
                            src={review.product.image}
                            alt={review.product.name}
                            className="w-full h-full object-contain"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">

                          <p className="text-[10px] tracking-widest text-[#476885] uppercase">
                            {review.product.category}
                          </p>

                          <Link
                            to={`/product/${review.productId}`}
                            className="block text-lg font-serif text-[#172B4D] mt-2 hover:text-[#476885] transition"
                          >
                            {review.product.name}
                          </Link>

                          <p className="text-yellow-500 text-lg mt-2">
                            {"★".repeat(review.rating)}
                            {"☆".repeat(5 - review.rating)}
                          </p>

                          <p className="text-sm text-gray-600 leading-6 mt-3 break-words">
                            {review.comment}
                          </p>

                          <p className="text-xs text-gray-400 mt-3">
                            Reviewed by {review.name}
                          </p>

                          <div className="flex flex-wrap items-center gap-5 mt-5">

                            <Link
                              to={`/product/${review.productId}`}
                              className="text-xs text-[#476885] underline underline-offset-4 hover:text-[#172B4D]"
                            >
                              VIEW PRODUCT
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleDeleteReview(review)}
                              className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 transition"
                            >
                              <icon name="trash-2" size="xs" />
                              DELETE REVIEW
                            </button>

                          </div>

                        </div>
                      </div>
                    ))}

                  </div>
                ) : (
                  <div className="text-center py-16 border border-dashed border-[#DCE4EC]">

                    <icon name="star" size="3xl" color="#476885" />

                    <h3 className="text-2xl font-serif text-[#172B4D] mt-5">
                      No Reviews Yet
                    </h3>

                    <p className="text-sm text-gray-500 mt-3">
                      Share your experience by rating products you've purchased or tried.
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate("/#products")}
                      className="mt-6 bg-[#172B4D] text-white px-7 py-3 text-xs tracking-widest hover:bg-[#263F66] transition"
                    >
                      EXPLORE PRODUCTS
                    </button>

                  </div>
                )}

              </div>
            )}

            {/* Help & FAQs */}
            {activeSection === "faq" && (
              <div>
                <div className="mb-7">
                  <h3 className="text-xl font-serif text-[#172B4D]">
                    How Can We Help You?
                  </h3>

                  <p className="text-xs text-gray-500 mt-2">
                    Find answers to frequently asked questions about URVORA.
                  </p>
                </div>

                <div className="space-y-3">
                  {faqItems.map((faq, index) => (
                    <div
                      key={index}
                      className="border border-[#E3EAF0] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaq(openFaq === index ? null : index)
                        }
                        className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-[#F8FAFC] transition"
                      >
                        <span className="text-sm font-medium text-[#172B4D]">
                          {faq.question}
                        </span>

                        <icon
                          name={openFaq === index ? "minus" : "plus"}
                          size="lg"
                          color="#476885"
                        />
                      </button>

                      {openFaq === index && (
                        <div className="px-5 pb-5">
                          <div className="border-t border-[#E8EDF2] pt-4">
                            <p className="text-sm text-gray-500 leading-7">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-8 bg-[#EAF0F5] p-6">
                  <div className="flex items-center gap-3">
                    <icon name="heart" color="#476885" size="lg" />

                    <h4 className="text-lg font-serif text-[#172B4D]">
                      Need More Help?
                    </h4>
                  </div>

                  <p className="text-sm text-gray-600 leading-6 mt-3">
                    We're here to make your self-care journey easier.
                    Visit our Contact section to get in touch with us.
                  </p>

                  <button
                    type="button"
                    onClick={() => navigate("/#contact")}
                    className="mt-5 text-xs tracking-widest text-[#172B4D] underline underline-offset-4 hover:text-[#476885]"
                  >
                    CONTACT URVORA
                  </button>
                </div>
              </div>
            )}

            {/* Account Settings */}
            {activeSection === "security" && (
              <div className="border border-[#E8EDF2] p-6 md:p-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">

                  <div className="flex items-start gap-4">

                    <div className="w-12 h-12 bg-[#EAF0F5] text-[#172B4D] flex items-center justify-center rounded-full">
                      <icon name="lock" size="lg" />
                    </div>

                    <div>
                      <h3 className="text-lg font-serif text-[#172B4D]">
                        Password & Security
                      </h3>

                      <p className="text-xs text-gray-500 mt-2">
                        Keep your URVORA account safe and secure.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate("/forgot-password")}
                    className="bg-[#172B4D] text-white px-7 py-3 text-xs tracking-wider hover:bg-[#476885] transition duration-300"
                  >
                    RESET PASSWORD
                  </button>

                </div>
              </div>
            )}

          </main>
        </div>

        {/* Bottom Message */}
        <div className="text-center mt-12">
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="w-12 h-px bg-[#476885]/50" />
            <p className="text-[10px] md:text-xs tracking-[3px] text-[#172B4D] uppercase">
              Self-care is a beautiful journey
            </p>
            <div className="w-12 h-px bg-[#476885]/50" />
          </div>

          <icon name="heart" color="#476885" size="lg" />

          <button
            onClick={() => navigate("/")}
            className="block mx-auto mt-4 text-xs text-[#476885] hover:text-[#172B4D] underline underline-offset-4 transition"
          >
            Continue Shopping
          </button>
        </div>

      </div>
    </section>
  );
}

export default Settings;
