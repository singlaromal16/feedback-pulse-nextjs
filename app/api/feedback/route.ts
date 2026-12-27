
import { NextRequest, NextResponse } from "next/server";
import { createFeedbackSchema } from "@/lib/validations/feedback";
import { getDatabase } from "@/lib/mongodb";
import type { Feedback } from "@/types/feedback";
import type { Filter } from "mongodb";

//GET API – Fetch all feedback
export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase();

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get("search");

    const filter: Filter<Feedback> = {};

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { customer_name: { $regex: safeSearch, $options: "i" } },
        { message: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const feedback = await db
      .collection<Feedback>("feedback")
      .find(filter)
      .sort({ created_at: -1 })
      .limit(100)
      .toArray();

    return NextResponse.json({
      success: true,
      total: feedback.length,
      feedback: feedback.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
    });

  } catch (error) {
    console.error("GET feedback error:", error);

    return NextResponse.json(
      { error: "Unable to fetch feedback" },
      { status: 500 }
    );
  }
}

// POST: Create feedback
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log(body);

    const validation =
      createFeedbackSchema.safeParse(body);

    console.log(validation)

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    console.log(db);

    const newFeedback = {
      ...validation.data,
      sentiment: "pending" as const,
      created_at: new Date(),
      updated_at: new Date(),
    };

    const result = await db
      .collection("feedback")
      .insertOne(newFeedback);

      console.log(result);

    return NextResponse.json(
      {
        success: true,
        message: "Feedback created successfully",
        feedback: {
          ...newFeedback,
          _id: result.insertedId.toString(),
        },
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("POST feedback error:", error);

    return NextResponse.json(
      { error: "Unable to create feedback" },
      { status: 500 }
    );
  }
}
