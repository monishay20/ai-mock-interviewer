"use server";

import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { desc, eq } from "drizzle-orm";

export async function getInterviewList(email) {
  const result = await db
    .select()
    .from(MockInterview)
    .where(eq(MockInterview.createdBy, email))
    .orderBy(desc(MockInterview.id));

  // ✅ Convert BigInt → Number
  return result.map(item => ({
    ...item,
    id: Number(item.id),
  }));
}
