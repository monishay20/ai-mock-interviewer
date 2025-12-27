"use server";

import { db } from "@/utils/db";
import { UserAnswer } from "@/utils/schema";
import moment from "moment";

export async function saveUserAnswer(data) {
  try {
    const resp = await db.insert(UserAnswer).values({
      mockIdRef: data.mockIdRef,
      question: data.question,
      correctAns: data.correctAns,
      userAns: data.userAns,
      feedback: data.feedback,
      rating: data.rating,
      userEmail: data.userEmail,
      createdAt: moment().format("DD-MM-YYYY"),
    });

    return { success: true };
  } catch (error) {
    console.error("DB Error:", error);
    return { success: false, error };
  }
}
