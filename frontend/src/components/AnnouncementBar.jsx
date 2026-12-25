
function AnnouncementBar() {
  return (
    <div className="w-full bg-[#EEF3F7] border-y border-[#E3EAF0] py-5 px-4 overflow-hidden">

      <div className="flex flex-col items-center justify-center text-center gap-2">

        <div className="flex items-center justify-center gap-3">
          <span className="text-[#476885] text-sm animate-pulse">
            ✦
          </span>

          <p className="text-[#172B4D] text-xs md:text-sm tracking-[3px] font-bold uppercase">
            A LITTLE LUXURY, JUST FOR YOU
          </p>

          <span className="text-[#476885] text-sm animate-pulse">
            ✦
          </span>
        </div>

        <p className="text-[#476885] text-[9px] md:text-[11px] tracking-[2.5px] font-medium uppercase">
          DISCOVER YOUR DAILY SELF-CARE ESSENTIALS
        </p>

        <span className="w-12 h-[1px] bg-[#476885] mt-1"></span>

      </div>

    </div>
  );
}

export default AnnouncementBar;
