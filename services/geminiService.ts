import { GoogleGenAI, Type } from "@google/genai";
import { CarSelection, DiagnosisResponse } from "../types";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const diagnoseCarProblem = async (
  car: CarSelection,
  symptoms: string
): Promise<DiagnosisResponse> => {
  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      Tu es un expert en mécanique automobile avec 20 ans d'expérience.
      Véhicule: ${car.make} ${car.model} (${car.year}).
      Symptômes signalés par l'utilisateur: "${symptoms}".

      Analyse ces symptômes spécifiquement pour ce modèle de voiture (si des problèmes connus existent pour ce modèle, prends-les en compte).
      Fournis une liste de 1 à 3 diagnostics les plus probables.
      
      Pour chaque diagnostic, fournis:
      1. Le nom du problème.
      2. Une explication technique mais accessible.
      3. Les étapes pour réparer soi-même (DIY).
      4. Les pièces nécessaires.
      5. Une estimation du coût des pièces pour le faire soi-même (en Euros).
      6. Une estimation du coût total (pièces + main d'œuvre) chez un garagiste (en Euros).
      7. La difficulté (Facile, Moyen, Difficile, Expert).
      8. L'urgence (Faible, Moyenne, Haute, Critique).
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            diagnoses: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  problemName: { type: Type.STRING },
                  description: { type: Type.STRING },
                  symptomsMatched: { type: Type.ARRAY, items: { type: Type.STRING } },
                  fixSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  partsNeeded: { type: Type.ARRAY, items: { type: Type.STRING } },
                  diyCostEstimate: { type: Type.STRING },
                  mechanicCostEstimate: { type: Type.STRING },
                  difficulty: { type: Type.STRING, enum: ["Facile", "Moyen", "Difficile", "Expert"] },
                  urgency: { type: Type.STRING, enum: ["Faible", "Moyenne", "Haute", "Critique"] }
                }
              }
            },
            disclaimer: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as DiagnosisResponse;

  } catch (error) {
    console.error("Diagnosis error:", error);
    throw new Error("Impossible de générer un diagnostic pour le moment. Veuillez réessayer.");
  }
};