"use client";

import React, { useState } from "react";
import Image, {StaticImageData} from "next/image";
import { useRouter } from "next/navigation";
import diamondMedium from "../assets/ui/Diamond-medium-medium.png";

interface DiamondButtonsProps {
    diamondImageSrc: StaticImageData;
}

type ButtonType = "demographics" | "cosmetic" | "skin" | "weather" | null;

const DiamondButtons: React.FC<DiamondButtonsProps> = ({diamondImageSrc}) => {
    const [hoveredButton, setHoveredButton] = useState<ButtonType>(null);
    const router = useRouter();

    return (
        <div className="relative">
            {/* Small diamond - demographics */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className={`absolute transition-all duration-400 ${
                        hoveredButton === "demographics"
                        ? "w-[602px] h-[602px] opacity-100"
                        : "w-[400px] h-[400px] opacity-0"
                    }`}
                >
                    <Image 
                        src={diamondImageSrc}
                        alt="Diamond Small"
                        fill
                        style={{objectFit: "contain"}}
                    />
                </div>
            </div>

            {/* Medium diamond - cosmetic and skin */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className={`absolute transition-all duration-400 ${
                        hoveredButton === "cosmetic" || hoveredButton === "skin"
                        ? "w-[682px] h-[682px] opacity-100"
                        : "w-[400px] h-[400px] opacity-0" 
                    }`}
                >
                    <Image src={diamondMedium} alt="Diamond Medium" fill style={{ objectFit: "contain"}} />

                </div>
            </div>

            {/* Large diamond - weather */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                    className={`absolute transition-all duration-400 ${
                        hoveredButton === "weather"
                        ? "w-[762px] h-[762px] opacity-100"
                        : "w-[400px] h-[400px] opacity-0"
                    }`}
                >
                    <Image src={diamondImageSrc} alt="Diamond Large" fill style={{ objectFit: "contain" }}/>
                </div>
            </div>

            <div className="relative z-10 grid grid-cols-3 grid-rows-3 gap-0">
                <div className="flex items-center justify-center col-start-2">
                    <button
                        onClick={() => router.push("/summary")}
                        onMouseEnter={() => setHoveredButton("demographics")}
                        onMouseLeave={() => setHoveredButton(null)}
                        className="w-[153.88px] h-[153.88px] bg-gray-200 hover:bg-gray-300 transform rotate-45 flex items-center justify-center -m-5 cursor-pointer font-semibold leading-[24px] tracking-tight uppercase hover:scale-[1.05] transition-transform duration-300"
                    >
                        <span className="transform -rotate-45">Demographics</span>
                    </button>
                </div>
                
                <div className="flex items-center justify-center row-start-2 col-start-1">
                    <button 
                        onMouseEnter={() => setHoveredButton("cosmetic")}
                        onMouseLeave={()=> setHoveredButton(null)}
                        className="w-[153.88px] h-[153.88px] bg-gray-100 transform rotate-45 flex items-center justify-center -m-5 font-semibold leading-[24px] tracking-tight uppercase cursor-not-allowed"
                    >
                        <span className="transform -rotate-45">Cosmetic Concerns</span>
                    </button>
                </div>

                <div className="flex items-center justify-center row-start-2 col-start-3">
                    <button
                        onMouseEnter={() => setHoveredButton("skin")}
                        onMouseLeave={() => setHoveredButton(null)}
                        className="w-[153.88px] h-[153.88px] bg-gray-100 hover:bg-gray-300 transform rotate-45 flex items-center justify-center -m-5 font-semibold leading-[24px] tracking-tight uppercase cursor-not-allowed"
                    >
                        <span className="transform -rotate-45">Skin Type Details</span>
                    </button>
                </div>

                <div className="flex items-center justify-center row-start-3 col-start-2">
                    <button
                        onMouseEnter={() => setHoveredButton("weather")}
                        onMouseLeave = {() => setHoveredButton(null)}
                        className="w-[153.88px] h-[153.88px] bg-gray-100 hover:bg-gray-300 transform rotate-45 flex items-center justify-center -m-5 font-semibold leading-[24px] tracking-tight uppercase cursor-not-allowed"
                    >
                        <span className="transform -rotate-45">Weather</span>
                    </button>
                </div>
            </div>
        </div>
    );

};

export default DiamondButtons;