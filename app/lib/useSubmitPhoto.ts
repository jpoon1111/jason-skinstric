"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import axios from "axios";
import { submitPhoto } from "../lib/submitPhoto";
import { setImageUrl } from "./features/userSlice";

export function useSubmitPhoto() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (photoUrl: string) => {
    setIsUploading(true);
    setError(null);
    try {
      const blob = (await axios.get(photoUrl, { responseType: "blob" })).data;
      const apiResponse = await submitPhoto(blob);
        console.log("API Response:", apiResponse); // Log the API response for debugging    

      dispatch(setImageUrl(apiResponse.data));
      router.push("/select");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to upload photo");
    } finally {
      setIsUploading(false);
    }
  };

  return { submit, isUploading, error };
}