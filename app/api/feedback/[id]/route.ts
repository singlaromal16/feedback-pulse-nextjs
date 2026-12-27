
import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDatabase } from "@/lib/mongodb";
import { updateFeedbackSchema } from "@/lib/validations/feedback";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid feedback ID" },
        { status: 400 }
      );
    }

    const body = await request.json();

    const validation =
      updateFeedbackSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input" },
        { status: 400 }
      );
    }

    const db = await getDatabase();

    const collection = db.collection("feedback");

    const result = await collection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          ...validation.data,
          updated_at: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Feedback not found" },
        { status: 404 }
      );
    }

    const updatedFeedback = await collection.findOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({
      success: true,
      message: "Feedback updated successfully",
      feedback: {
        ...updatedFeedback,
        _id: updatedFeedback?._id.toString(),
      },
    });

  } catch (error) {
    console.error("PATCH error:", error);

    return NextResponse.json(
      { error: "Unable to update feedback" },
      { status: 500 }
    );
  }
}


// Delete Feedback

export async function DELETE(
    request: NextRequest,
    context: RouteContext
  ) {
    try {
      const { id } = await context.params;
  
      if (!ObjectId.isValid(id)) {
        return NextResponse.json(
          { error: "Invalid feedback ID" },
          { status: 400 }
        );
      }
  
      const db = await getDatabase();
  
      const result = await db
        .collection("feedback")
        .deleteOne({
          _id: new ObjectId(id),
        });
  
      if (result.deletedCount === 0) {
        return NextResponse.json(
          { error: "Feedback not found" },
          { status: 404 }
        );
      }
  
      return NextResponse.json({
        success: true,
        message: "Feedback deleted successfully",
      });
  
    } catch (error) {
      console.error("DELETE error:", error);
  
      return NextResponse.json(
        { error: "Unable to delete feedback" },
        { status: 500 }
      );
    }
  }
  