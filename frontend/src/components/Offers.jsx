
import { useState } from "react";

const offers = [
  {
    code: "FIRST10",
    discount: "10% OFF",
    title: "A Beautiful First Order",
    description: "Get 10% off your first purchase at URVORA.",
    condition: "Valid on your first order.",
    minOrder: "No minimum order",
    tag: "WELCOME OFFER",
    color: "#EAF1F8",
  },
  {
    code: "URVORA200",
    discount: "₹200 OFF",
    title: "A Little Extra Love",
    description: "Enjoy ₹200 off when you shop for ₹1,499 or more.",
    condition: "Minimum purchase of ₹1,499.",
    minOrder: "Min. order ₹1,499",
    tag: "SPECIAL DEAL",
    color: "#FCEEF2",
  },
  {
    code: "BEAUTY15",
    discount: "15% OFF",
    title: "Beauty Shopping Treat",
    description: "Get 15% off on your beauty and self-care essentials.",
    condition: "Minimum purchase of ₹999.",
    minOrder: "Min. order ₹999",
    tag: "POPULAR",
    color: "#F1EDF9",
  },
  {
    code: "EXTRA20",
    discount: "20% OFF",
    title: "Extra Savings",
    description: "Enjoy an extra 20% off selected products.",
    condition: "Applicable on selected products only.",
    minOrder: "Selected products",
    tag: "LIMITED DEAL",
    color: "#EDF5F0",
  },
  {
    code: "GLOWB2G1",
    discount: "BUY 2 GET 1 FREE",
    title: "More Beauty, More Savings",
    description:
      "Add 3 eligible products to your bag and get the lowest-priced eligible product absolutely free.",
    condition: "Applicable on selected products. Free item is the lowest-priced eligible product.",
    minOrder: "Buy 3 eligible items",
    tag: "BEST DEAL",
    color: "#FFF4E8",
  },
];

function Offers() {
  const [copiedCode, setCopiedCode] = useState("");

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);

      setTimeout(() => {
        setCopiedCode("");
      }, 2000);
    } catch {
      setCopiedCode("");
      alert("Unable to copy. Please copy the code manually: " + code);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172B4D]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#172B4D] px-5 py-20 text-center text-white md:py-24">
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/5" />
        <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-semibold tracking-[0.35em] text-[#D9B8C4]">
            SOMETHING SPECIAL FOR YOU
          </p>

          <h1 className="mb-5 text-4xl font-semibold tracking-wide md:text-6xl">
            Offers & Coupons
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-7 text-white/75 md:text-base">
            A little more joy in every purchase. Explore exclusive deals
            and make your self-care shopping even more rewarding.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs tracking-widest text-white">
            <span>✦</span>
            <span>LOVE YOURSELF. SAVE MORE.</span>
            <span>✦</span>
          </div>
        </div>
      </section>

      {/* Offers Heading */}
      <section className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-[#8A9BAD]">
            EXCLUSIVE FOR YOU
          </p>

          <h2 className="text-3xl font-semibold md:text-4xl">
            Your Beauty Rewards
          </h2>

          <p className="mt-3 text-sm text-gray-500">
            Pick your favourite offer and copy the coupon code.
          </p>
        </div>

        {/* Offer Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <div
              key={offer.code}
              className="group overflow-hidden rounded-2xl border border-[#E5EAF0] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className="relative flex min-h-[170px] flex-col justify-center px-7 py-7"
                style={{ backgroundColor: offer.color }}
              >
                <span className="absolute right-5 top-5 rounded-full bg-white/80 px-3 py-1 text-[9px] font-bold tracking-widest text-[#476885]">
                  {offer.tag}
                </span>

                <p className="mb-3 text-xs font-semibold tracking-widest text-[#476885]">
                  URVORA SPECIAL
                </p>

                <h3 className="text-3xl font-bold text-[#172B4D]">
                  {offer.discount}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#476885]">
                  {offer.title}
                </p>
              </div>

              <div className="p-7">
                <p className="min-h-[48px] text-sm leading-6 text-gray-600">
                  {offer.description}
                </p>

                <div className="mt-5 rounded-xl border border-dashed border-[#C7D3DF] bg-[#F8FAFC] p-4">
                  <p className="mb-1 text-[10px] font-semibold tracking-widest text-gray-400">
                    COUPON CODE
                  </p>

                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold tracking-wider text-[#172B4D]">
                      {offer.code}
                    </span>

                    <button
                      onClick={() => handleCopy(offer.code)}
                      className="rounded-lg bg-[#172B4D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#476885]"
                    >
                      {copiedCode === offer.code ? "COPIED ✓" : "COPY CODE"}
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-gray-500">
                  <span className="mt-0.5 text-[#476885]">ⓘ</span>
                  <span>{offer.condition}</span>
                </div>

                <p className="mt-3 border-t border-gray-100 pt-3 text-xs font-medium text-[#476885]">
                  {offer.minOrder}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="mx-5 mb-14 rounded-2xl bg-[#EAF0F6] px-6 py-12 text-center md:mx-10">
        <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-[#476885]">
          THE URVORA EXPERIENCE
        </p>

        <h2 className="text-2xl font-semibold md:text-3xl">
          Your self-care deserves a little extra.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-600">
          Discover your favourites, enjoy exclusive savings and make
          every moment of self-care special.
        </p>
      </section>

    </div>
  );
}

export default Offers;
