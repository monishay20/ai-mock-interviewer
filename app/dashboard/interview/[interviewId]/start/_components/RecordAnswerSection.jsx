// 'use client'

// import { Button } from '@/components/ui/button'
// import { Mic } from 'lucide-react';
// import Image from 'next/image'
// import React, { useState, useEffect } from 'react'
// import { getFeedbackResponse } from "@/utils/getFeedbackResponse";
// import useSpeechToText from 'react-hook-speech-to-text';
// import Webcam from 'react-webcam'
// import { toast } from 'sonner';
// import { useUser } from '@clerk/nextjs';

// function RecordAnswerSection({mockInterviewQuestions,activeQuestionIndex,interviewData}) {
//   const [ready, setReady] = useState(false);
//   const [userAnswer, setUserAnswer] = useState("");
//   const [loading,setLoading] = useState(false);
//   const {user} = useUser();

//   // ✅ MUST COME FIRST (before using results in any effect)
//   const {
//     error,
//     interimResult,
//     isRecording,
//     results,
//     startSpeechToText,
//     stopSpeechToText,
//   } = useSpeechToText({
//     continuous: true,
//     useLegacyResults: false,
//   });

//   useEffect(() => {
//     if (typeof window !== 'undefined') {
//       setReady(true);
//     }
//   }, []);

//   // ✅ Append only the latest final transcript + log it
//   useEffect(() => {
//     console.log("Speech results:", results);

//     if (results.length > 0) {
//       const last = results[results.length - 1];
//       console.log("Last transcript:", last.transcript);

//       setUserAnswer((prev) => prev + " " + last.transcript);
//     }
//   }, [results]);

//   // useEffect(()=>{
//   //   if(!isRecording&&userAnswer.length>10){
//   //     UpdateUserAnswer();
//   //   }
//   // },[userAnswer])

//   const handleRecord = async () => {
//     try {
//       await navigator.mediaDevices.getUserMedia({ audio: true });

//       if (isRecording) {
//         stopSpeechToText();
//       } else {
//         setUserAnswer(""); 
//         startSpeechToText();
//       }
//     } catch (err) {
//       console.log("Mic permission error:", err);
//     }
//   };

//   if (!ready) return <div>Loading...</div>;

//   const StartStopRecording = async()=>{
//     if(isRecording){
//       // setLoading(true);
//       stopSpeechToText()
//       if(userAnswer?.length<10){
//         setLoading(false);
//         toast('Error while saving your answer, Please record again')
//         return; 
//       }

//       const feedbackPrompt = `
//         Question: ${mockInterviewQuestions[activeQuestionIndex]?.question}
//         User Answer: ${userAnswer}
//         Based on this, give a rating and feedback (areas of improvement)
//         in JSON format: { "rating": "", "feedback": "" }
//       `;

//       console.log("Feedback Prompt:", feedbackPrompt); console.log("Feedback Prompt:", feedbackPrompt);

//       // const result = await getFeedbackResponse(feedbackPrompt);

//       // const mockJsonResp = result.replace(/```json|```/g, "").trim();

//       // console.log(mockJsonResp);
//       // const jsonFeedback = JSON.parse(mockJsonResp);


//       const aiResponse = await getFeedbackResponse(feedbackPrompt);

//     console.log("Raw AI Response:", aiResponse);

//     // ✅ Clean JSON
//     const cleaned = aiResponse.replace(/```json|```/g, "").trim();

//     console.log("Cleaned JSON Text:", cleaned);

//     // ✅ Safely parse JSON
//     let jsonFeedback = {};
//     try {
//       jsonFeedback = JSON.parse(cleaned);
//       console.log("Parsed Feedback Object:", jsonFeedback);

//       // ⭐ EXACT VALUES YOU WANT IN CONSOLE
//       console.log("⭐ Rating:", jsonFeedback.rating);
//       console.log("⭐ Feedback:", jsonFeedback.feedback);

