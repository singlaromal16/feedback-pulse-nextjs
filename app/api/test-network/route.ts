import { NextResponse } from "next/server";
import dns from "node:dns/promises";

export async function GET() {
  try {
    console.log("Checking MongoDB DNS...");

    const records = await dns.resolveSrv(
      "_mongodb._tcp.feedbackpulse.jnsfjo6.mongodb.net"
    );

    console.log("DNS records:", records);

    return NextResponse.json({
      success: true,
      records,
    });
  } catch (error) {
    console.error("DNS error:", error);

    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : String(error),
    }, { status: 500 });
  }
}