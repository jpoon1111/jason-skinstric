import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className= "flex items-center justify-center min-h-screen">        

        <a href="/testing">
          <button
            id="take-test-button"
            className="group relative inline-flex items-center justify-center gap-4 whitespace-nowrap rounded-md text-sm font-normal text-[#1A1B1C] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer disabled:opacity-50 h-9 px-3 py-1"
          >

            TAKE TEST
            <div className="w-[30px] h-[30px] border border-solid border-black rotate-45 group-hover:scale-110 duration-300"></div>
            <span className="absolute left-[107px] top-[9px] scale-[0.9] translate-x-[6px] cursor-pointer group-hover:scale-105 duration-300">
              ▶
            </span>
          </button>
        </a>
      
      </div>
    </>
  );
}
