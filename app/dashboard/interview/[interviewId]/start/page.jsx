
"use client";
import { getInterviewDetails } from "@/app/actions/getInterviewDetails";
import React, { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import QuestionsSection from "./_components/QuestionsSection";
import RecordAnswerSection from "./_components/RecordAnswerSection";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function StartInterview({ params }) {
  const [interviewData, setInterviewData] = useState(null);
  const [mockInterviewQuestions, setMockInterviewQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeQuestionIndex,setActiveQuestionIndex] = useState(0);

  /**
   * Fetch Interview Details by Interview ID
   */
 const fetchInterviewDetails = useCallback(async () => {
  try {
    const result = await getInterviewDetails(params.interviewId);
    console.log("Fetched data:", result);

    if (result && result.length > 0) {
      const data = result[0];
      setInterviewData(data);

      if (data.jsonMockResp) {
        try {
          // Clean any leftover ```json or ``` fences
          const cleanedResp = data.jsonMockResp.replace(/```json|```/g, "").trim();

          console.log("Cleaned Mock JSON:", cleanedResp);
          const parsedResp = JSON.parse(cleanedResp);
          console.log("Parsed Mock Response:", parsedResp);

          setMockInterviewQuestions(parsedResp);
        } catch (err) {
          console.error("Error parsing cleaned JSON mock response:", err);
        }
      }

    } else {
      console.warn("No interview data found for ID:", params.interviewId);
    }
  } catch (error) {
    console.error("Error fetching interview details:", error);
  } finally {
    setLoading(false);
  }
}, [params.interviewId]);


 useEffect(() => {
    if (params?.interviewId) {
      fetchInterviewDetails();
    }
  }, [fetchInterviewDetails]);


  if (loading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <Loader2 className="animate-spin text-blue-600 w-8 h-8" />
        <span className="ml-3 text-blue-600 font-medium">Loading Interview...</span>
      </div>
    );
  }

  if (!interviewData) {
    return (
      <div className="flex justify-center items-center h-[80vh] text-gray-500">
        No interview data found. Please go back and try again.
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-col-1 md:grid-cols-2 gap-10">
      {/* Questions */}

      <QuestionsSection
      mockInterviewQuestions={mockInterviewQuestions} 
      activeQuestionIndex = {activeQuestionIndex}
      />

      {/* Video/Audio Recording */}
      <RecordAnswerSection 
        mockInterviewQuestions={mockInterviewQuestions} 
        activeQuestionIndex = {activeQuestionIndex}
        interviewData = {interviewData}
      />
      </div>
      <div className="flex justify-end gap-6">
        {activeQuestionIndex > 0 && <Button 
          onClick={() => setActiveQuestionIndex(activeQuestionIndex - 1)}>
          Previous Question
        </Button>}   

        {activeQuestionIndex!=mockInterviewQuestions?.length-1&& 
        <Button onClick={()=>setActiveQuestionIndex(activeQuestionIndex+1)}>
          Next Question
        </Button>}  

        {activeQuestionIndex === mockInterviewQuestions?.length-1&& 
        <Link href={'/dashboard/interview/'+interviewData?.mockId+"/feedback"}>
          <Button onClick={() => console.log("Interview Complete")}>
            End Interview
          </Button>
        </Link>}    
      </div>
    </div>
  );
}

export default StartInterview;

