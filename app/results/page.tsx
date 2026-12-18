"use client";

import Link from 'next/link';
import PhotoUpload from '../components/PhotoUpload';
import { useState } from 'react';
import { useRouter} from 'next/navigation';


function Results() {
    const router = useRouter();
    const [showAlert, setShowAlert] = useState(false);

    const handleBack = () => {
        router.push("/testing");
    }


    return (
        <div>Results
            <button type="button" onClick={handleBack} className="cursor-pointer capitalize">
                back
            </button>
            <div>
                <span  onClick={() => {setShowAlert(true);}} className="cursor-pointer">Take a Photo</span>
            </div>
            {showAlert && <>
                <div>ALLOW A.I. TO ACCESS YOUR CAMERA</div>
                <span onClick={() => {setShowAlert(false);}} className="cursor-pointer p-1 m-1 border border-1 rounded">Deny</span>
                
                <Link href="/camera/capture"><span className="cursor-pointer p-1 m-1 border border-1 rounded">Allow</span></Link>
            </>    
            }
            

            <br/>
            <PhotoUpload />
        </div>
    )
}

export default Results