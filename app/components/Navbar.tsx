import Image from "next/image";
import bracketLeft from "../../public/Rectangle2710.webp";
import bracketRight from "../../public/Rectangle2711.webp";

export default function Navbar() {
  return (
    <div className="nav w-full flex flex-row py-4 justify-between items-center position-relative z-[1000]" >
        <div className="flex justify-between items-center text-sm scale-75">
          <a href="/" className="font-semibold text-[#1A1B1C] leading-4 tracking[-2%] h-4 uppercase whitespace-nowrap px-4">
            skinstric
          </a>
         
          <Image src={bracketLeft} alt="open bracket " style={{ color:"transparent" }}/>
          <p className="text-[#1A1B1C] leading-4 tracking[-2%] h-[17px] uppercase mx-1.5">intro</p>
          <Image src={bracketRight} alt="close bracket" style={{ color:"transparent" }}/>
        </div>

     
        <button className="h-9 mx-4 py-2 px-4 text-[10px] scale-75 font-semibold uppercase scale-[0.8] bg-[#1A1B1C] text-[#FCFCFC]">enter code</button>


      </div>
  )
}
