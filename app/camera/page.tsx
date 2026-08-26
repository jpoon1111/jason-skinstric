"use client"


import { useEffect } from "react"
import {useRouter} from "next/navigation"// App Router
// import { useRouter } from 'next/router'; // Pages Router (deprecated in App Router)


export default function SettingCamera() {
    const router = useRouter();
   
    useEffect(() => {
        // Wait x seconds (e.g., 3000 ms) then show the camera
        const timer = setTimeout(() => {
                router.push('/camera/capture');
        }, 3000);
        return () => clearTimeout(timer);
    }, [router]);


    return (
        <div> Setting up Camera....

        </div>
    )
}
