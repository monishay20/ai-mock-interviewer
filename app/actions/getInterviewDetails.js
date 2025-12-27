"use server";

import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { eq } from "drizzle-orm";

export async function getInterviewDetails(mockId) {
  try {
    const result = await db
      .select()
      .from(MockInterview)
      .where(eq(MockInterview.mockId, mockId));
    return result;
  } catch (err) {
    console.error("DB fetch error:", err);
    return [];
  }
}
