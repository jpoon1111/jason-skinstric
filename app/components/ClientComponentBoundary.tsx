"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useModalContext } from "../utility/ModalContext";
import { useSubmitPhoto } from "../lib/useSubmitPhoto";
import LoadingDots from "./ui/LoadingDots";

//typescript
interface ClientComponentBoundaryProps {
    galleryIcon:any;
    ResDiamondLarge: any;
    ResDiamondMedium: any;
    ResDiamondSmall:any;
    ResGalleryLine:any;
}


const ClientComponentBoundary:React.FC<ClientComponentBoundaryProps> = ({
    galleryIcon,
    ResDiamondLarge,
    ResDiamondMedium,
    ResDiamondSmall,
    ResGalleryLine,
}) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const { isModalOpen } = useModalContext();
    const { submit, isUploading, error } = useSubmitPhoto();

    const handleGalleryClick = () => {
        if(!isModalOpen){
            fileInputRef.current?.click();// checks if fileInputRef.current? is null or undefined then run click();
        }
    }
    // this function is called when the file input changes and before when state gets updated with the new blob change
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];// this will get the first file of the file list (files are always an array)
        if(!file) return;

        const objectUrl = URL.createObjectURL(file);//reates a temporary URL representing the selected image.
        setPreviewImage(objectUrl); //stores that URL

        submit(objectUrl);//submit() function, assuming your useSubmitPhoto hook is configured to send the image to your API
        e.target.value="";
    }

    return (
        <>
        <div className={`relative md:absolute md:left-[45%] lg:left-[50%] xl:left-[55%] flex flex-col items-center mt-12 md:mt-0 justify-center md:-translate-y-[0%] -translate-y-[10%] transition-opacity duration-300 ${
            isModalOpen ? "opacity-50 pointer-events-none" : "opacity-100"
        }`}>

            {/* Diamonds Designs */}
            <div className="w-[270px] h-[270px] md:w-[482px] md:h-[482px]" />
            
                <Image
                    src={ResDiamondLarge}
                    alt="Large Diamond"
                    className="absolute w-[270px] h-[270px] md:w-[482px] md:h-[482px] animate-spin-slow rotate-205"
                />
                <Image 
                    src={ResDiamondMedium}
                    alt="Medium Diamond"
                    className="absolute w-[230px] h-[230px] md:w-[444.34px] md:h-[444.34px] animate-spin-slower rotate-195"
                />

                <Image
                    src={ResDiamondSmall}
                    alt="Small Diamond"
                    className="absolute w-[190px] h-[190px] md:w-[405.18px] md:h-[405.18px] animate-spin-slowest"
                />

{/* Gallery uploading */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <Image 
                    src={galleryIcon}
                    alt="Photo Upload Icon"
                    width={136}
                    height={136}
                    onClick={handleGalleryClick}
                    className="absolute w-[100px] h-[100px] md:w-[136px] md:h-[136px] hover:scale-108 duration-700 ease-in-out cursor-pointer z-10"
                />

                <div className="absolute top-[75%] md:top-[70%] md:left-[17px] translate-y-[-10px]">
                    <p className="text-[12px] md:text-[14px] font-normal mt-2 leading-[24px] text-right">
                        ALLOW A.I.
                        <br/>
                        ACCESS GALLERY
                    </p>
                    <Image 
                        src={ResGalleryLine}
                        alt="Gallery Line"
                        width={66.33}
                        height={59.37}
                        className="absolute hidden md:block md:left-[120px] md:bottom-[39px]"
                    />
                </div>
            </div>

            {error && (
                <p className="text-red-500 mt-2">{error}</p>
            )}

            




        </div>
        {/* Preview(sibling on top-right of the results row) */}
            <div
                className={`absolute top-[-75px] right-7 md:top-[-50px] md:right-8 transition-opacity duration-300 ${
                    isModalOpen ? "opacity-50" : "opacity-100"
                }`}
            >
                <h1 className= "text-xs md:text-sm font-normal mb-1">
                    Preview
                </h1>
                <div className="w-24 h-24 md:w-32 md:h-32 border border-gray-300 overflow-hidden">
                    {previewImage && (
                        <Image 
                            src={previewImage}
                            alt="Preview"
                            width={128}
                            height={128}
                            unoptimized
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>
            </div>

                    {/* loading indicator */}
                    {isUploading && (
                        <div className="absolute inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50">
                            <Image
                                src={ResDiamondLarge}
                                alt="Loading large diamond"
                                className="absolute w-[270px] h-[270px] md:w-[482px] md:h-[482px] animate-spin-load rotate-205"
                            />
                            <Image
                                src={ResDiamondMedium}
                                alt="Loading medium diamond"
                                className="absolute w-[230px] h-[230px] md:w-[444.34px] md:h-[444.34px] animate-spin-loader rotate-195"
                            />
                            <Image
                                src={ResDiamondSmall}
                                alt="Loading small diamond"
                                className="absolute w-[190px] h-[190px] md:w-[405.18px] md:h-[405.18px] animate-spin-loadest"
                            />

                            <div className="absolute bg-white p-4">
                                <p className="text-base font-semibold leading-6 tracking-tight">
                                    PREPARING YOUR ANALYSIS...
                                </p>
                            <LoadingDots />
                            </div>
                        
                        </div>
                    )}
            
            {/* This input is used to select file from your computer */}
            <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
            />


        </>
    )

}

export default ClientComponentBoundary;