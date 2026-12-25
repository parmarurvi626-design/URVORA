
import { useEffect, useRef } from "react";

function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle(
          "urv-is-visible",
          entry.isIntersecting
        );
      },
      { threshold: 0.25 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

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
    <section
      ref={heroRef}
      className="urv-hero relative min-h-[650px] bg-[#F8FAFC] px-6 md:px-20 py-20 md:py-28 flex flex-col md:flex-row items-center justify-between gap-16 overflow-hidden"
    >
      {/* Animated Background */}
      <div className="urv-bg-one absolute -top-20 right-0 w-96 h-96 bg-[#EEF3F7] rounded-full blur-3xl opacity-80 pointer-events-none"></div>

      <div className="urv-bg-two absolute bottom-0 left-0 w-72 h-72 bg-[#EEF3F7] rounded-full blur-3xl opacity-40 pointer-events-none"></div>

      {/* Left Content */}
      <div className="relative z-10 max-w-xl">

        <div className="urv-kicker flex items-center gap-4 mb-8">
          <span className="w-10 h-[1px] bg-[#476885]"></span>
          <p className="text-xs md:text-sm tracking-[5px] text-[#476885] font-semibold">
            WELCOME TO URVORA
          </p>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[6rem] font-normal text-[#172B4D] leading-[1.08] tracking-[-3px]">
          <span className="urv-heading urv-heading-one block">
            Glow
          </span>

          <span className="urv-heading urv-heading-two block italic font-normal text-[#476885]">
            naturally.
          </span>

          <span className="urv-heading urv-heading-three block font-semibold mt-1">
            Feel beautiful.
          </span>
        </h1>

        <div className="urv-underline w-16 h-[2px] bg-[#476885] mt-8 mb-6"></div>

        <p className="urv-description text-gray-600 leading-8 max-w-md text-base md:text-lg font-light tracking-wide">
          Discover the beauty of self-care with our curated
          skincare, body care and wellness essentials.
        </p>

        <button
          onClick={handleExplore}
          className="urv-button group relative mt-10 bg-[#172B4D] text-white px-9 py-5 text-xs tracking-[2.5px] font-medium overflow-hidden"
        >
          <span className="relative z-10">
            EXPLORE THE COLLECTION
          </span>

          <span className="urv-arrow relative z-10 ml-4 inline-block">
            →
          </span>
        </button>

        <p className="urv-tagline mt-7 text-[10px] tracking-[3px] text-[#476885] uppercase">
          YOUR DAILY RITUAL OF BEAUTY
        </p>
      </div>

      {/* Right Hero Image */}
      <div className="urv-image-panel relative z-10 w-full md:w-[48%] h-[380px] md:h-[510px]">

        <div className="urv-frame absolute -top-5 -right-5 w-full h-full border border-[#476885]/30"></div>

        <div className="urv-orbit absolute -top-10 -right-10 w-28 h-28 border border-[#476885]/30 rounded-full"></div>

        <div className="urv-photo relative w-full h-full overflow-hidden shadow-2xl">
          <img
            src="/images/page-01.jpeg"
            alt="URVORA Hydrating Serum"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/10 to-transparent pointer-events-none"></div>
        </div>

        <div className="urv-bottom-circle absolute -bottom-8 -left-8 w-24 h-24 bg-[#EEF3F7] rounded-full -z-10"></div>

        <div className="urv-caption absolute -bottom-12 right-0">
          <p className="text-[9px] tracking-[3px] text-[#476885] uppercase">
            BEAUTY • WELLNESS • SELF-CARE
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
