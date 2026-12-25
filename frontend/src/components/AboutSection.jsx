
import { useNavigate } from "react-router-dom";

function AboutSection() {
  const navigate = useNavigate();

  return (
    <section
      id="about"
      className="py-24 px-8 md:px-20 bg-[#F0F4F8] scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* About Image */}
        <div className="overflow-hidden">
          <img
            src="/images/page-106.png"
            alt="URVORA skincare collection"
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* About Content */}
        <div className="text-center md:text-left">
          <p className="text-xs tracking-[4px] text-gray-500 mb-5">
            THE URVORA PROMISE
          </p>

          <h2 className="text-3xl md:text-5xl font-light text-[#172B4D] leading-tight tracking-tight">
            Self-care is not a luxury.
            <br />
            <span className="font-semibold">
              It's a lifestyle.
            </span>
          </h2>

          <p className="text-gray-600 leading-8 mt-8">
            At URVORA, we believe that taking care of yourself
            should be a beautiful part of everyday life.
            Discover thoughtful essentials designed to make
            every day feel a little more special.
          </p>

          <button
            onClick={() => navigate("/our-story")}
            className="mt-8 border border-[#172B4D] text-[#172B4D] px-8 py-4 text-xs tracking-widest hover:bg-[#172B4D] hover:text-white transition duration-300"
          >
            OUR STORY
          </button>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
