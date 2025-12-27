'use client'
import React, { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import ReactMarkdown from "react-markdown";
import { getGeminiResponse } from "@/utils/GeminiAIModal";
import { LoaderCircle } from 'lucide-react'
import { useUser } from '@clerk/nextjs'
import { saveMockInterview } from "@/app/actions/saveMockInterview";
import { useRouter } from 'next/navigation'

export default function AddNewInterview() {

  const [openDialog,setOpenDialog] = useState(false)
  const [jobPosition,setJobPosition]=useState("");
  const [jobDesc,setJobDesc]=useState("");
  const [jobExperience,setJobExperience]=useState("");
  const [mockContent, setMockContent] = useState("");
  const [loading, setLoading] = useState(false)
  const router = useRouter();
  const {user} = useUser();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submit clicked!", { jobPosition, jobDesc, jobExperience });
    setLoading(true);
    setMockContent("");

    let responseText = "";
    let resp = null; 
    let cleanedText = "";

    try {
    // 1️⃣ Get AI response
    responseText = await getGeminiResponse(jobPosition, jobDesc, jobExperience); // ✅ directly a string

    // 2️⃣ Clean triple backticks
    cleanedText = responseText.replace(/```json|```/g, "").trim();

    // 3️⃣ Parse safely
    let parsed = [];
    try {
      parsed = JSON.parse(cleanedText);
      console.log("Parsed JSON:", parsed);
    } catch (err) {
      console.warn("Could not parse AI response as JSON:", err);
    }

    setMockContent(cleanedText);
    console.log("Raw AI response:", cleanedText);
    console.log("Extracted text:", cleanedText);

  } catch (err) {
    setMockContent("Error: " + err.message);
    console.error("Gemini API Error:", err);
    setLoading(false);
    return; // Stop if Gemini fails
  }

    try {
    if (cleanedText) {
      const resp = await saveMockInterview({
        mockContent: cleanedText,
        jobPosition,
        jobDesc,
        jobExperience,
        userEmail: user?.primaryEmailAddress?.emailAddress,
      });

      console.log("Inserted Id:", resp);
    } else {
      console.error("ERROR: cleanedText is empty or undefined");
      setLoading(false);
      return;
    }
    
    } catch (err) {
        console.error("Database insert error:", err);
        setLoading(false);
        return;
    }

    if (resp && resp[0]?.mockId) {
      setOpenDialog(false);
      router.push(`/dashboard/interview/${resp[0].mockId}`);
    }

    setLoading(false);
  };

  return (
    <div>
      <div className='p-10 border rounded-lg cursor-pointer bg-primary'
      onClick={()=>setOpenDialog(true)}
      >
       <h2 className='font-bold text-lg text-center'>+ Add New</h2>
      </div>
      <Dialog open={openDialog} onOpenChange={setOpenDialog}>

      <DialogContent className='max-w-2xl'>
        <DialogHeader>
          <DialogTitle className='text-2xl'>Tell us more about your job interviewing</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit}>

            <div>
              <DialogDescription>
            <div>
              <h2>Add Details about your job position/role, job description and years of experience</h2>

                <div className='mt-7 my-2'>
                  <label>Job Role/Job Position</label>
                  <Input value={jobPosition
              
                  } placeholder='ex. Full Stack Developer' required
                  onChange={(event)=>setJobPosition
           
              (event.target.value)}
                  /> 
                </div>
                <div className='my-3'>
                  <label>Job Description/Tech Stack (In Short)</label>
                  <Textarea value={jobDesc} placeholder='ex. React, Angular, NodeJs, MySql, etc.' required
                  onChange={(event)=>setJobDesc(event.target.value)}
                  /> 
                </div>
                <div className='mt-7 my-2'>
                  <label>Years of Experience</label>
                  <Input value={jobExperience} placeholder='3' type='number' max='50' required
                  onChange={(event)=>setJobExperience(event.target.value)}
                  /> 
                </div>
            </div>
            </DialogDescription>
            </div>

            <div className='flex gap-6 justify-end'>
              <Button variant='ghost' onClick={()=>setOpenDialog(false)}>Cancel</Button>

              <Button type='submit' as="button" disabled={loading}>
                 {loading ?
                 <>
                  <LoaderCircle className='animate-spin'/> &quot;Generating...&quot; 
                </>: "Start Interview"}
              </Button>
            </div>
            </form>
      </DialogContent>
    </Dialog>
    </div>
  )
}

// export default AddNewInterview




