import "server-only";

export type SendEmailResult =
  | { status: "sent"; id: string | null }
  | { status: "not_configured" }
  | { status: "failed"; error: string };

type SendCheckoutEmailInput = {
  to: string;
  bcc?: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
};

/**
 * Sends transactional email through Resend's HTTPS API. No SDK dependency is
 * required. When RESEND_API_KEY is not configured the caller receives a
 * `not_configured` result and can still show the order summary in the UI.
 */
export async function sendCheckoutSummaryEmail(
  input: SendCheckoutEmailInput,
): Promise<SendEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { status: "not_configured" };
  }

  const from =
    process.env.CHECKOUT_FROM_EMAIL?.trim() ||
    "OM AYURVEDA HERBALS <onboarding@resend.dev>";

  const payload: Record<string, unknown> = {
    from,
    to: [input.to],
    subject: input.subject,
    html: input.html,
    text: input.text,
  };
  if (input.bcc && input.bcc.toLowerCase() !== input.to.toLowerCase()) {
    payload.bcc = [input.bcc];
  }
  if (input.replyTo) {
    payload.reply_to = input.replyTo;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: unknown;
      message?: unknown;
    };

    if (!response.ok) {
      const message =
        typeof data.message === "string" && data.message.trim()
          ? data.message.trim()
          : `Email provider returned status ${response.status}.`;
      return { status: "failed", error: message };
    }

    return {
      status: "sent",
      id: typeof data.id === "string" ? data.id : null,
    };
  } catch (error) {
    return {
      status: "failed",
      error:
        error instanceof Error && error.name === "TimeoutError"
          ? "The email provider timed out."
          : "Could not reach the email provider.",
    };
  }
}
