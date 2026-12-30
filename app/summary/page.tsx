"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../lib/store";
import  Link from "next/link";
import  BackBtn  from "../components/BackBtn";
import  HomeBtn  from "../components/ui/HomeBtn";




//type script to check which string matches the category of the analysis data.
type Category =  "race" | "age" | "gender" ;
const categories: Category[] = ["race", "age", "gender"];

const labels:Record<Category, string> = {
    race: "RACE",
    age: "AGE", 
    gender: "GENDER",
};


export default function Summary() {
    const router = useRouter();
    const analysis = useSelector((state: RootState) => state.user.imageUrl);
    console.log(analysis);

    //local State : which category is open and waht the user corrected
    const [active, setActive] = useState<Category>("race");
    const [overrides, setOverrides] = useState< Partial<Record<Category, string>>>({});// Partial<Record<Category, string>> means that the overrides object can have keys of type Category (race, age, gender) and the values can be strings. The Partial utility type makes all properties optional.
    // Partial in TypeScript means that the properties are optional.
    //
    // Example:
    // type Category = "name" | "price" | "status";
    //
    // In the state declaration:
    // Record<Category, string>
    //
    // This is equivalent to:
    // {
    //   name: string;
    //   price: string;
    //   status: string;
    // }
    //
    // With Partial<Record<Category, string>>, any or all of these properties
    // can be omitted (so starting with an empty {} object is allowed, and
    // some keys may be missing / undefined).


    // hooks above, early return below

    if (!analysis) {
        // router.push('/select');
        // return;
        return ( <div className="p-8">No analysis data available. Please upload a photo first.</div>)
        
    }

    // 1.Sort the scores from highest(descending) to lowest and get the top category
    const toSortedList = (obj: Record<string, number>) => Object.entries(obj).sort(([,a ], [, b])=> b - a);
    
    //2. organize the sorted results into 3 categories
    const lists: Record<Category,  [string, number][]> = {
        race: toSortedList(analysis.race),
        age: toSortedList(analysis.age),
        gender: toSortedList(analysis.gender), 
    };


    const selected = (c: Category) =>
        overrides[c] ?? lists[c][0]?.[0] ?? "";
    //3. get the user's selection or the AI's highest score for each category 
    // and highlight colors
    // const colors: Record<Category, string> = {
    //     race : "bg-blue-200",
    //     age : "bg-green-200",
    //     gender : "bg-pink-200",
    // }

    const boxClass = (c:Category) =>
        `p-3 cursor-pointer flex-1 flex flex-col justify-between border-t ${
            active === c
            ? "bg-[#1A1B1C] text-white hover:bg-black"
            : "bg-[#F3F3F4] hover:bg-[#E1E1E2]"
        }`

        const selectedScore = 
        lists[active].find(([label]) => label === selected(active))?.[1] ?? 0;
    
    const value = selectedScore * 100;



    return (
        <div className="h-screen md:h-[90vh] flex flex-col md:mt-5">
            <main className="flex-1 w-full bg-white md:overflow-hidden overflow-auto" >
                
                <div className="md:h-full max-w-full mx-5 px-4 md:px-auto flex flex-col"> 
                    {/* TOP SECTION */}
                    <div className="text-start ml-4 mb-4 md:mb-10 md:ml-0">
                        <h2 className="text-base font-semibold mb-1 leading-[24px]">
                            A.I. ANALYSIS
                        </h2>

                        <h3 className="text-4xl md:text-[72px] font-normal leading-[64px] tracking-tighter">
                            DEMOGRAPHICS
                        </h3>
                        <h4 className="text-sm mt-2 leading-[24px]">
                            PREDICTED RACE &amp; AGE
                        </h4>
                    </div>
                    
                    {/* THREE-COLUMN LAYOUT */}
                    <div className="grid md:grid-cols-[1.5fr_8.5fr_3.15fr] gap-4 mt-10 mb-40 md:mb-0">
                        {/* LEFT: category boxes */}
                        <div className="space-y-3 md:flex md:flex-col h-[62%]">

                            {categories.map((c) => (
                                <div
                                    key={c}
                                    onClick={() => setActive(c)}
                                    className={boxClass(c)}
                                >
                                    <p className="text-base font-semibold capitalize">
                                        {selected(c)}
                                    </p>

                                    <h4 className="text-base font-semibold mb-1">
                                       {labels[c]} 
                                    </h4>

                                </div>

                            ))}

                        </div>

                        {/* MIDDLE: circle */}
                        <div className="relative bg-gray-100 p-4 flex flex-col items-center justify-center md:h-[57vh] md:border-t">

                            <p className="hidden md:block md:absolute text-[40px] mb-2 left-5 top-2 capitalize">
                                {selected(active)}
                            </p>

                            <div className="relative w-full max-w-[384px] aspect-square mb-4 md:absolute md:right-5 md:bottom-2" >

                                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                    <circle 
                                        cx="50"
                                        cy="50"
                                        r="48"
                                        fill="none"
                                        stroke="#E5E5E5"
                                        strokeWidth="1"                                      
                                    />

                                    <circle 
                                        cx="50"
                                        cy="50"
                                        r="48"
                                        fill="none"
                                        stroke="#1A1B1C"
                                        strokeWidth="1.7"
                                        pathLength={100}
                                        strokeDasharray={`${value} 100`}                                      
                                    />
                                </svg>

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <p className="text-3xl md:text-[40px] font-normal">
                                        {value.toFixed(2)}{"%"}
                                    </p>
                                </div>

                            </div>
                            <p className="text-xs md:text-sm text-[#A0A4AB] font-normal leading-[24px]">
                                    If A.I. estimate is wrong, select the correct one.
                            </p>
                        </div>

                        {/* RIGHT: options */}
                        <div className="bg-gray-100 pt-4 pb-4 md:border-t">
                            <div className="flex justify-between px-4 mb-2">
                                <h4 className="text-base font-medium">
                                    {labels[active]}
                                </h4>

                                <h4 className="text-base font-medium">
                                    A.I. CONFIDENCE
                                </h4>

                            </div>
                            {lists[active].map(([label, score]) => {
                                const isSelected = label === selected(active);

                                return (
                                    <div
                                        key={label}
                                        onClick={() => setOverrides((prev) => ({
                                            ...prev, 
                                            [active]: label    
                                        }))}
                                        className={`flex items-center justify-between h-[48px] px-4 cursor-pointer hover:bg-[#E1E1E2] ${
                                            isSelected 
                                            ? "bg-[#1A1B1C] text-white hover:bg-black"
                                            : ""
                                        }`}
                                    >
                                        <span className="capitalize">
                                            {isSelected ? "◆" : "◇" } {label}
                                        </span>
                                        <span >
                                            {(score * 100).toFixed(2)}{"%"}
                                        </span>
                                    </div>
                                )
                            })}

                            <button
                                type="button"
                                onClick={() => setOverrides({})}
                                className="ml-4 mt-4 cursor-pointer text-sm underline"
                            >
                                reset
                            </button>

                        </div>

                    </div>
                    
                    {/* BOTTOM */}
                    <div className="pt-4 md:pt-[37px] pb-6 bg-white sticky bottom-40 md:static md:bottom-0 mb-8 md:mb-16">
                        <div className="flex justify-between max-w-full mx-auto px-4 md:px-0">
                            <BackBtn onClick={() => router.push("/select")} />
                            
                            <Link href="/">
                                <HomeBtn />
                            </Link>

                        </div>

                    </div>
                    
                </div>
            </main>
        </div>
    )
}
