// utils/GeminiAIModal.js
export async function getGeminiResponse(jobPosition, jobDesc, jobExperience) {
  try {
    console.log("Calling API with:", { jobPosition, jobDesc, jobExperience });

    // Absolute URL ensures fetch reaches Next.js API route
    const res = await fetch(`${window.location.origin}/api/gemini`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobPosition, jobDesc, jobExperience }),
    });

    const data = await res.json();
    console.log("API response:", data);

    // Adjust to match backend
    if (data.error) throw new Error(data.error);

    return data.result || data.text || "No response received";
  } catch (err) {
    console.error("Error in getGeminiResponse:", err);
    return "Error: " + err.message;
  }
}
