import { NextResponse } from "next/server";
import { createLead } from "@/lib/server/repository";
import type { ApiResponse, LeadRecord } from "@/lib/types";
import { demoRequestSchema, formatZodError } from "@/lib/validators";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ApiResponse<LeadRecord>>(
      {
        errors: { form: "Invalid JSON body" },
        message: "Invalid request payload.",
        success: false
      },
      { status: 400 }
    );
  }

  const parsed = demoRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<LeadRecord>>(
      {
        errors: formatZodError(parsed.error),
        message: "Validation failed.",
        success: false
      },
      { status: 422 }
    );
  }

  try {
    const lead = await createLead(parsed.data);

    return NextResponse.json<ApiResponse<LeadRecord>>(
      {
        data: lead,
        message: "Demo request received.",
        success: true
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json<ApiResponse<LeadRecord>>(
      {
        errors: { form: "We could not save your request. Please try again." },
        message: "Something went wrong on our end.",
        success: false
      },
      { status: 500 }
    );
  }
}
