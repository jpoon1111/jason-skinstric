"use client";

import { useEffect, useState } from "react";
import { useRef } from "react";
import { useSubmitPhoto } from "../lib/useSubmitPhoto";
import Image from "next/image";
import Link from "next/link";
import TakePictureIcon from "../assets/ui/takePictureIcon.png";
import BackBtnWhite from "../components/BackBtnWhite";
import LoadingDots from "./ui/LoadingDots";

export default function CameraUpload() {

    const [photoUrl, setPhotoUrl] = useState<string | null>(null);

    const { submit, isUploading, error: submitError } = useSubmitPhoto();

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


    // Start the camera whenever there's no photo (on mount and after Retake)
    useEffect(() => {
        if (!photoUrl) startCamera();
    }, [photoUrl]);

    // Stop the camera only when the component unmounts
    useEffect(() => {
        return () => {
            streamRef.current?.getTracks().forEach(track => track.stop());
        };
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
    <div className="relative h-[92vh] w-screen overflow-hidden bg-gray-900">

      {/* Error messages */}
      {(submitError || cameraError ) && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md">
          <p>{submitError || cameraError }</p>
          {cameraError && (
            <button onClick={startCamera} className="underline cursor-pointer text-sm">
              Try again
            </button>
          )}
        </div>
      )}

      {/* Camera view */}
      {!photoUrl && (
        <div className="absolute inset-0 z-10">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`absolute inset-0 w-full h-full object-cover ${cameraError ? "hidden" : ""}`}
          />

          {/* Take picture button, vertically centered on the right */}
          {!cameraError && (
            <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex items-center space-x-3">
              <div className="font-semibold text-sm leading-[14px] text-[#FCFCFC] hidden sm:block">TAKE PICTURE</div>
              <button
                type="button"
                onClick={takePhoto}
                aria-label="Take picture"
                className="hover:scale-105 ease-in-out duration-300 cursor-pointer"
              >
                <Image src={TakePictureIcon} alt="" width={60} height={60} className="w-16 h-16" />
              </button>
            </div>
          )}

          {/* Tips text at the bottom */}
          <div className="absolute bottom-30 sm:bottom-40 left-0 right-0 text-center z-20">
            <p className="text-sm mb-2 leading-6 text-[#FCFCFC]">
              TO GET BETTER RESULTS MAKE SURE TO HAVE
            </p>
            <div className="flex justify-center space-x-8 text-xs leading-6 text-[#FCFCFC]">
              <p>◇ NEUTRAL EXPRESSION</p>
              <p>◇ FRONTAL POSE</p>
              <p>◇ ADEQUATE LIGHTING</p>
            </div>
          </div>

        
        </div>
      )}

      {/* Preview */}
      {photoUrl && (
        <div className="absolute inset-0 z-10">
          <img
            src={photoUrl}
            alt="Captured selfie"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute top-40 left-0 right-0 text-center text-sm leading-6 uppercase text-[#FCFCFC]">
            GREAT SHOT!
          </div>

          <div className="absolute bottom-40 sm:bottom-16 left-0 right-0 flex flex-col items-center z-20">
            <h2 className="text-lg font-semibold mb-5 md:mb-7 text-[#FCFCFC] drop-shadow-md">Preview</h2>
            <div className="flex justify-center space-x-6">
              <button
                onClick={handleRetakePhoto}
                disabled={isUploading}
                className="px-4 py-1 bg-gray-200 text-gray-800 cursor-pointer hover:bg-gray-300 shadow-md text-sm"
              >
                Retake
              </button>
              <button
                onClick={handleSubmitPhoto}
                disabled={isUploading}
                className="px-6 py-2 bg-[#1A1B1C] text-[#FCFCFC] cursor-pointer hover:bg-gray-800 shadow-md text-sm"
              >
                {isUploading ? "Uploading..." : "Use This Photo"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Back button */}
      <div className="absolute md:bottom-8 bottom-60 left-8 z-20">
        <Link href="/result">
          <BackBtnWhite />
        </Link>
      </div>

      {/* Loading overlay */}
      {isUploading && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-[#FCFCFC] opacity-50 p-6 rounded-lg shadow-lg text-center">
            <p className="text-xl animate-pulse">ANALYZING IMAGE...</p>
            <LoadingDots />
          </div>
        </div>
      )}
    </div>
  );
}