"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import axios from "axios";
import Link from "next/link";

export default function Testing() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const router = useRouter();

  const axiosCall = async () => {
    // Perform axios call here
    setLoading(true);
    setError(null);
    console.log("Making axios call...");

    try {
      console.log("Making an Axios call");
      const response = await axios.post("/api/skinstric/phaseOne", {
        name: name,
        location: location,
      });
      
      console.log(response.data);
      setIsComplete(true);

    } catch (err: any) {
      console.error("Axios call error:", err);
      setError(err?.response?.data?.message || "Something went wrong. Please try again." );
    } finally {
      setLoading(false);
      console.log(name, location);
      console.log("Axios call finished.");
    }
  };

  const handleSubmission = (e: React.SyntheticEvent<HTMLFormElement>) => {
    // Handle code submission logic here
    
    e.preventDefault();
    if(loading) return;//blocks dupe loading
    setError(null);

    if (step === 1) {
      if (!name.trim()) return; //trims the string and returns nothing if input is empty after trimming
      if (!/^[A-Za-z\s'-]+$/.test(name.trim())){
        setError("Please enter a valid name without numbers or special characters");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if(!location.trim()) return;
      if (!/^[A-Za-z\s,'-]+$/.test(location.trim())){ // trims the string and returns nothing if input is empty after trimming
        setError("Please enter a valid city without numbers or special characters");
        return;
      }
      //router.push(`/results?name=${name}&location=${location}`);
      axiosCall();
    }
  };
  
  const handleBack = () => {
    if (loading) return;
    setError(null);
    if (step === 2) {
      setStep(1);
      setIsComplete(false);
    } else {
      router.push("/");
    }
  }
  
  //https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne


  useEffect(() => {
    if (name) {
      console.log(name);
    }
    if (location) {
      console.log(location);
    }
  }, [name, location]);

  return (
    <>
      <Navbar />
      <button type="button" onClick={handleBack} className="cursor-pointer capitalize">
        back
      </button>
      {loading ? <p>Loading...</p> : null} 
      {error && <p>{error}</p>}

      {
          step === 2 && name && location && isComplete? (<>
            <p>All fields are filled. Making axios call.</p>
            <Link href="/results"> 
              <span>Proceed</span>
            </Link>
            </>
          ) :
      (<form onSubmit={handleSubmission}>
        {step === 1 && (
          <input
            type="text"
            placeholder="Please enter your name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
          />
        )}
        {/* onChange={handleNameChange}       */}
        {step === 2 && (
          <input
            type="text"
            placeholder="Enter your location..."
            value={location}
            onChange={(e) =>{
              setLocation(e.target.value)
            }}
            
            autoFocus
          />
        )}

      </form>)

        
        }

    </>
  );
}
