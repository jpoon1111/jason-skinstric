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
  const router = useRouter();

  const axiosCall = async () => {
    // Perform axios call here
    setLoading(true);
    console.log("Making axios call...");

    try {
      console.log("Making an Axios call");
      const response = await axios.post("/api/test", {
        name: name,
        location: location,
      });
      setTimeout(() => {
        setLoading(false);
        console.log(response.data);
      }, 2000);
    } catch (error) {
      console.error("Axios call error:", error);
    } finally {
      setLoading(false);
      console.log(name, location);
      console.log("Axios call finished.");
    }
  };

  const handleSubmission = (e: React.SyntheticEvent<HTMLFormElement>) => {
    // Handle code submission logic here
    e.preventDefault();
    if (step === 1) {
      if (!name.trim()) return; //trims the string and returns nothing if input is empty after trimming

      setStep(2);
    } else if (step === 2) {
      if (!location.trim()) return; // trims the string and returns nothing if input is empty after trimming
      //router.push(`/results?name=${name}&location=${location}`);
    }

    if (step === 2 && name && location) {
      console.log("All fields are filled. Making axios call.");

      axiosCall();
    }
  };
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
      {loading ? <p>Loading...</p> : null}
      <form onSubmit={handleSubmission}>
        {step === 1 && (
          <input
            type="text"
            placeholder="Please enter your name..."
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              console.log();
            }}
            autoFocus
          />
        )}
        {/* onChange={handleNameChange}       */}
        {step === 2 && (
          <input
            type="text"
            placeholder="Enter your location..."
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              console.log();
            }}
            autoFocus
          />
        )}

      </form>

        {
          step === 2 && name && location && (<>
            <p>All fields are filled. Making axios call.</p>
            <Link href="/results"> 
              <span>Proceed</span>
            </Link>
            </>
          )
        }

    </>
  );
}
