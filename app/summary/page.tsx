"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../lib/store";

//type script to check which string matches the category of the analysis data.
type Category =  "race" | "age" | "gender" ;
const categories: Category[] = ["race", "age", "gender"];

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
        return ( <div>No analysis data available. Please upload a photo first.</div>)
        
    }

    // 1.Sort the scores from highest(descending) to lowest and get the top category
    const toSortedList = (obj: Record<string, number>) => Object.entries(obj).sort(([,a ], [, b])=> b - a);
    
    //2. organize the sorted results into 3 categories
    const lists: Record<Category,  [string, number][]> = {
        race: toSortedList(analysis.race),
        age: toSortedList(analysis.age),
        gender: toSortedList(analysis.gender), 
    };

    //3. get the user's selection or the AI's highest score for each category 
    const selected = (c: Category) =>
        overrides[c] ?? lists[c][0]?.[0] ?? "";

    const colors: Record<Category, string> = {
        race : "bg-blue-200",
        age : "bg-green-200",
        gender : "bg-pink-200",
    }



    return (
        <div>
            <button type="button"
                onClick={() => router.push("/select")} className="cursor-pointer capitalize"
            >
                back
            </button>
            
            <h1>Demographics</h1>

            <div>
                {categories.map(c => (
                        <button
                            type="button"
                            key={c} 
                            onClick={() => setActive(c)} 
                            className={`cursor-pointer capitalize p-2 mb-2 ${active === c ? "bg-black text-white ring-2 ring-black font-bold" : colors[c]}`}
                        >
                            {c}
                        </button>
                ))}
            </div>

            <div>
                <h2>{selected(active) || "No result available"}</h2>
                <div>{((analysis[active][selected(active)] ?? 0) * 100).toFixed(2)}%</div>
            </div>

            <div>
                {lists[active].map(([label, score]) => (
                    <button
                        type="button"
                        key={label}
                        onClick={() => setOverrides(prev => ({ ...prev, [active]: label}))}
                        className="cursor-pointer"
                    >
                     {label === selected(active) ? "\u25C6" : "\u25C7"} {label} - {(score * 100).toFixed(2)}% 
                    </button>
                ))}
            </div>
                <button type="button" onClick={() => setOverrides({})} className="cursor-pointer capitalize"
                >
                    reset
                </button>

        </div>
    )
}
