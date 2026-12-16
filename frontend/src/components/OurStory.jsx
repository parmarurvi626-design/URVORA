
import { Link } from "react-router-dom";

function OurStory() {
  return (
    <div className="bg-[#F8FAFC]">

      {/* Hero Section */}
      <section className="bg-[#F0F4F8] py-24 px-8 text-center">
        <p className="text-xs tracking-[4px] text-gray-500 mb-5">
          GET TO KNOW US
        </p>

        <h1 className="text-4xl md:text-6xl font-light text-[#172B4D] tracking-tight">
          Our Story
        </h1>

        <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-8">
          A journey of self-care, confidence, and everyday beauty.
          Welcome to the world of URVORA.
        </p>
      </section>

      {/* Our Beginning */}
      <section className="py-20 px-8 md:px-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="/images/page-106.png"
              alt="URVORA collection"
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div>
            <p className="text-xs tracking-[4px] text-gray-500 mb-5">
              HOW IT BEGAN
            </p>

            <h2 className="text-3xl md:text-4xl font-light text-[#172B4D] leading-tight">
              Beauty begins with
              <span className="font-semibold"> self-care.</span>
            </h2>

            <p className="text-gray-600 leading-8 mt-6">
              URVORA was created with a simple thought:
              self-care should be a natural part of everyday life.
              We believe that small moments of care can make
              every day feel more meaningful.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              From skincare to body care, hair care, and wellness,
              our collection brings together everyday essentials
              designed to make your self-care routine special.
            </p>
          </div>

        </div>
      </section>

      {/* Our Mission and Vision */}
      <section className="py-20 px-8 md:px-20 bg-[#F0F4F8]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

          <div className="bg-white p-10">
            <h2 className="text-2xl text-[#172B4D] font-medium mb-5">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-8">
              Our mission is to make everyday self-care simple,
              enjoyable, and accessible through thoughtfully
              selected beauty and wellness essentials.
            </p>
          </div>

          <div className="bg-white p-10">
            <h2 className="text-2xl text-[#172B4D] font-medium mb-5">
              Our Vision
            </h2>

            <p className="text-gray-600 leading-8">
              Our vision is to inspire people to embrace self-care,
              feel confident, and celebrate their own version
              of beauty every day.
            </p>
          </div>

        </div>
      </section>

      {/* What Makes Us Special */}
      <section className="py-20 px-8 md:px-20 text-center">
        <p className="text-xs tracking-[4px] text-gray-500 mb-5">
          THE URVORA DIFFERENCE
        </p>

        <h2 className="text-3xl md:text-4xl font-light text-[#172B4D]">
          More than just beauty.
        </h2>

        <p className="text-gray-600 leading-8 max-w-2xl mx-auto mt-6">
          URVORA is about creating little moments of happiness
          through self-care. We bring skincare, body care,
          hair care, and wellness together in one place,
          helping you make time for yourself.
        </p>
      </section>

      {/* Explore Collection */}
      <section className="bg-[#172B4D] py-20 px-8 text-center">
        <h2 className="text-3xl md:text-4xl text-white font-light">
          Make self-care your everyday ritual.
        </h2>

        <p className="text-gray-300 mt-5">
          Discover the URVORA collection.
        </p>

        <Link
          to="/#products"
          className="inline-block mt-8 bg-white text-[#172B4D] px-8 py-4 text-xs tracking-widest hover:bg-gray-200 transition duration-300"
        >
          EXPLORE COLLECTION
        </Link>
      </section>

    </div>
  );
}

export default OurStory;
