import CameraUpload from "@/app/components/CameraUpload";

function Results({params}:{params: {name: string; location: string};}) {
    const {name, location} = params;

    return (
        <div>Capture Photo
            <CameraUpload />
        </div>
    )
}

export default Results