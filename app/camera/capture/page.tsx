"use client";

import CameraUpload from "@/app/components/CameraUpload";
import {useRouter} from "next/navigation";
function Results() {

    const router = useRouter();

    const handleBack = () => {
        router.push("/results");
    }

    return (
        <div>Capture Photo
            <button type="button" onClick={handleBack} className="cursor-pointer capitalize">
                back
            </button>
            <CameraUpload />
        </div>
    )
}

export default Results