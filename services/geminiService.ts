
import { GoogleGenAI } from "@google/genai";
import { AOI } from '../types';

// IMPORTANT: In a production web application, the API key should never be
// exposed on the client side. This call should be made from a backend server
// that proxies the request to the Google GenAI API to protect the key.
// We are assuming `process.env.API_KEY` is made available through a build process
// for the purpose of this demonstration.
const API_KEY = process.env.API_KEY;

/**
 * Analyzes the change between two satellite images using the Gemini multimodal model.
 * @param beforeImageBase64 - Base64 encoded string of the "before" image.
 * @param afterImageBase64 - Base64 encoded string of the "after" image.
 * @param aoi - The area of interest coordinates.
 * @returns A string containing the AI-generated summary of the changes.
 */
export const analyzeChangeWithAI = async (
  beforeImageBase64: string,
  afterImageBase64: string,
  aoi: AOI
): Promise<string> => {

  // For demonstration purposes, we are returning a mock response to avoid
  // errors from sending placeholder image data to the Gemini API.
  // The commented-out code below shows how a real implementation would work
  // with valid base64 image data.
  if (!API_KEY) {
    console.warn("API_KEY environment variable not set. Using mock data for AI analysis.");
  }
  
  console.log("Using mock Gemini response for demonstration.");
  return new Promise(resolve => setTimeout(() => {
    resolve(`**Analysis Summary:**

- **Primary Change:** Significant urban development is observed in the northeastern quadrant of the designated Area of Interest (AOI).
- **Details:** A new residential complex with approximately 15-20 structures has been constructed, replacing what was previously agricultural land. A new access road is also visible connecting the development to the main highway.
- **Vegetation Impact:** There is a noticeable decrease in green cover corresponding to the new construction, estimated at around 12% of the AOI.
- **Recommendation:** Ground-truthing is recommended to verify the nature and legality of the construction.
    `);
  }, 2000));

  /*
  // --- REAL IMPLEMENTATION ---
  // The following code would be used in a production environment with real image data.
  
  if (!API_KEY) {
    throw new Error("API_KEY environment variable not set. AI analysis cannot proceed.");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const model = 'gemini-2.5-flash';
  
  const aoiString = aoi.map(p => `(${p.x.toFixed(2)}, ${p.y.toFixed(2)})`).join(', ');

  const textPart = {
    text: `Analyze the provided 'before' and 'after' satellite images. Focus exclusively on the Area of Interest (AOI) defined by the polygon with these normalized coordinates: [${aoiString}]. 
    
    Identify and describe significant anthropogenic changes such as new construction, deforestation, or infrastructure development. Differentiate these from natural seasonal changes.
    
    Provide a concise, professional summary of your findings in Markdown format, including:
    1. The primary type of change detected.
    2. Specific details about the change (e.g., number of new buildings, length of new roads).
    3. An estimate of the affected area or vegetation impact.
    4. A recommendation for next steps, if any.`
  };

  // In a real implementation, you would use actual image data.
  // These placeholders would be replaced with real base64 image data.
  const beforeImagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: beforeImageBase64,
    },
  };

  const afterImagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: afterImageBase64,
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [textPart, beforeImagePart, afterImagePart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get analysis from AI model.");
  }
  */
};
