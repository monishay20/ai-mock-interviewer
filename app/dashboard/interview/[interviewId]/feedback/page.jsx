// app/dashboard/interview/[interviewId]/feedback/page.jsx

import { db } from "@/utils/db";
import { UserAnswer } from "@/utils/schema";
import { eq } from "drizzle-orm";
import FeedbackClient from "./FeedbackClient";

export default async function FeedbackPage({ params }) {
  const result = await db
    .select()
    .from(UserAnswer)
    .where(eq(UserAnswer.mockIdRef, params.interviewId))
    .orderBy(UserAnswer.id);

  return <FeedbackClient feedbackList={result} />;
}

export const revalidate = 0; 