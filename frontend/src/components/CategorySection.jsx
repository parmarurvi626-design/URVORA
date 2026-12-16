import { Link } from "react-router-dom";

function CategorySection() {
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

  return (
    <section
      id="categories"
      className="py-24 px-8 md:px-16 bg-[#F8FAFC]"
    >
      <div className="text-center mb-12">
        <p className="text-xs tracking-[4px] text-gray-500 mb-3">
          EXPLORE OUR WORLD
        </p>

        <h2 className="text-3xl md:text-4xl text-[#172B4D] font-light tracking-tight">
          Shop By Category
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/?category=${encodeURIComponent(category.name)}#products`}
            className="h-72 relative overflow-hidden group cursor-pointer shadow-sm block"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />

            <h3 className="absolute inset-0 flex items-center justify-center text-lg tracking-widest text-white font-medium bg-[#172B4D]/20 pointer-events-none">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategorySection;