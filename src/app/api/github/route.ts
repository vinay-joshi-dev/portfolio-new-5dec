import { NextResponse } from "next/server";
import { getGitHubProfile } from "@/lib/github";

export async function GET() {
  const snapshot = await getGitHubProfile();
  return NextResponse.json(snapshot, { status: 200 });
}
