import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_LENGTHS: Record<string, number> = {
  name: 120,
  email: 254,
  phone: 40,
  message: 4000,
  item: 1500,
  dateNeeded: 40,
  notes: 2000,
};

function boundedText(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Silent success for the form honeypot; never forward bot data to the CRM.
  if (boundedText(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const type = body.type === "order" ? "order" : body.type === "enquiry" ? "enquiry" : "";
  const submission = {
    type,
    name: boundedText(body.name, MAX_LENGTHS.name),
    email: boundedText(body.email, MAX_LENGTHS.email),
    phone: boundedText(body.phone, MAX_LENGTHS.phone),
    message: boundedText(body.message, MAX_LENGTHS.message),
    item: boundedText(body.item, MAX_LENGTHS.item),
    dateNeeded: boundedText(body.dateNeeded, MAX_LENGTHS.dateNeeded),
    notes: boundedText(body.notes, MAX_LENGTHS.notes),
    locale: body.locale === "sw" ? "sw" : "en",
  };

  if (!type || submission.name.length < 2) {
    return NextResponse.json({ ok: false, message: "Please provide your name and request." }, { status: 400 });
  }
  if (submission.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
    return NextResponse.json({ ok: false, message: "Please provide a valid email address." }, { status: 400 });
  }
  if ((type === "enquiry" && (!submission.message || !submission.email)) || (type === "order" && !submission.item)) {
    return NextResponse.json({ ok: false, message: "Please complete the required fields." }, { status: 400 });
  }

  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET;
  if (!scriptUrl || !secret) {
    return NextResponse.json({ ok: false, configured: false }, { status: 503 });
  }

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, submission }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    const result = (await response.json()) as { ok?: boolean; reference?: string };
    if (!response.ok || !result.ok) {
      return NextResponse.json({ ok: false, configured: true }, { status: 502 });
    }
    return NextResponse.json({ ok: true, reference: result.reference });
  } catch {
    return NextResponse.json({ ok: false, configured: true }, { status: 502 });
  }
}
