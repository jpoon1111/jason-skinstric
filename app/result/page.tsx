"use client";

import React from "react";
import { useRouter } from "next/navigation";
import ResDiamondLarge from "../assets/ui/ResDiamond-large.png"
import ResDiamondSmall from "../assets/ui/ResDiamond-small.png"
import ResDiamondMedium from "../assets/ui/ResDiamond-medium.png"
import cameraIcon from "../assets/ui/camera-icon.png";
import ResScanLine from "../assets/ui/ResScanLine.png";
import ResGalleryLine from "../assets/ui/ResGalleryLine.png";
import galleryIcon from "../assets/ui/gallery-icon.png";
import BackBtn from "../components/BackBtn";
import CameraSectionClient from "../components/CameraSectionClient";
import ClientComponentBoundary from "../components/ClientComponentBoundary";
import ResultClientWrapper from "../components/ResultClientWrapper";


function Results() {
    const router = useRouter();

    return (
        <div className="min-h-[92vh] flex flex-col bg-white relative md:pt-[64px] justify-center">
            {/*Top-left Label*/}
            <div className="absolute top-2 left-9 md:left-8 text-left">
                <p className="font-semibold text-xs md:text-sm uppercase">to start analysis</p>
            </div>
            <ResultClientWrapper>
                <div className="flex flex-col flex-[0.4] md:flex-1  md:flex-row items-center xl:justify-center relative mb-0 md:mb-30 space-y-[-20px] md:space-y-0">
                    {/* Left side - Camera */}

                    <CameraSectionClient
                        cameraIcon={cameraIcon}
                        ResDiamondLarge={ResDiamondLarge}
                        ResDiamondMedium={ResDiamondMedium}
                        ResDiamondSmall={ResDiamondSmall}
                        ResScanLine={ResScanLine}

                    />
                    {/* Right side - Gallery */}
                    <ClientComponentBoundary
                        galleryIcon={galleryIcon}
                        ResDiamondLarge={ResDiamondLarge}
                        ResDiamondMedium={ResDiamondMedium}
                        ResDiamondSmall={ResDiamondSmall}
                        ResGalleryLine={ResGalleryLine}
                    />

                </div>
            </ResultClientWrapper>

            {/* Bottom Bar */}
           <div className="pt-4 md:pt-0 pb-8 bg-white sticky md:static bottom-30.5 mb-0">
                <div className="absolute bottom-8 w-full flex justify-between md:px-9 px-13">
                    <BackBtn onClick={() => router.push("/testing")} /> 
                </div>
           </div>
            
        </div>
    )
}

export default Results