//       const resp = await db.insert(UserAnswer)
//       .values({
//         mockIdRef:interviewData?.mockId,
//         question:mockInterviewQuestions[activeQuestionIndex]?.question,
//         correctAns:mockInterviewQuestions[activeQuestionIndex]?.answer,
//         userAns:userAnswer,
//         feedback:jsonFeedback?.feedback,
//         rating:jsonFeedback?.rating,
//         userEmail:user?.primaryEmailAddress?.emailAddress,
//         createdAt:moment().format('DD-MM-YYYY')
//       })

//       if(resp){
//         toast('User Answer recorded successfully')
//       }
//       setUserAnswer('')
//       setLoading(false);

//     } catch (err) {
//       console.error("JSON Parse Error:", err);
//     }
//     }
//     else{
//       startSpeechToText();
//     }    
//   }

//   const UpdateUserAnswer = async()=>{

//     console.log(userAnswer)
//     setLoading(true)
//     const feedbackPrompt = `
//         Question: ${mockInterviewQuestions[activeQuestionIndex]?.question}
//         User Answer: ${userAnswer}
//         Based on this, give a rating and feedback (areas of improvement)
//         in JSON format: { "rating": "", "feedback": "" }
//       `;

//       console.log("Feedback Prompt:", feedbackPrompt); console.log("Feedback Prompt:", feedbackPrompt);


//       const aiResponse = await getFeedbackResponse(feedbackPrompt);

//     console.log("Raw AI Response:", aiResponse);

//     // ✅ Clean JSON
//     const cleaned = aiResponse.replace(/```json|```/g, "").trim();

//     console.log("Cleaned JSON Text:", cleaned);

//     // ✅ Safely parse JSON
//     let jsonFeedback = {};
//     try {
//       jsonFeedback = JSON.parse(cleaned);
//       console.log("Parsed Feedback Object:", jsonFeedback);

//       // ⭐ EXACT VALUES YOU WANT IN CONSOLE
//       console.log("⭐ Rating:", jsonFeedback.rating);
//       console.log("⭐ Feedback:", jsonFeedback.feedback);

//       const resp = await db.insert(UserAnswer)
//       .values({
//         mockIdRef:interviewData?.mockId,
//         question:mockInterviewQuestions[activeQuestionIndex]?.question,
//         correctAns:mockInterviewQuestions[activeQuestionIndex]?.answer,
//         userAns:userAnswer,
//         feedback:jsonFeedback?.feedback,
//         rating:jsonFeedback?.rating,
//         userEmail:user?.primaryEmailAddress?.emailAddress,
//         createdAt:moment().format('DD-MM-YYYY')
//       })

//       if(resp){
//         toast('User Answer recorded successfully')
//       }
//       setUserAnswer('')
//       setLoading(false);

//     } catch (err) {
//       console.error("JSON Parse Error:", err);
//     }
  
//   }

//   return (
//     <div style={{ padding: 20 }}>

//       <div className='flex flex-col mt-20 justify-center items-center bg-black rounded-lg p-5 relative'>
//         <Image 
//           src={'/webcam.jpg'} 
//           width={200} 
//           height={200}
//           className='absolute'
//           alt="webcam placeholder"
//         />
//         <Webcam 
//           mirrored={true}
//           style={{
//             height:300,
//             width:'100%',
//             zIndex:10,
//           }}
//         />
//       </div>

//       <Button 
//         disabled={loading}
//         onClick={StartStopRecording} 
//         style={{ padding: '10px 20px', marginTop: 10 }}
//       >
//         {isRecording ?
//           <h2 className='text-red-600 flex gap-2 items-center'>
//             <Mic /> Recording...
//           </h2> 
//           : 'Record Answer'}
//       </Button>

//       <Button onClick={() => console.log(userAnswer)}>
//         Show User Answer
//       </Button>

//     </div>
//   );
// }

// export default RecordAnswerSection;















'use client'

