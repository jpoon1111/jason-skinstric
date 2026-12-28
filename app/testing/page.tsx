"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import DiamondSmall from "../assets/ui/Diamond-dark-small.png";
import DiamondLarge from "../assets/ui/Diamond-light-large.png";
import DiamondMedium from "../assets/ui/Diamond-medium-medium.png";
import Image from "next/image";
import BackBtn from "../components/BackBtn";
import AnimatedProcessBtn from "../components/AnimatedProcessBtn";

export default function Testing() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const router = useRouter();

  const axiosCall = async () => {
    setIsComplete(false);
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

  const handleSubmission = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    // Handle code submission logic here
    
    e.preventDefault();
    if(loading) return;//blocks dupe loading
    setError(null);

    //step 1: validate name
    if (step === 1) {
      if (!name.trim()) return; //trims the string and returns nothing if input is empty after trimming
      if (!/^[A-Za-z\s'-]+$/.test(name.trim())){
        setError("Please enter a valid name without numbers or special characters");
        return;
      }
      setStep(2);
    } 
    
    //step 2: validate city
    if (step === 2) {
      if(!location.trim()) return;
      if (!/^[A-Za-z\s,'-]+$/.test(location.trim())){ // trims the string and returns nothing if input is empty after trimming
        setError("Please enter a valid city without numbers or special characters");
        return;
      }
      
      
      await axiosCall();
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

  //styles
  const inputClassName = "text-5xl sm:text-6xl font-normal text-center bg-transparent border-b border-black focus:outline-none w-[372px] sm:w-[432px] pt-1 tracking-[-0.07em] leading-[64px] text-[#1A1B1C] appearance-none z-10";

  return (
    <>
      <main className="min-h-[90vh] flex flex-col items-center justify-center bg-white text-center">
        
        {/* Top-left label */}
        <div className="absolute top-16 left-9 text-left">
          <p className="font-semibold text-xs uppercase">
            to start analysis
          </p>
        </div>

        <div className="relative flex flex-col items-center justify-center mb-40 w-full h-full">
          {!isComplete && !loading && (
            <p className="text-sm text-gray-400 tracking-wider uppercase mb-1">
              click to type
            </p>
          )}

          {isComplete ? (
            <div className="flex flex-col items-center gap-4 z-10">
              <p className="text-2xl font-normal text-[#1A1B1C] tracking-wide">
                Thank you!
              </p>
              <p className="text-lg text-gray-600">
                Proceed for the next step
              </p>
            </div>
          ) : loading ? (
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-lg text-gray-500 mb-2">
                Processing submission
              </p>
              <div className="flex items-center justify-center space-x-4 py-8">
                <div className="w-2 h-2 rounded-full bg-[#1A1B1C] animate-[bounce_1s_infinite_0ms] opacity-30"></div>
                <div className="w-2 h-2 rounded-full bg-[#1A1B1C] animate-[bounce_1s_infinite_250ms] opacity-30"></div>
                <div className="w-2 h-2 rounded-full bg-[#1A1B1C] animate-[bounce_1s_infinite_500ms] opacity-30"></div>
              </div>
            </div>
          ) : (
            <form className="relative z-10" onSubmit={handleSubmission}>
              <div className="flex flex-col items-center">
                {error && (
                  <p className="text-red-500 text-sm mb-2">{error}</p>
                )}
              </div>
              {step === 1 && (
                <input
                  type="text"
                  placeholder="Introduce Yourself"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                  className={inputClassName}
                />
              )}
              {step === 2 && (
                <input
                  type="text"
                  placeholder="your city name"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                  }}
                  autoFocus
                  className={inputClassName.replace(
                    "w-[372px] sm:w-[432px]",
                    "w-[400px] sm:w-[460px]"
                  )}
                />
              )}

              <button type="submit" className="sr-only capitalize">
                submit
              </button>
            </form>
          )}
          {/* Three diamond images go here */}
          <Image src={DiamondLarge} alt="Diamond Large" width={762} height={762} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[480px] h-[480px] md:w-[762px] md:h-[762px] max-w-none animate-spin-slow rotate-190"/>
            
          <Image src={DiamondMedium} alt="Diamond Medium" width={682} height={682} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 max-w-none w-[400px] h-[400px] md:w-[682px] md:h-[682px] animate-spin-slower rotate-185"/>
        
          <Image src={DiamondSmall} alt="Diamond Small" width={602} height={602} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 max-w-none w-[320px] h-[320px] md:w-[602px] md:h-[602px] animate-spin-slowest"></Image>

        </div>

        <div className="absolute bottom-38.5 md:bottom-8 w-full flex justify-between md:px-9 px-13">
          <BackBtn onClick={handleBack} />
          {isComplete && (
            <Link href="/result" className="inline-block">
              <AnimatedProcessBtn show={isComplete} />
            </Link>
          )}
        </div>
      </main>
      



    </>
  );
}
