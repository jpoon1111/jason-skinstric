"use client";

import { useEffect, useState } from "react";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { resolve } from "path";


export default function CameraUpload() {
    const router = useRouter();
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);

    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const startCamera = async () => {
        if(videoRef.current) {
           videoRef.current.srcObject = null;// Clear the video element's source to reset it before starting a new stream. This is important to ensure that any previous stream is properly released and that the video element is ready for a new stream. It helps prevent issues with lingering streams or memory leaks, especially if the user retakes photos multiple times in a session. By setting srcObject to null, you ensure that the video element is clean and ready to receive a new MediaStream when startCamera is called again. 
        }
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({// request camera access from the user's web browser and if access is allowed then open camera
                video: {facingMode: 'user'},// Front-facing camera environment = back camera
            });
            streamRef.current = mediaStream;// This holds a referece to point to the camera when accessed. It stores the stream for later cleanup (e.g., stopping tracks). just saves its pointer (reference) so you can later access that same object from anywhere in your component
            setStream(mediaStream);// This holds a referece to point to the camera when accessed. It stores the stream for later cleanup (e.g., stopping tracks). just saves its pointer (reference) so you can later access that same object from anywhere in your component
            if(videoRef.current) {// This is the actual <video> DOM element that you placed somewhere in your JSX (e.g., <video ref={videoRef} autoplay playsInline />).
                videoRef.current.srcObject = mediaStream;//A built‑in property of HTML <video> elements. When you assign a MediaStream object to it, the browser immediately starts rendering the stream’s video track inside that element
            } 
        } catch (error) {
            console.error('Error starting camera:', error,  ' User denied access to camera');
        }
    };

    //Capture a photo from Video stream
    const takePhoto = () => {
        const video = videoRef.current;
        if(!video) return;

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth; //set the canvas width to the video width which is based on the actual video dimensions or camera settings
        canvas.height = video.videoHeight;//set the canvas height to the video height which is based on the actual video dimensions or camera settings
        canvas.getContext('2d')?.drawImage(video, 0, 0)//this checks of the canvas context exists
        //Draws the current frame of the <video> element onto the canvas. video = the HTMLVideoElement. 0, 0 = top-left on the canvas
   
        canvas.toBlob((blob) => {//toBlob takes a callback function that will be called with the generated blob
            
            if(!blob) {
                console.error('Failed to create blob from canvas');
                return;
            }
            
            // User blob as needed (e.g., upload it, display or save it)
            if (photoUrl) URL.revokeObjectURL(photoUrl);//This checks if there is an existing photoUrl (which is a string that holds the URL of the previously captured photo). 
            // If it exists, it calls URL.revokeObjectURL(photoUrl) to release the memory associated with that URL. This is important to prevent memory leaks, especially if the user takes multiple photos in a session. After revoking the old URL, you can safely create a new one for the new blob.
            const url = URL.createObjectURL(blob);
            setPhotoUrl(url);//Creates a new one and newly created URL into React state (photoUrl)
                            //This will create a rerender of the component, and you can use the photoUrl to display the captured photo in an <img> element or upload it to a server as needed.
        }, 'image/jpeg');// this specifies the image format for the generated blob

    };

    const handleRetakePhoto = () => {
        // clearing old photo data and URL to free up memory and reset the state for a new photo capture. This is important for performance and to prevent memory leaks, especially if the user takes multiple photos in a session.
        if( photoUrl) {
            URL.revokeObjectURL(photoUrl);
        }
        setPhotoUrl(null);

        //2. stop any existing camera stream (important)
        if (streamRef.current) {
            streamRef.current.getTracks()//get all the tracks (video and audio) from the stream
            .forEach(track => track.stop());//stop each track to release the camera and microphone resources
            streamRef.current = null;// set back to null .Clear the stream reference after stopping the tracks to ensure that it doesn't hold onto any old stream data. This is a good practice to prevent accidental reuse of an old stream and to free up memory.
        }
        startCamera();// start up the camera again
    };

    const handleSubmitPhoto = async () => {
        if (streamRef.current) {
            streamRef.current.getTracks()//get all the tracks (video and audio) from the stream
            .forEach(track => track.stop());//stop each track to release the camera and microphone resources
            streamRef.current = null;// set back to null .Clear the stream reference after stopping the tracks to ensure that it doesn't hold onto any old stream data. This is a good practice to prevent accidental reuse of an old stream and to free up memory.
        }

        if(!photoUrl) return;
        setIsUploading(true);
        setError(null);
        try {
            // convert the blob URL to a Base64 string or a File object as needed for your upload logic
            const blobReponse = await axios.get(photoUrl, {
                responseType: 'blob' // Important: tells axios to return a Blob
            });
            const blob = blobReponse.data; // This is the Blob object that you can use to create a File or FormData for uploading

            // Once blob is obtained, convert it to base64 string
            const base64String = await new Promise<string>((resolve, reject )=> {
                const reader = new FileReader(); // creates a new instance of fileReader object. it works similar to a new Promise that runs an async callback function 
                reader.onloadend = () => { //The Finalization Even - It fires always, whether the file was read successfully, it failed with an error, or it was aborted by the user
                    const base64 = (reader.result as string).split(',')[1]; // this takes result which is a data URL (data:image/png;base64,iVBORw0KGg...) and split it at the comma (",")  which then returns an array with ["data:image/png;base64","iVBORw0KGg..."]
                    // then we take the returned array and chain [1] to point to the 2nd element which is the base64 string ["iVBORw0KGg..."] and resolve that string as the result of the FileReader operation which is async call to the reader.readAsDataURL(blob) which is a brwoser API that reads the content of the blob and when it's done it triggers the onloadend event which then executes the callback function to resolve the base64 string. If there is an error during the reading process, it will reject the promise with the error.
                    resolve(base64);
                };
                // If there is an error during the reading process, it will reject the promise with the error.
                reader.onerror = reject; // If there is an error during the reading process, it will reject the promise with the error.
                reader.readAsDataURL(blob); // This is a FileReader method call that converts a blob into a base64 data URL.Takes a blob (binary file data) and converts it to a base64-encoded data URL string.

            });

            // axios POST request to upload the photo to your server or API endpoint
            const apiResponse = await axios.post(
                "/api/skinstric/phaseTwo", // Your API endpoint for handling the photo upload
                { image: base64String},
                {
                    headers: {
                        "Content-Type": "application/json", //Axios usually sets this automatically when using FormData, but you can be explicit
                    },
                }
            );

            console.log("API Response:", apiResponse.data);
            router.push("/select"); // Navigate to the next page after successful upload
        
        } catch (err: any) {
            setError(err?.response?.data?.message || 'Failed to upload photo');
        } finally {
            setIsUploading(false);
        }
    }

    useEffect(() => {
        startCamera();// This will run once when the component mounts and start the camera
        
        // Stops the camera when the component unmounts (cleanup function).
        // Destructor = cleanup function to stop the camera when the component unmounts
        // return is always a cleanup function when using useEffect. It will be called when the component unmounts or before the effect runs again if the dependencies change (in this case, there are no dependencies, so it will only run on unmount).
        return () => {
            if (streamRef.current) {// Check if the stream exists before trying to stop itChecks if stream exists – stream is expected to be a MediaStream object (from getUserMedia or getDisplayMedia).
            
            //tracks are the individual media tracks (video and audio) that make up the stream. Each track represents a single media source (e.g., a video track from the camera or an audio track from the microphone). When you call getUserMedia, it returns a MediaStream object that contains one or more tracks based on the constraints you specified (e.g., video: true for a video track).
            streamRef.current.getTracks().forEach(track => track.stop());// If the stream exists, 
            // this line gets all the tracks (video and audio) from the stream and 
            // stops each one. This is important for releasing the camera and 
            // microphone resources when the component is no longer in use. 
            }
        }

    }, []);




    //     let stream = null; // Initialize the stream variable so we can use it anywhere in the function

    // const constraints = {
    //     video: true
    // }
  
    // const getImageStream = async () => {
    //     try {
    //         stream = await navigator.mediaDevices.getUserMedia(constraints);
    //     } catch (error) {
    //         //user denied access to constraints (camera)
    //         console.error('Error getting image stream:', error, 'User denied access to camera');
    //     }
    // }
  return (
    <>camera --- 
        {!photoUrl && 
            <div>
                <video ref={videoRef} autoPlay playsInline />
                <button onClick={takePhoto} className='cursor-pointer'>Take Photo</button>
            </div>
        }
        {photoUrl && <>
                <img src={photoUrl} alt="Captured Photo" />
                <span onClick={handleRetakePhoto} className='cursor-pointer'>retake photo</span>
                <span onClick={handleSubmitPhoto} className='cursor-pointer'>Use photo </span>
            </>
        }
    </>
  )
}
