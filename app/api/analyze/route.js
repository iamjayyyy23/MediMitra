import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

export async function POST(req) {
  try {
    const body = await req.json();
    const symptoms = body.symptoms;
    const language = body.language || 'en';

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const prompt = `
You are MediMitra AI healthcare assistant.

Analyze these symptoms:
${symptoms}

Return a JSON object with the following keys:
1. "analysis": A short markdown string containing:
   - Possible issue
   - Recommended specialist (MUST be written in Bengali with English name in brackets if language is Bengali, e.g., "সাধারণ চিকিৎসক (General Physician)" or "হৃদরোগ বিশেষজ্ঞ (Cardiologist)")
   - Urgency level
   - Basic precautions
2. "specialist": The EXACT specialty name in English from this list of supported specialties that best matches the symptom:
   - "Cardiologist"
   - "Pediatrician"
   - "General Physician"
   - "Orthopedic"
   - "Dermatologist"
   - "Neurologist"
   - "Gynecologist"
   - "ENT Specialist"
   - "Psychiatrist"
   - "Pulmonologist"
   - "Ophthalmologist"
   - "Urologist"
   - "Endocrinologist"
   - "Oncologist"
   - "Dentist"
   - "Nephrologist"
3. "isEmergency": A boolean value (true or false) indicating if these symptoms suggest an active, potentially life-threatening medical emergency requiring immediate medical intervention (e.g. chest pain, shortness of breath, sudden weakness/numbness, severe bleeding, anaphylaxis, etc.).

Keep the markdown response short.
IMPORTANT: The "analysis" text MUST be in ${language === 'bn' ? 'Bengali' : 'the exact same language that the user used to describe their symptoms'}.
The "specialist" field MUST ALWAYS be the exact English string from the list above.
`;

    const result = await model.generateContent(prompt);
    const responseText = await result.response.text();
    
    let analysis = responseText;
    let specialist = "General Physician";
    let isEmergency = false;

    try {
      const parsed = JSON.parse(responseText);
      analysis = parsed.analysis || responseText;
      specialist = parsed.specialist || "General Physician";
      isEmergency = !!parsed.isEmergency;
    } catch (e) {
      console.error("Failed to parse JSON response:", responseText, e);
    }

    return Response.json({
      success: true,
      response: analysis,
      specialist: specialist,
      isEmergency: isEmergency,
    });

  } catch (error) {
    console.log(error);

    return Response.json({
      success: false,
      error: error.message,
    });
  }
}