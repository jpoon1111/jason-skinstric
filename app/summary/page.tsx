"use client"

import { useRouter } from "next/navigation"


export default function Summary() {
    const router = useRouter();

    const handleSummary = () => {
        router.push('/summary');
    }

    return (
        <div>Summary--
            <span onClick={handleSummary}>Demographics</span>
            <br/>
            <br/>
            <span onClick={()=> router.push('/select') } className='cursor-pointer'>back</span>
            <br/>
            <span onClick={()=> router.push('/') } className='cursor-pointer'>Home</span>   
        </div>
    )
}
