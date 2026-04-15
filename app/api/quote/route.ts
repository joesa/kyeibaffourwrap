import { NextResponse } from "next/server";

type QuotePayload = {
  name?: string;
  phone?: string;
  email?: string;
  vehicle?: string;
  service?: string;
  finish?: string;
  timeline?: string;
  notes?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as QuotePayload;

  if (!body.name || !body.email || !body.phone || !body.vehicle) {
    return NextResponse.json(
      { message: "Please complete the required fields before submitting." },
      { status: 400 },
    );
  }

  const referenceId = `VWS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

  return NextResponse.json({
    message: `Thanks, ${body.name}. Your quote request has been received with reference ${referenceId}.`,
  });
}
