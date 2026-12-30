import React from "react";

const HomeBtn = () => {
  return (
    <div>
      {/* back button for small screens */}
      <div className="relative flex items-center gap-4 lg:hidden">
        <span className="text-[12px] font-bold cursor-pointer">
          HOME
        </span>
        <div className="relative flex w-[24px] h-[24px] items-center justify-center">
          
          <div className="absolute inset-0 border border-solid border-black rotate-45"></div>
          <svg 
            viewBox="0 0 24 24" 
            width="24" 
            height="24"
            className="relative scale-[0.5] fill-current text-black"
          >
            <path d="M8 5v14l11-7z"></path>

          </svg>
        </div>

      </div>

      {/* Desktop button */}
      <div className="hidden lg:flex flex-row relative justify-center items-center gap-5 group">
        <span className="text-sm font-semibold ">
          HOME
        </span>
        <div className="relative flex w-[30px] h-[30px] items-center justify-center">
          <div className="absolute inset-0 border border-solid border-black rotate-45 group-hover:scale-110 duration-300"></div>
          <span className="relative scale-[0.9] group-hover:scale-105 duration-300">
            {"\u25B6"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HomeBtn;