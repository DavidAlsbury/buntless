import { NextResponse } from "next/server";
import { generateLlmsTxt } from "@/lib/markdown-corpus";

export async function GET() {
  return new NextResponse(generateLlmsTxt(), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600",
    },
  });
}
