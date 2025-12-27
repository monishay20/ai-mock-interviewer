"use client";

import React, { useState, useEffect } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronsUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function FeedbackClient({ feedbackList }) {
  const [list, setList] = useState([]);
  const router = useRouter();

  useEffect(() => {
    console.log("Feedback Data:", feedbackList);
    setList(feedbackList);
  }, [feedbackList]);

  return (
    <div>

      {feedbackList?.Length==0?
        <h2 className="font-bold text-xl text-gray-500">No Interview Feedback Record Found</h2>
        :
      <>
        <h2 className="text-3xl font-bold text-green-500">Congratulations!</h2>
        <h2 className="font-bold text-2xl">Here is your interview feedback</h2>

        <h2 className="text-primary font-lg my-3">
          Your overall interview rating: <strong>7/10</strong>
        </h2>

        <h2 className="text-sm text-gray-900">
          Below are your interview questions, your answers and feedback.
        </h2>
        {feedbackList&&feedbackList.map((item,index)=>(
          <Collapsible key={index}>
              <CollapsibleTrigger className="p-2 bg-secondary rounded-lg flex justify-between my-2 text-left gap-7 w-full"> 
              {item.question} <ChevronsUpDown className="h-5 w-5"/>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex flex-col gap-2">
                  <h2 className="text-red-500 p-2 border rounded-lg"><strong>Rating:</strong>{item.rating}</h2>
                  <h2 className="p-2 border rounded-lg bg-red-50 text-sm"><strong>Your Answer :</strong>{item.userAnswer}</h2>
                  <h2 className="p-2 border rounded-lg bg-green-50 text-sm"><strong>Correct Answer :</strong>{item.correctAns}</h2>
                  <h2 className="p-2 border rounded-lg bg-blue-50 text-sm"><strong>Feedback :</strong>{item.feedback}</h2>
                </div>
              </CollapsibleContent>
          </Collapsible>
        ))}
      </> }

      <Button onClick={()=>router.replace('/dashboard')}>Go Home</Button>
    </div>
  );
}



// "use client";

// import React, { useEffect } from "react";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "@/components/ui/accordion";

// export default function FeedbackClient({ feedbackList }) {

//   useEffect(() => {
//     console.log("Feedback length:", feedbackList?.length);
//     console.log("Feedback Data:", feedbackList);
//   }, [feedbackList]);

//   return (
//     <div>
//       <h2 className="text-3xl font-bold text-green-500">Congratulations!</h2>
//       <h2 className="font-bold text-2xl">Here is your interview feedback</h2>
//       <h2 className="text-primary font-lg my-3">
//         Your overall interview rating: <strong>7/10</strong>
//       </h2>

//       <h2 className="text-sm text-gray-900 mb-4">
//         Below are your interview questions, your answers and feedback.
//       </h2>

//       <Accordion type="multiple" className="w-full">
//         {feedbackList?.map((item, index) => (
//           <AccordionItem key={index} value={`item-${index}`}>
//             <AccordionTrigger>
//               {item.question}
//             </AccordionTrigger>

//             <AccordionContent>
//               <p className="text-sm text-gray-700">
//                 <strong>Your Answer:</strong> {item.userAnswer}
//               </p>
//               <p className="text-sm text-green-700 mt-2">
//                 <strong>Feedback:</strong> {item.feedback}
//               </p>
//             </AccordionContent>
//           </AccordionItem>
//         ))}
//       </Accordion>
//     </div>
//   );
// }
