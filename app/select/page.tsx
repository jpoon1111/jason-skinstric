"use client";

import { useRouter } from "next/navigation";

export default function Select() {
    const router = useRouter();

    return (
        <div className="w-full max-w-full px-3 sm:px-6">
            <button
                type="button"
                onClick={() =>
                    router.push("/results")
                }
                className="cursor-pointer capitalize text-sm sm:text-base"
            >
                back
            </button>
            
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
                A.I. ANALYSIS
            </h1>
            
            <p className="text-sm sm:text-base">
                A.I. has estimated the following.
            </p>
            <p className="text-sm sm:text-base">
                Fix estimated information if needed.
            </p>

            <button
                type="button"
                onClick={() => router.push("/summary")}
                className="cursor-pointer text-sm sm:text-base"
            >
                Demographics
            </button>

        </div>
    )
}

