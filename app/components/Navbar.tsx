import Image from "next/image";
import bracketLeft from "../../public/Rectangle2710.webp";
import bracketRight from "../../public/Rectangle2711.webp";

export default function Navbar() {
  return (
    <div className="flex flex-row h-[64px] w-full justify-between py-3 mb-3 relative z-[1000]" >
        <div className="flex flex-row pt-1 scale-75 justify-between items-center">
          <a href="/" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-colors h-9 px-4 py-2 font-semibold text-sm mr-2 leading-[16px] text-[#1A1B1C] uppercase">
            skinstric
          </a>
         
          <Image src={bracketLeft} alt="open bracket " style={{ color:"transparent" }} className="w-[4px] h-[17px]"/>
          <p className="text-[#1a1b1c83] font-semibold text-sm ml-1.5 mr-1.5 leading-4 h-[17px] uppercase mx-1.5">intro</p>
          <Image src={bracketRight} alt="close bracket" style={{ color:"transparent" }} className="w-[4px] h-[17px]"/>
        </div>

     
        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors h-9 mx-4 py-2 px-4 scale-[0.8] text-[#FCFCFC] bg-[#1A1B1C] leading-[16px] uppercase">enter code</button>


      </div>
  )
}
