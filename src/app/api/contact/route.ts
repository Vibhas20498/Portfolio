import { NextResponse } from "next/server";
import { siteConfig } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function buildMailtoUrl(name: string, email: string, subject: string, message: string) {
  const mailSubject = encodeURIComponent(
    subject || `Portfolio Inquiry from ${name}`
  );
  const mailBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
  );
  return `mailto:${siteConfig.email}?subject=${mailSubject}&body=${mailBody}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Please provide your name, email, and message." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const mailSubject = subject || `Portfolio Message from ${name}`;
    const mailtoFallback = buildMailtoUrl(name, email, mailSubject, message);

    // 1. Resend API (recommended for production: set RESEND_API_KEY in .env.local)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Portfolio Contact <onboarding@resend.dev>",
          to: [siteConfig.email],
          reply_to: email,
          subject: mailSubject,
          text: `From: ${name} (${email})\n\n${message}`,
        }),
      });

      if (resendRes.ok) {
        return NextResponse.json(
          {
            ok: true,
            provider: "resend",
            message: `Message delivered to ${siteConfig.email}.`,
          },
          { status: 200 }
        );
      }
    }

    // 2. Web3Forms (optional: set WEB3FORMS_ACCESS_KEY in .env.local)
    const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: mailSubject,
          message,
          to: siteConfig.email,
        }),
      });
      const web3Json = (await web3Res.json()) as { success?: boolean };
      if (web3Res.ok && web3Json.success) {
        return NextResponse.json(
          {
            ok: true,
            provider: "web3forms",
            message: `Message delivered to ${siteConfig.email}.`,
          },
          { status: 200 }
        );
      }
    }

    // 3. FormSubmit AJAX forwarding directly to kadamvibhas322@gmail.com
    try {
      const origin =
        request.headers.get("origin") || "http://localhost:3000";
      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.email)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Origin: origin,
            Referer: `${origin}/`,
          },
          body: JSON.stringify({
            name,
            email,
            _subject: mailSubject,
            message,
            _replyto: email,
            _template: "table",
          }),
        }
      );

      const formSubmitData = (await formSubmitRes.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isSuccess =
        formSubmitRes.ok &&
        (formSubmitData.success === true || formSubmitData.success === "true");

      if (isSuccess) {
        return NextResponse.json(
          {
            ok: true,
            provider: "formsubmit",
            mailtoFallback,
            message: `Your message has been forwarded to ${siteConfig.email}. (If this is your first submission, confirm the one-time activation email in your inbox.)`,
          },
          { status: 200 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          provider: "fallback",
          mailtoFallback,
          message:
            formSubmitData.message ||
            `Server forwarding could not complete automatically right now—click below to send directly to ${siteConfig.email}, or set RESEND_API_KEY in .env.local.`,
        },
        { status: 200 }
      );
    } catch {
      return NextResponse.json(
        {
          ok: true,
          provider: "fallback",
          mailtoFallback,
          message: `Direct forwarding is offline—use the button below to send via your mail app to ${siteConfig.email}.`,
        },
        { status: 200 }
      );
    }
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
