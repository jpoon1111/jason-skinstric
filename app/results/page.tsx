"use client";

import Link from 'next/link';
import PhotoUpload from '../components/PhotoUpload';
import { useState } from 'react';


function Results({params}:{params: {name: string; location: string};}) {
    const [showAlert, setShowAlert] = useState(false);

    return (
        <div>Results
            <div>
                <span  onClick={() => {setShowAlert(true);}} className="cursor-pointer">Take a Photo</span>
            </div>
            {showAlert && <>
                <div>ALLOW A.I. TO ACCESS YOUR CAMERA</div>
                <span onClick={() => {setShowAlert(false);}} className="cursor-pointer p-1 m-1 border border-1 rounded">Deny</span>
                
                <Link href="/camera"><span className="cursor-pointer p-1 m-1 border border-1 rounded">Allow</span></Link>
            </>    
            }
            

            <br/>
            <PhotoUpload />
        </div>
    )
}

export default Results