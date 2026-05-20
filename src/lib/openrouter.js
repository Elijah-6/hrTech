export async function generateQuestions(jobTitle) {
  try {
    // Instead of calling OpenRouter, we now call our secure local Serverless Function
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ jobTitle })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Server Error: ${response.status} - ${errorData.error || response.statusText}`);
    }

    const data = await response.json();
    return data.questions;
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
}