
function Hero() {
  const handleExplore = () => {
    const productsSection = document.getElementById("products");

    if (productsSection) {
      productsSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="min-h-[550px] bg-[#F8FAFC] px-10 md:px-20 py-24 flex flex-col md:flex-row items-center justify-between gap-12">

      {/* Left Content */}
      <div className="max-w-xl">

        <p className="text-sm tracking-[4px] text-gray-500 mb-5">
          WELCOME TO URVORA
        </p>

        <h1 className="text-5xl md:text-7xl font-light text-[#172B4D] leading-tight tracking-tight">
          Glow naturally.
          <br />
          <span className="font-semibold">
            Feel beautiful.
          </span>
        </h1>

        <p className="text-gray-600 mt-6 leading-7">
          Discover the beauty of self-care with our curated
          skincare, body care and wellness essentials.
        </p>

        <button
          onClick={handleExplore}
          className="inline-block mt-8 bg-[#172B4D] text-white px-8 py-4 rounded-sm text-sm tracking-wider hover:bg-[#0B1B33] transition duration-300"
        >
          EXPLORE THE COLLECTION
        </button>

      </div>

      {/* Right Hero Image */}
      <div className="w-full md:w-1/2 h-[350px] overflow-hidden">
        <img
          src="/images/page-01.jpeg"
          alt="URVORA Hydrating Serum"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
}

export default Hero;
