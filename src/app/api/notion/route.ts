import { NextResponse } from "next/server";
import { getNotionFeedItems } from "@/lib/notion";

export async function GET() {
  try {
    const items = await getNotionFeedItems();
    return NextResponse.json({ items });
  } catch (error) {
    console.error("Notion API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch from Notion" },
      { status: 500 }
    );
  }
}
