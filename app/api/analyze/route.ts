
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(request: Request) {
  try {
    const { feedback } = await request.json();

    if (
      typeof feedback !== "string" ||
      feedback.trim().length === 0 ||
      feedback.length > 3000
    ) {
      return NextResponse.json(
        { error: "Valid feedback is required" },
        { status: 400 }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: `
        Analyze this customer feedback.

        Feedback: ${feedback}

        Return:
        1. Sentiment: positive, negative or neutral.
        2. Main topic.
        3. Customer issue.
        4. Suggested business improvement.

        Return the result as JSON.
      `,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text ?? "{}");

    return NextResponse.json({
      success: true,
      analysis: result,
    });

  } catch (error) {
    console.error("AI analysis error:", error);

    return NextResponse.json(
      { error: "Unable to analyze feedback" },
      { status: 500 }
    );
  }
}
