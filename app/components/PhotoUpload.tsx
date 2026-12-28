"use client";

import React, {useState} from 'react';
import {useSubmitPhoto} from '../lib/useSubmitPhoto';
import { useModalContext } from "../utility/ModalContext";




export default function PhotoUpload({onChange, } : {onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;}) {

  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const { isModalOpen } = useModalContext();
  const { submit, isUploading, error } = useSubmitPhoto();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handlePhotoChange(e);   // saves the URL for the label
    onChange?.(e);          // still lets CameraUpload do its thing
  }
  
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

     
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(URL.createObjectURL(file));
  }

  return (
    <div className={`${isModalOpen ? "pointer-events-none" : "" }`}>  Upload a Photo &nbsp; 
        <input id="photo" type="file" accept="image/*" onChange={handleChange} hidden />
        <label htmlFor="photo" className="cursor-pointer border-black border-1 rounded-md px-2 py-1">
            {photoUrl ?? 'Select a Photo'}
        </label>

        {photoUrl && (
          <button onClick= {() => submit(photoUrl)} disabled={isUploading} className="cursor-pointer">
            {isUploading ? "Uploading..." : "Use photo"}
          </button>
          
        )}
        {error && <p> {error}</p>}

    </div>





  )
}