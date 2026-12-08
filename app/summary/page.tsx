"use client"

import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "../lib/store";


export default function Summary() {
    const router = useRouter();
    const analysis = useSelector((state: RootState) => state.user.imageUrl);
    console.log(analysis);

    if (!analysis) {
        // router.push('/select');
        // return;
        return ( <div>No analysis data available. Please upload a photo first.</div>)
        
    }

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
