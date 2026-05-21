export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { jobTitle } = req.body;
  if (!jobTitle) {
    return res.status(400).json({ error: 'Job title is required' });
  }

  // Safely read the API key from the Node.js secure environment
  const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
  if (!OPENROUTER_API_KEY) {
    return res.status(500).json({ error: 'Server configuration error (API Key missing)' });
  }

  const prompt = `You are an expert HR Interviewer. Generate 3 thoughtful, high-signal behavioral interview questions for the role of: ${jobTitle}. Return only the numbered list of questions with no additional text.`;

  const models = [
    "google/gemma-4-26b-a4b-it:free",
    "meta-llama/llama-3.3-70b-instruct:free",
    "minimax/minimax-m2.5:free",
    "qwen/qwen3-next-80b-a3b-instruct:free",
    "nvidia/nemotron-3-nano-30b-a3b:free",
  ];

  let text;
  let success = false;
  let lastError = null;
  let lastStatus = null;

  // We perform the fallback logic entirely on the server
  for (const currentModel of models) {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: currentModel,
          messages: [{ role: "user", content: prompt }]
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        lastError = errorData.error?.message || response.statusText;
        lastStatus = response.status;
        console.warn(`[Backend API] Model ${currentModel} failed: ${lastError}`);
        continue; // Try the next model
      }

      const data = await response.json();
      text = data.choices[0].message.content;
      success = true;
      console.log(`[Backend API] Successfully generated using model: ${currentModel}`);
      break; 
    } catch (err) {
      console.warn(`[Backend API] Error with model ${currentModel}:`, err);
      lastError = err.message;
    }
  }

  if (!success) {
    return res.status(502).json({ error: `All models failed. Last error: ${lastStatus} - ${lastError}` });
  }

  // Parse the output into a clean array
  const questions = text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.match(/^(\d+\.|\*\*\d+\.\*\*)/))
    .map(line => line.replace(/^(\d+\.|\*\*\d+\.\*\*)\s*/, ''));

  const finalQuestions = questions.length >= 3 ? questions.slice(0, 3) : text.split('\n').filter(l => l.trim()).slice(0, 3);
  
  // Return the secure, parsed response to our frontend
  return res.status(200).json({ questions: finalQuestions });
}