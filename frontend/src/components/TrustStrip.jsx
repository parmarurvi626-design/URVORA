
function TrustStrip() {
  const highlights = [
    "THOUGHTFUL SELF-CARE",
    "EVERYDAY ESSENTIALS",
    "A LITTLE LUXURY, DAILY",
  ];

  return (
    <section className="bg-[#F8FAFC] py-14 px-6 border-b border-[#E5EBF1]">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center items-center">

        {highlights.map((text, index) => (
          <div
            key={text}
            className="group flex flex-col items-center animate-[trustReveal_0.8s_ease_both]"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <h3 className="text-base md:text-lg tracking-[2.5px] text-[#172B4D] font-semibold transition-all duration-500 group-hover:tracking-[3.5px]">
              {text}
            </h3>

            <span className="mt-3 h-[2px] w-10 bg-[#476885] transition-all duration-500 group-hover:w-20" />
          </div>
        ))}

      </div>

    </section>
  );
}

export default TrustStrip;
