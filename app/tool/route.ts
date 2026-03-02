import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);

  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const input = String(body.input ?? "");

  // 範例工具邏輯：轉成大寫
  const output = input.toUpperCase();

  return NextResponse.json({ output });
}