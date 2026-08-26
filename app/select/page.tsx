"use client";

import { useRouter } from "next/navigation";

export default function Select() {
    const router = useRouter();

    return (
        <div>
            <span>A.I. ANALYSIS
A.I. has estimated the following.
Fix estimated information if needed.

Diamond SmallDiamond MediumDiamond Large

Demographics

</span>
            <br/>
            <br/>
            <span onClick={()=> router.push('/summary') } className='cursor-pointer'>Demographics</span>
        </div>
    )
}

