"use client";

import { useEffect, useState } from "react";
import { useRef } from "react";

import PhotoUpload from "./PhotoUpload";
import { useSubmitPhoto } from "../lib/useSubmitPhoto";


export default function CameraUpload() {

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);

    const { submit, isUploading, error: submitError } = useSubmitPhoto();

    const [error, setError] = useState<string | null>(null);
    const [cameraError, setCameraError] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const startCamera = async () => {
        if(videoRef.current) {
           videoRef.current.srcObject = null;// Clear the video element's source to reset it before starting a new stream. This is important to ensure that any previous stream is properly released and that the video element is ready for a new stream. It helps prevent issues with lingering streams or memory leaks, especially if the user retakes photos multiple times in a session. By setting srcObject to null, you ensure that the video element is clean and ready to receive a new MediaStream when startCamera is called again. 
        }
        try {
            // 1. Check browser camera supports camera
            if(!navigator.mediaDevices?.getUserMedia){
                setCameraError("This browser can't use the camera.You can upload a photo instead.");
                return;
            }
            // 2. Request camera access from the user
            const mediaStream = await navigator.mediaDevices.getUserMedia({// request camera access from the user's web browser and if access is allowed then open camera
                video: {facingMode: 'user'},// Front-facing camera environment = back camera
            });

            // 3. Stop previous camera stream

            streamRef.current?.getTracks().forEach(track => track.stop());// This stops any existing tracks (video/audio) from the previous stream to free up resources and prevent conflicts. It ensures that if the user retakes a photo or switches between camera modes, the old stream is properly terminated before starting a new one. This is important for performance and to avoid issues with multiple streams running simultaneously.
            streamRef.current = mediaStream;// This holds a referece to point to the camera when accessed. It stores the stream for later cleanup (e.g., stopping tracks). just saves its pointer (reference) so you can later access that same object from anywhere in your component
            setStream(mediaStream);// This holds a referece to point to the camera when accessed. It stores the stream for later cleanup (e.g., stopping tracks). just saves its pointer (reference) so you can later access that same object from anywhere in your component
            
            if(videoRef.current) {// This is the actual <video> DOM element that you placed somewhere in your JSX (e.g., <video ref={videoRef} autoplay playsInline />).
                videoRef.current.srcObject = mediaStream;//A built‑in property of HTML <video> elements. When you assign a MediaStream object to it, the browser immediately starts rendering the stream’s video track inside that element

            } 
            setCameraError(null)
        } catch (err:any) {
            console.error('Error starting camera:', err);

            if(err?.name === 'NotAllowedError'){
                setCameraError("Camera access was denied. Allow it in your browser settings, or upload a photo instead.");
            }
            else if(err?.name === "NotFoundError"){
                setCameraError("No camera was found on this device. You can upload a photo instead.");
            }
            else {
                setCameraError("Could not start the camera. You can upload a photo instead.");
            }

        }
    };

    //Capture a photo from Video stream
    const takePhoto = () => {
        const video = videoRef.current;
        if(!video?.videoWidth) return;

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth; //set the canvas width to the video width which is based on the actual video dimensions or camera settings
        canvas.height = video.videoHeight;//set the canvas height to the video height which is based on the actual video dimensions or camera settings
        canvas.getContext('2d')?.drawImage(video, 0, 0)//this checks of the canvas context exists
        //Draws the current frame of the <video> element onto the canvas. video = the HTMLVideoElement. 0, 0 = top-left on the canvas
   
        // Stop the camera after capturing the frame
        streamRef.current?.getTracks().forEach(track => track.stop());// This stops any existing tracks (video/audio) from the previous stream to free up resources and prevent conflicts. It ensures that if the user retakes a photo or switches between camera modes, the old stream is properly terminated before starting a new one. This is important for performance and to avoid issues with multiple streams running simultaneously.
        streamRef.current = null;// This clears the reference to the MediaStream object after stopping the tracks. It ensures that the component no longer holds onto the old stream, which helps prevent memory leaks and accidental reuse of an outdated stream. By setting it to null, you indicate that there is no active stream at this point, allowing for a fresh start if the user decides to retake a photo or start the camera again.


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

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        // 1. Grab the first file selected by the user, or undefined if they canceled
        const file = e.target.files?.[0];
        
        if(!file) return; // If no file was selected, exit the function early

        if(!file.type.startsWith('image/')) {
            setError('Please choose an image file.'); // Set State of an error message if the selected file is not an image
            return;
        }
        // Clear any previous error messages if the validation passes (return does not execute earlier to exit the function)
        setError(null);

        // 3. Stop the active webcam stream since the user is uploading a file instead
        if(streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());//stop each track(which is active devices being used) to release the camera and microphone resources
            streamRef.current = null; // Clear the stream reference after stopping the tracks to ensure that it doesn't hold onto any old stream data. This is a good practice to prevent accidental reuse of an old stream and to free up memory.
        }

    // 4. Free up browser memory from the previous preview URL (if any) to prevent memory leaks
    if(photoUrl) URL.revokeObjectURL(photoUrl);

    // 5. Create a temporary local URL for the new file and save it to the photo state
    setPhotoUrl(URL.createObjectURL(file));

    e.target.value =''; // Reset the input value to allow re-uploading the same file if needed
}


    const handleRetakePhoto = () => {
        if(isUploading) return;//This prevents the user from restarting the camera while an upload is in progress.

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
        if(isUploading) return;
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    
    if (!photoUrl) return;
    
    await submit(photoUrl);
    
    };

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

        {submitError && <p>{submitError}</p>}

        {!photoUrl && 
            <div>
                {cameraError && (
                    <>
                        <p>{cameraError}</p>
                        <button onClick={startCamera}
                            className='cursor-pointer'
                        >
                            Try again
                        </button>
                    </>
                )}

                <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    className={cameraError ? "hidden": ""}
                />

                {!cameraError && (
                    <button onClick={takePhoto} className='cursor-pointer'>Take Photo</button>
                )}
                <br />
                <PhotoUpload onChange={handleFileUpload} />
                
            </div>
        }
        {error && <p>{error}</p>}
        {photoUrl && <>
                <img src={photoUrl} alt="Captured Photo" />
                <button onClick={handleRetakePhoto} disabled={isUploading} className='cursor-pointer'>retake photo</button>
                <button onClick={handleSubmitPhoto} disabled={isUploading} className='cursor-pointer'>
                    {isUploading ? "Uploading..." : "Use Photo"}
                </button>
            </>
        }
    </>
  )
}
