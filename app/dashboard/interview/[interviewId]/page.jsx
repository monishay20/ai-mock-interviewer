"use client";
import React, { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getInterviewDetails } from "@/app/actions/getInterviewDetails";
// import Webcam from "react-webcam";
import { Lightbulb, WebcamIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Webcam = dynamic(() => import("react-webcam"), {
  ssr: false,
});

function Interview({ params }) {
  const [interviewData, setInterviewData] = useState(null);
  const [webCamEnabled,setWebCamEnabled] = useState(false); 

  // useEffect(() => {
  //   console.log("Interview ID:", params.interviewId);
  //   GetInterviewDetails();
  // }, []);

  /**
   * use to get Interview Details by MockId/Interview Id
   */
  const GetInterviewDetails = useCallback(async () => {
  const result = await getInterviewDetails(params.interviewId);
  setInterviewData(result[0]);
}, [params.interviewId]);

useEffect(() => {
  console.log("Interview ID:", params.interviewId);
  GetInterviewDetails();
}, [GetInterviewDetails, params.interviewId]);


  return (
    <div className="flex flex-col">
      <h1 className="font-bold text-2xl text-white">Let&apos;s Get Started</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-white">

        <div className="flex flex-col my-5 gap-5">
          <div className="flex flex-col p-5 rounded-lg border gap-5">
            <h2 className="text-lg"><strong>Job Role/Job Position :</strong>{" "}
            {interviewData?.jobPosition || "Not found"} </h2>
            <h2 className="text-lg"><strong>Job Description/Tech Stack:</strong>{" "}
            {interviewData?.jobDesc || "Not found"} </h2>
            <h2 className="text-lg"><strong>Years of Experience:</strong>{" "}
            {interviewData?.jobExperience || "Not found"} </h2>
          </div>

          <div className="p-5 border rounded-lg border-yellow-300 bg-yellow-200 text-black">
            <h2 className="flex gap-2 items-center"><Lightbulb /><strong>Information</strong></h2>
            <h2 className="mt-3">{process.env.NEXT_PUBLIC_INFORMATION}</h2>
          </div>
        </div>

        <div>
          {webCamEnabled? <Webcam 
          onUserMedia={()=>setWebCamEnabled(true)}
          onUserMediaError={()=>setWebCamEnabled(false)}
          mirrored={true}
          style={{
            height:300,
            width:300
          }} />
          :
          <>
          <WebcamIcon className="h-72 w-full my-7 p-20 bg-primary rounded-lg border text-white" />
          <div className="flex justify-center">
            <Button variant='ghost' className="w-full" onClick={()=>setWebCamEnabled(true)}>Enable Web Cam and Microphone</Button>
          </div>
          </>
          }
        </div>

      </div>

      <div className="flex justify-end items-end my-5">
        <Link href={'/dashboard/interview/'+params.interviewId+'/start'}>
          <Button>Start Interview</Button>
        </Link>
        
      </div>
      
    </div>
  );
}

export default Interview;

