import { NextResponse } from "next/server";
import { runPipeline } from "@/lib/pipeline";
import { PipelineInput } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<PipelineInput>;
    const result = runPipeline({
      story: payload.story ?? "",
      niche: payload.niche ?? "",
      audience: payload.audience ?? "",
      selectedTools: payload.selectedTools,
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Pipeline error", error);
    return NextResponse.json(
      { error: "Unable to generate workflow. Please try again." },
      { status: 500 }
    );
  }
}
