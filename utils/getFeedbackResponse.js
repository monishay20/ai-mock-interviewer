export async function getFeedbackResponse(prompt) {
  try {
    const res = await fetch(`${window.location.origin}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    const data = await res.json();

    if (data.error) throw new Error(data.error);
    return data.text;
  } catch (err) {
    console.error("Feedback API error:", err);
    return "Error: " + err.message;
  }
}