import { Button } from '@/components/ui/button'
import { Mic } from 'lucide-react';
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { getFeedbackResponse } from "@/utils/getFeedbackResponse";
import useSpeechToText from 'react-hook-speech-to-text';
import Webcam from 'react-webcam'
import { toast } from 'sonner';
import { useUser } from '@clerk/nextjs';

// ✅ FIX YOUR IMPORTS HERE
import { saveUserAnswer } from "@/app/actions/saveAnswer";

function RecordAnswerSection({ mockInterviewQuestions, activeQuestionIndex, interviewData }) {

  const [ready, setReady] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  // Speech-to-text hook
  const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
    setResults,
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
  });

  // Enable component only in client
  useEffect(() => {
    if (typeof window !== 'undefined') {
      setReady(true);
    }
  }, []);

  // Append only the final transcripts
  useEffect(() => {
    if (results.length > 0) {
      const last = results[results.length - 1];
      console.log("Transcript:", last.transcript);
      setUserAnswer((prev) => prev + " " + last.transcript);
    }
  }, [results]);

  // Handle recording toggle
  const handleToggleRecording = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      if (isRecording) {
        stopSpeechToText();
      } else {
        setUserAnswer("");
        startSpeechToText();
      }
    } catch (err) {
      console.log("Mic permission error:", err);
    }
  };

  if (!ready) return <div>Loading...</div>;

  // ---------- MAIN LOGIC ----------
  const StartStopRecording = async () => {
    if (!isRecording) {
      startSpeechToText();
      return;
    }

    // Stop recording
    stopSpeechToText();

    if (userAnswer.length < 10) {
      toast.error("Error saving answer. Please speak longer.");
      return;
    }

    setLoading(true);

    const prompt = `
      Question: ${mockInterviewQuestions[activeQuestionIndex]?.question}
      User Answer: ${userAnswer}
      Give rating + feedback in JSON:
      { "rating": "", "feedback": "" }
    `;

    console.log("Feedback Prompt:", prompt);

    const aiResponse = await getFeedbackResponse(prompt);

    console.log("Raw AI:", aiResponse);

    const cleaned = aiResponse.replace(/```json|```/g, "").trim();

    console.log("Clean JSON Text:", cleaned);

    let jsonFeedback = {};

    try {
      jsonFeedback = JSON.parse(cleaned);

      console.log("⭐ Rating:", jsonFeedback.rating);
      console.log("⭐ Feedback:", jsonFeedback.feedback);

      const resp = await saveUserAnswer({
        mockIdRef: interviewData?.mockId,
        question: mockInterviewQuestions[activeQuestionIndex]?.question,
        correctAns: mockInterviewQuestions[activeQuestionIndex]?.answer,
        userAns: userAnswer,
        feedback: jsonFeedback?.feedback,
        rating: jsonFeedback?.rating,
        userEmail: user?.primaryEmailAddress?.emailAddress
      });

      if (resp) toast.success("User Answer recorded successfully");

      setUserAnswer("");
      setResults([]);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      toast.error("AI returned invalid JSON");
    }
    setResults([]);
    setLoading(false);
  };

  return (
    <div style={{ padding: 20 }}>

      {/* CAMERA */}
      <div className='flex flex-col mt-20 justify-center items-center bg-black rounded-lg p-5 relative'>
        <Image 
          src={'/webcam.jpg'} 
          width={200} 
          height={200}
          className='absolute'
          alt="webcam placeholder"
        />
        <Webcam 
          mirrored
          style={{ height: 300, width: "100%", zIndex: 10 }}
        />
      </div>

      {/* RECORD BUTTON */}
      <Button 
        disabled={loading}
        onClick={StartStopRecording}
        className="mt-3"
      >
        {isRecording ? 
          <span className='text-red-600 flex gap-2 items-center'>
            <Mic /> Recording...
          </span>
        : "Record Answer"}
      </Button>

      {/* Show User Answer Button */}
      {/* <Button className="mt-3" onClick={() => console.log(userAnswer)}>
        Show User Answer
      </Button> */}

    </div>
  );
}

export default RecordAnswerSection;

