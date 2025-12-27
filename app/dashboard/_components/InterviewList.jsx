"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useUser } from "@clerk/nextjs";
import { getInterviewList } from "@/app/actions/getInterviewList";
import InterviewItemCard from "./InterviewItemCard";

function InterviewList() {
  const { user } = useUser();
  const [interviewList, setInterviewList] = useState([]);

 const loadInterviews = useCallback(async () => {
  if (!user?.primaryEmailAddress?.emailAddress) return;
  const data = await getInterviewList(user.primaryEmailAddress.emailAddress);
  setInterviewList(data);
}, [user]);

useEffect(() => {
  loadInterviews();
}, [loadInterviews]);


  return (
    <div>
      <h2 className="font-medium text-xl">Previous Mock Interview</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3">
            {interviewList&&interviewList.map((interview,index) => (
                <InterviewItemCard
                interview = {interview}
                key={index} />
            ))}
        </div>  
    </div>
  );
}

export default InterviewList;

