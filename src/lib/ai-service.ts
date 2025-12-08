import { OpenRouter } from "@openrouter/sdk";
import { ResumeData } from '@/types/resume';

const openrouter = new OpenRouter({
  apiKey: process.env.NEXT_PUBLIC_OPENROUTER_API_KEY, // Ensure this is handled securely
  httpReferer: "https://apexresume.com", // Required by OpenRouter
});

export async function transformResume(base64Pdf: string): Promise<ResumeData | null> {
  // 1. Send to AI
  // Switching to google/gemini-2.0-flash-exp:free as it has native PDF support via the API.
  // Amazon Nova and other vision models often reject PDF mime types in the image_url field.
  const stream = await openrouter.chat.send({
    model: "google/gemini-2.0-flash-exp:free",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "You are an elite resume architect. Analyze this PDF. Extract all data and 'upgrade' the content to be high-impact and action-oriented. Return ONLY a valid JSON string matching this schema (no markdown formatting, just raw JSON): { header: { name, title, email, phone, links }, summary, experience: [{ role, company, date, bullets }], education: [], skills: [] }."
          },
          {
            type: "image_url",
            imageUrl: {
              url: base64Pdf // Pass the base64 string here
            }
          }
        ]
      }
    ],
    stream: true // Keep streaming as requested
  });

  // 2. Handle Stream
  let fullResponse = "";
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) {
      fullResponse += content;
      // Optional: Update a "live typing" UI here if desired
    }
  }

  // 3. Parse & Return
  try {
    // Clean up the response if it contains markdown code blocks
    const cleanedResponse = fullResponse.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(cleanedResponse);
  } catch (e) {
    console.error("AI returned invalid JSON", fullResponse);
    return null;
  }
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
}
