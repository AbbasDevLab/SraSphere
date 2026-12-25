import { createClient } from "@supabase/supabase-js";
import { createHash } from "node:crypto";
import { NextResponse } from "next/server";

type RfqPayload = Record<string, unknown>;

const serviceValues = [
  "Custom Software Development",
  "Website Development",
  "Web Application",
  "Mobile Application",
  "Business Automation",
  "UI/UX Design",
  "Cloud & Deployment",
  "Other",
] as const;

const timelineValues = [
  "ASAP",
  "Within 1 Month",
  "1-3 Months",
  "3-6 Months",
  "Flexible / Not Decided",
] as const;

const budgetValues = [
  "Under $500",
  "$500-$1,000",
  "$1,000-$3,000",
  "$3,000-$5,000",
  "$5,000-$10,000",
  "$10,000+",
  "Not Sure Yet",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isStringInRange = (value: unknown, min: number, max: number): value is string =>
  typeof value === "string" && value.trim().length >= min && value.trim().length <= max;

const isOptionalString = (value: unknown, min: number, max: number): value is string | undefined =>
  value === undefined || value === null || value === "" || isStringInRange(value, min, max);

const isOneOf = <T extends readonly string[]>(
  value: unknown,
  allowed: T,
): value is T[number] =>
  typeof value === "string" && (allowed as readonly string[]).includes(value);

function generateReference(date: Date): string {
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `RFQ-${datePart}-${randomPart}`;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit the form again." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json(
      { error: "Please submit the form again." },
      { status: 400 },
    );
  }

  const payload = body as RfqPayload;

  // Honeypot: bots that fill this hidden field get an identical-looking success
  // response but nothing is saved.
  if (typeof payload.honeypot === "string" && payload.honeypot.trim() !== "") {
    return NextResponse.json({ ok: true, reference: null, emailWarning: false });
  }

  const {
    fullName,
    companyName,
    email,
    phone,
    country,
    service,
    projectTitle,
    projectDetails,
    problemStatement,
    timeline,
    budget,
    referralSource,
  } = payload;

  if (
    !isStringInRange(fullName, 2, 120) ||
    !isStringInRange(email, 5, 200) ||
    !EMAIL_PATTERN.test(email) ||
    !isOneOf(service, serviceValues) ||
    !isStringInRange(projectDetails, 20, 5000) ||
    !isOptionalString(companyName, 2, 200) ||
    !isOptionalString(phone, 5, 30) ||
    !isOptionalString(country, 2, 100) ||
    !isOptionalString(projectTitle, 3, 150) ||
    !isOptionalString(problemStatement, 5, 2000) ||
    !isOptionalString(referralSource, 2, 200) ||
    !isOneOf(timeline, timelineValues) ||
    !isOneOf(budget, budgetValues)
  ) {
    return NextResponse.json(
      { error: "Please check the highlighted fields and try again." },
      { status: 400 },
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    return NextResponse.json(
      { error: "Quote requests are not configured yet. Please email us directly." },
      { status: 503 },
    );
  }

  // Rate limiting is persisted in the database, keyed by a salted hash of the
  // client IP, so the limit holds across all serverless instances.
  const ipHash = createHash("sha256")
    .update(`${getClientIp(request)}::${process.env.SUPABASE_SERVICE_ROLE_KEY}`)
    .digest("hex");

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const { data: allowed, error: rateLimitError } = await supabase.rpc("claim_rfq_slot", {
    p_ip_hash: ipHash,
    p_max_submissions: 5,
    p_window_minutes: 60,
  });

  if (rateLimitError) {
    console.error("RFQ rate limit check failed", rateLimitError);
    return NextResponse.json(
      { error: "We could not process your request right now. Please try again shortly." },
      { status: 500 },
    );
  }

  if (allowed === false) {
    return NextResponse.json(
      {
        error:
          "You have submitted several quote requests recently. Please wait a little while or email us directly.",
      },
      { status: 429 },
    );
  }

  const reference = generateReference(new Date());

  const { error: insertError } = await supabase.from("quote_requests").insert({
    reference,
    full_name: fullName.trim(),
    email: email.trim(),
    company_name: companyName ? companyName.trim() : null,
    phone: phone ? phone.trim() : null,
    country: country ? country.trim() : null,
    service,
    project_title: projectTitle ? projectTitle.trim() : null,
    project_details: projectDetails.trim(),
    problem_statement: problemStatement ? problemStatement.trim() : null,
    timeline: timeline ?? null,
    budget: budget ?? null,
    referral_source: referralSource ? referralSource.trim() : null,
  });

  if (insertError) {
    console.error("Could not save quote request", insertError);
    return NextResponse.json(
      {
        error:
          "We could not record your quote request right now. Please try again or email us directly.",
      },
      { status: 500 },
    );
  }

  // Email delivery (notification to the business, acknowledgement to the
  // customer) requires a configured email provider. Until one is set up, the
  // request is still saved and the response honestly reports that emails are
  // pending configuration — success is never simulated.
  const emailConfigured = Boolean(process.env.RFQ_NOTIFICATION_EMAIL);
  if (!emailConfigured) {
    console.warn(
      "RFQ notification email is not configured (RFQ_NOTIFICATION_EMAIL). Request saved without email notifications.",
    );
  }

  return NextResponse.json({
    ok: true,
    reference,
    emailConfigured,
  });
}
