import { NextResponse } from "next/server";
import { createNewsletterSubscriber } from "@/lib/server/repository";
import type { ApiResponse, NewsletterRecord } from "@/lib/types";
import { formatZodError, newsletterSchema } from "@/lib/validators";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json<ApiResponse<NewsletterRecord>>(
      {
        errors: { form: "Invalid JSON body" },
        message: "Invalid request payload.",
        success: false
      },
      { status: 400 }
    );
  }

  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json<ApiResponse<NewsletterRecord>>(
      {
        errors: formatZodError(parsed.error),
        message: "Validation failed.",
        success: false
      },
      { status: 422 }
    );
  }

  try {
    const subscriber = await createNewsletterSubscriber(parsed.data);

    return NextResponse.json<ApiResponse<NewsletterRecord>>(
      {
        data: subscriber,
        message: "Subscription received.",
        success: true
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json<ApiResponse<NewsletterRecord>>(
      {
        errors: { form: "We could not save your subscription. Please try again." },
        message: "Something went wrong on our end.",
        success: false
      },
      { status: 500 }
    );
  }
}
