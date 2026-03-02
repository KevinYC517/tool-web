import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true, hint: "POST /api/tool with { input }" });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const input = String(body?.input ?? "");
    return NextResponse.json({ output: input.toUpperCase() });
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
}