import { formatPrice } from "@/content/catalogue";
import {
  calculateCartTotals,
  type PricedCartLine,
} from "@/lib/checkout";

export type CheckoutEmailInput = {
  orderId: string;
  placedAt: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  lines: PricedCartLine[];
  business: {
    name: string;
    email: string;
    phoneDisplay: string;
    whatsappNumber: string;
    websiteUrl: string;
  };
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatOrderDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function buildCheckoutEmail(input: CheckoutEmailInput) {
  const { orderId, customer, lines, business } = input;
  const totals = calculateCartTotals(lines);
  const placedLabel = formatOrderDate(input.placedAt);
  const finalTotalLabel = formatPrice(totals.finalTotal);

  const subject = `New order ${orderId} — final total ${finalTotalLabel} | ${business.name}`;

  const itemRowsText = lines.map(
    (line) =>
      `- ${line.name} (${line.pack}) × ${line.quantity} — ${formatPrice(
        line.lineTotal,
      )}${
        line.savings > 0
          ? ` (regular ${formatPrice(line.regularLineTotal)}, saved ${formatPrice(
              line.savings,
            )})`
          : ""
      }`,
  );

  const text = [
    `${business.name} — New order request`,
    "",
    `Order reference: ${orderId}`,
    `Placed: ${placedLabel} (IST)`,
    "",
    "Customer details",
    `Name: ${customer.name}`,
    `Email: ${customer.email}`,
    `Phone: ${customer.phone}`,
    `Delivery address: ${customer.address}`,
    "",
    `Items (${totals.itemCount})`,
    ...itemRowsText,
    "",
    ...(totals.discountTotal > 0
      ? [
          `Regular subtotal: ${formatPrice(totals.regularTotal)}`,
          `Discount savings: -${formatPrice(totals.discountTotal)}`,
        ]
      : []),
    `FINAL CHECKOUT TOTAL: ${finalTotalLabel}`,
    "",
    "No online payment has been collected. Confirm batch availability, shipping and payment with the customer directly.",
    "Reply to this email to contact the customer.",
    `Contact: ${business.phoneDisplay} | ${business.email} | WhatsApp +${business.whatsappNumber}`,
    business.websiteUrl,
  ].join("\n");

  const rowsHtml = lines
    .map((line) => {
      const savingsNote =
        line.savings > 0
          ? `<div style="font-size:12px;color:#6b7268;margin-top:2px;">Regular ${escapeHtml(
              formatPrice(line.regularLineTotal),
            )} · Saved ${escapeHtml(formatPrice(line.savings))}</div>`
          : "";
      return `<tr>
        <td style="padding:12px 0;border-bottom:1px solid #e6e0d2;vertical-align:top;">
          <div style="font-size:14px;font-weight:600;color:#243d2d;">${escapeHtml(line.name)}</div>
          <div style="font-size:12px;color:#6b7268;margin-top:2px;">${escapeHtml(line.pack)} · Qty ${line.quantity} × ${escapeHtml(
            formatPrice(line.unitPrice),
          )}</div>
          ${savingsNote}
        </td>
        <td style="padding:12px 0;border-bottom:1px solid #e6e0d2;vertical-align:top;text-align:right;font-size:14px;font-weight:600;color:#243d2d;white-space:nowrap;">${escapeHtml(
          formatPrice(line.lineTotal),
        )}</td>
      </tr>`;
    })
    .join("");

  const discountHtml =
    totals.discountTotal > 0
      ? `<tr>
          <td style="padding:4px 0;font-size:13px;color:#5c6359;">Regular subtotal</td>
          <td style="padding:4px 0;font-size:13px;color:#5c6359;text-align:right;">${escapeHtml(
            formatPrice(totals.regularTotal),
          )}</td>
        </tr>
        <tr>
          <td style="padding:4px 0;font-size:13px;color:#355b43;">Discount savings</td>
          <td style="padding:4px 0;font-size:13px;color:#355b43;text-align:right;">−${escapeHtml(
            formatPrice(totals.discountTotal),
          )}</td>
        </tr>`
      : "";

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px 12px;background:#f1ede1;font-family:Inter,Arial,sans-serif;color:#292d29;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e0dac8;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;background:#355b43;color:#faf8f1;">
          <div style="font-size:12px;letter-spacing:1.2px;text-transform:uppercase;color:#e6d7ae;">${escapeHtml(
            business.name,
          )}</div>
          <div style="font-size:22px;font-weight:600;margin-top:6px;">New order request</div>
          <div style="font-size:13px;margin-top:6px;color:#e6efe4;">Order reference: ${escapeHtml(
            orderId,
          )} · ${escapeHtml(placedLabel)} IST</div>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px 8px;">
          <div style="font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#8a6d34;margin-bottom:8px;">Customer details</div>
          <div style="font-size:14px;line-height:1.65;">
            <strong>${escapeHtml(customer.name)}</strong><br />
            ${escapeHtml(customer.email)}<br />
            ${escapeHtml(customer.phone)}<br />
            ${escapeHtml(customer.address).replace(/\n/g, "<br />")}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:20px 28px 4px;">
          <div style="font-size:12px;font-weight:700;letter-spacing:0.8px;text-transform:uppercase;color:#8a6d34;margin-bottom:4px;">Order items (${totals.itemCount})</div>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            ${rowsHtml}
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px 8px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            ${discountHtml}
            <tr>
              <td style="padding:10px 0 0;border-top:1px solid #243d2d;font-size:15px;font-weight:700;color:#243d2d;">Final checkout total</td>
              <td style="padding:10px 0 0;border-top:1px solid #243d2d;font-size:22px;font-weight:700;color:#355b43;text-align:right;white-space:nowrap;">${escapeHtml(
                finalTotalLabel,
              )}</td>
            </tr>
          </table>
        </td>
      </tr>
      <tr>
        <td style="padding:12px 28px 24px;">
          <p style="margin:0 0 10px;font-size:13px;line-height:1.6;color:#5c6359;">
            No online payment has been collected. Confirm batch availability, shipping and payment with the customer directly. Reply to this email to contact the customer.
          </p>
          <p style="margin:0;font-size:12px;line-height:1.6;color:#6b7268;">
            ${escapeHtml(business.name)} · ${escapeHtml(business.phoneDisplay)} · ${escapeHtml(
              business.email,
            )} · WhatsApp +${escapeHtml(business.whatsappNumber)}<br />
            ${escapeHtml(business.websiteUrl)}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text, totals };
}
