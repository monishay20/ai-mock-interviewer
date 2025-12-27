"use server";

import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import moment from "moment";

export async function saveMockInterview({ mockContent, jobPosition, jobDesc, jobExperience, userEmail }) {
  const resp = await db
    .insert(MockInterview)
    .values({
      mockId: uuidv4(),
      jsonMockResp: mockContent,
      jobPosition,
      jobDesc,
      jobExperience,
      createdBy: userEmail,
      createdAt: moment().format("DD-MM-YYYY"),
    })
    .returning({ mockId: MockInterview.mockId });

  return resp;
}
