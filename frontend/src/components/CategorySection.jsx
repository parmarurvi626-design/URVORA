
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function CategorySection() {
  const sectionRef = useRef(null);

  const categories = [
    {
      name: "Skincare",
      image: "/images/category-skincare.png",
    },
    {
      name: "Body Care",
      image: "/images/category-bodycare.png",
    },
    {
      name: "Hair Care",
      image: "/images/category-haircare.png",
    },
    {
      name: "Wellness",
      image: "/images/category-wellness.png",
    },
  ];

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(
      ".category-reveal"
    );

    if (!elements) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) =>
        element.classList.add("category-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("category-visible");

            // Restart the animation
            void entry.target.offsetWidth;

            entry.target.classList.add("category-visible");
          } else {
            entry.target.classList.remove("category-visible");
          }
        });
      },
      {
        threshold: 0.15,
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="py-24 px-8 md:px-16 bg-[#F8FAFC] overflow-hidden"
    >
      {/* Section Heading */}
      <div className="text-center mb-12 category-reveal">
        <p className="text-xs tracking-[4px] text-gray-500 mb-3 category-eyebrow">
          EXPLORE OUR WORLD
        </p>

        <h2 className="text-3xl md:text-4xl text-[#172B4D] font-light tracking-tight category-heading">
          Shop By Category
        </h2>

        <div className="category-heading-line"></div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category, index) => (
          <Link
            key={category.name}
            to={`/?category=${encodeURIComponent(category.name)}#products`}
            style={{ "--card-delay": `${index * 180}ms` }}
            className="category-reveal category-card h-72 relative overflow-hidden group cursor-pointer shadow-sm block"
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="category-image w-full h-full object-cover"
            />

            <div className="category-overlay absolute inset-0"></div>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="category-number text-white/80 text-[10px] tracking-[4px] mb-3">
                0{index + 1}
              </span>

              <h3 className="category-title text-lg tracking-[4px] text-white font-medium">
                {category.name}
              </h3>

              <span className="category-explore text-[9px] tracking-[3px] text-white mt-4">
                EXPLORE COLLECTION
              </span>
            </div>

            <div className="category-border absolute inset-3 border border-white/0"></div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;
