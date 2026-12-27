import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export async function GET() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    return NextResponse.json({
      success: false,
      error: "MONGODB_URI is missing",
    });
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 5000,
  });

  let timeout: ReturnType<typeof setTimeout> | undefined;

  try {
    console.log("1. Starting MongoDB connection... ......");

    await Promise.race([
      client.connect(),

      new Promise((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error("Connection timed out after 12 seconds"));
        }, 12000);
      }),
    ]);

    console.log("2. MongoDB connected!");

    const result = await client.db("admin").command({ ping: 1 });

    console.log("3. Ping successful!");

    return NextResponse.json({
      success: true,
      message: "MongoDB connected successfully",
      ping: result.ok,
    });
  } catch (error) {
    console.error("MongoDB test failed:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  } finally {
    if (timeout) clearTimeout(timeout);

    // Don't block the API response while cleaning up.
    void client.close().catch(console.error);
  }
}