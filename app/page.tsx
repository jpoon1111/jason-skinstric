
import Link from "next/link";
import ClientAnimationWrapper from "./components/ClientAnimationWrapper";



export default function Home() {
  return (
    <>

      <div className= "flex flex-col items-center justify-center h-[71dvh] md:fixed md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2">        
        
          <div id="main-heading" className="relative z-10 text-center">
              <h1 className="text-[60px] text-[#1A1B1C] lg:text-[100px] font-normal tracking-tighter leading-none">Sophisticated
              <br />
              <span className="block text-[#1A1B1C]">skincare</span>
              </h1>
          </div>

          {/* Button for phones and tablets */}
          <Link 
            href="/testing"
            className="z-10 mt-4 lg:hidden flex items-center gap-4 text-[12px] font-semibold text-[#1A1B1C] hover:scale-105 duration-300"
          >
              ENTER EXPERIENCE
              <span className="relative flex w-[24px] h-[24px] items-center justify-center">
                <span className="absolute inset-0 border border-solid border-black rotate-45"></span>

              </span>
          </Link>


        {/*Right Diamond*/}
        <div id="right-section" className="hidden lg:block fixed top-1/2 right-[calc(-53vw)] xl:right-[calc(-50vw)] -translate-y-1/2 w-[500px] h-[500px] transition-opacity duration-500 ease-in-out opacity-100">
          <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 absolute inset-0"></div>
            
          
          <div>
            <a href="/testing">
                <button
                  id="take-test-button"
                  className="group absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/5 xl:-translate-x-1/6 [@media(width>=1920px)]:-translate-x-1/20 inline-flex items-center justify-center gap-4 whitespace-nowrap rounded-md text-sm font-normal text-[#1A1B1C] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer disabled:opacity-50 h-9 px-3 py-1"
                >

                  TAKE TEST
                  <div className="w-[30px] h-[30px] border border-solid border-black rotate-45 group-hover:scale-110 duration-300"></div>
                  <span className="absolute left-[113px] top-[9px] scale-[0.9] cursor-pointer group-hover:scale-105 duration-300">
                    {"\u25B6"}
                  </span>
                </button>
              </a>
            </div>
        </div>

        {/*Left Diamond*/}
        <div id="left-section" className="hidden lg:block fixed left-[calc(-53vw)] xl:left-[calc(-50vw)] top-1/2 -translate-y-1/2 w-[500px] h-[500px] transition-opacity duration-500 ease-in-out opacity-100">
          <div className="w-full h-full border border-dotted border-[#A0A4AB] rotate-45 absolute inset-0"></div>

            <button id="discover-button" className="group inline-flex items-center justify-center gap-4 whitespace-nowrap rounded-md text-sm font-normal text-[#1A1B1C] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring cursor-pointer disabled:opacity-50 h-9 absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/5 xl:translate-x-1/6 [@media(width>=1920px)]:translate-x-1/20 px-3 py-1">
              <div className="w-[30px] h-[30px] border border-solid border-black rotate-45 cursor-pointer group-hover:scale-110 duration-300"></div>
                <span className="absolute left-[18px] top-[8px] scale-[0.9] rotate-180 group-hover:scale-105 duration-300">{"\u25B6"}</span>
                <span className="uppercase">discover a.i.</span>
             
            </button>
        </div>

        {/* Bottom-left description */}
        <ClientAnimationWrapper />
        <div className="hidden lg:block fixed bottom-[calc(-7vh)] left-[calc(-20vw)] xl:left-[calc(-27vw)] 2xl:left-[calc(-31vw)] [@media(width>=1920px)]:left-[calc(-33vw)] font-normal text-sm text-[#A1B1C] space-y-3 uppercase">
          <p>Skinstric developed an A.I. that creates a
            <br/>
            highly-personalized routine tailored to
            <br/>
            what your skin needs.
          </p>

        </div>

      </div>
    </>
  );
}
