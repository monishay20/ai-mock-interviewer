import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // use Node.js runtime

export async function POST(req) {
  try {
     console.log("Gemini key loaded?", !!process.env.GEMINI_API_KEY);

    // Parse request JSON once
    const { jobPosition, jobDesc, jobExperience } = await req.json();
    console.log("Data received:", { jobPosition, jobDesc, jobExperience });

    // Validate inputs
    if (!jobPosition || !jobDesc || !jobExperience) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Create prompt
    const prompt = `job Role : ${jobPosition},job Description : ${jobDesc}. Based on this information generate 5 interview questions with answers in json format. give questions and answers as field in json.`;

    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Generate response
    const result = await model.generateContent(prompt);
   const text = result.response.text(); 
   
   console.log("✅ Gemini response generated successfully"); 
   
   // Return AI response 
   return NextResponse.json({ text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

