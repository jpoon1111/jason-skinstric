"use client";

import Link from 'next/link';
import PhotoUpload from '../components/PhotoUpload';
import { useState } from 'react';


function Results({params}:{params: {name: string; location: string};}) {
    const {name, location} = params;
    const [showAlert, setShowAlert] = useState(false);

    return (
        <div>Results
            <div>
                <div onClick={() => {setShowAlert(true);}}>Take a Photo</div>
            </div>
            {showAlert && <>
                <div>ALLOW A.I. TO ACCESS YOUR CAMERA</div>
                <span onClick={() => {setShowAlert(false);}} className='cursor-pointer'>Deny</span>
                <Link href="/camera"><span className='cursor-pointer'>Allow</span></Link>
            </>    
            }
            

            
            <PhotoUpload />
        </div>
    )
}

export default Results