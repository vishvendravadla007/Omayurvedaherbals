import assert from "node:assert/strict";
import test from "node:test";

import {
  catalogueContent,
  type CatalogueProduct,
} from "@/content/catalogue";

// Usage through `@/` aliases mirrors application imports and verifies these
// modules stay free of server-only dependencies so client pricing works.
import {
  calculateCartTotals,
  getEffectiveUnitPrice,
  MAX_CART_QUANTITY,
  normalizeCartItems,
  priceCartItems,
  type CartItem,
} from "@/lib/checkout";
import { buildCheckoutEmail, escapeHtml } from "@/lib/checkout-email";
import { checkoutSchema } from "@/lib/validations/checkout";
import { sanitizePhoneInput } from "@/lib/validations/customer";

const baseProduct = catalogueContent.products[0];

const sampleProducts: CatalogueProduct[] = [
  {
    ...baseProduct,
    slug: "promo-product",
    name: "Promo Product",
    pack: "60 Capsules",
    format: "Capsules",
    price: 999,
    promotionalPrice: 799,
    offerBadge: "20% Off",
  },
  {
    ...baseProduct,
    slug: "regular-product",
    name: "Regular Product",
    pack: "9 ml Roll-On",
    format: "Roll-On",
    price: 125,
  },
  {
    ...baseProduct,
    slug: "out-of-stock-product",
    name: "Out of Stock Product",
    price: 500,
    availability: "out_of_stock",
  },
];

test("effective price uses valid promotional price only", () => {
  assert.equal(getEffectiveUnitPrice({ price: 999, promotionalPrice: 799 }), 799);
  assert.equal(getEffectiveUnitPrice({ price: 999 }), 999);
  assert.equal(getEffectiveUnitPrice({ price: 999, promotionalPrice: 999 }), 999);
  assert.equal(getEffectiveUnitPrice({ price: 999, promotionalPrice: 1200 }), 999);
  assert.equal(getEffectiveUnitPrice({ price: 999, promotionalPrice: 0 }), 999);
  assert.equal(
    getEffectiveUnitPrice({ price: 999, promotionalPrice: Number.NaN }),
    999,
  );
});

test("priceCartItems recalculates totals from the catalogue and ignores client prices", () => {
  const items = [
    { slug: "promo-product", quantity: 2, unitPrice: 1, lineTotal: 1 },
    { slug: "promo-product", quantity: 1 },
    { slug: "regular-product", quantity: 1 },
    { slug: "unknown-product", quantity: 4 },
    { slug: "out-of-stock-product", quantity: 1 },
    { slug: "bad slug!", quantity: 1 },
    { slug: "regular-product", quantity: 0 },
  ] as unknown as CartItem[];

  const { lines, unavailableSlugs } = priceCartItems(sampleProducts, items);

  assert.deepEqual(unavailableSlugs, [
    "unknown-product",
    "out-of-stock-product",
  ]);
  assert.equal(lines.length, 2);

  const promo = lines.find((line) => line.slug === "promo-product");
  assert.ok(promo);
  assert.equal(promo.quantity, 3);
  assert.equal(promo.regularUnitPrice, 999);
  assert.equal(promo.unitPrice, 799);
  assert.equal(promo.regularLineTotal, 2997);
  assert.equal(promo.lineTotal, 2397);
  assert.equal(promo.savings, 600);
  assert.equal(promo.offerBadge, "20% Off");

  const regular = lines.find((line) => line.slug === "regular-product");
  assert.ok(regular);
  assert.equal(regular.quantity, 1);
  assert.equal(regular.lineTotal, 125);
  assert.equal(regular.savings, 0);

  const totals = calculateCartTotals(lines);
  assert.deepEqual(totals, {
    itemCount: 4,
    regularTotal: 3122,
    discountTotal: 600,
    finalTotal: 2522,
  });
});

test("cart quantities are capped at the maximum", () => {
  const items: CartItem[] = [
    { slug: "promo-product", quantity: 70 },
    { slug: "promo-product", quantity: 70 },
  ];
  const { lines, unavailableSlugs } = priceCartItems(sampleProducts, items);

  assert.equal(unavailableSlugs.length, 0);
  assert.equal(lines[0]?.quantity, MAX_CART_QUANTITY);
  assert.equal(lines[0]?.lineTotal, 799 * MAX_CART_QUANTITY);
});

test("normalizeCartItems defensively parses stored cart data", () => {
  assert.deepEqual(normalizeCartItems(null), []);
  assert.deepEqual(normalizeCartItems("garbage"), []);
  assert.deepEqual(
    normalizeCartItems([
      { slug: "ashwagandha-capsules", quantity: 2.9 },
      { slug: "ashwagandha-capsules", quantity: "3" },
      { slug: "../admin", quantity: 1 },
      { slug: "slim-tea", quantity: -5 },
      { slug: "slim-tea", quantity: 500 },
      null,
      "x",
    ]),
    [
      { slug: "ashwagandha-capsules", quantity: 5 },
      { slug: "slim-tea", quantity: MAX_CART_QUANTITY },
    ],
  );
});

test("checkout schema validates customer details and cart items", () => {
  const valid = {
    name: "Asha Rao",
    email: "enjoybaap6@gmail.com",
    phone: "+91 98488 78029",
    address: "12 MG Road, Nizamabad, Telangana 503002",
    items: [{ slug: "ashwagandha-capsules", quantity: 2 }],
  };

  const parsed = checkoutSchema.safeParse(valid);
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.company, "");
    assert.equal(parsed.data.name, "Asha Rao");
  }

  assert.equal(
    checkoutSchema.safeParse({ ...valid, email: "not-an-email" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, name: "A" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "abc" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, address: "short" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, items: [] }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({
      ...valid,
      items: [{ slug: "ashwagandha-capsules", quantity: 0 }],
    }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({
      ...valid,
      items: [{ slug: "ashwagandha-capsules", quantity: MAX_CART_QUANTITY + 1 }],
    }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({
      ...valid,
      items: [{ slug: "Bad Slug", quantity: 1 }],
    }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, company: "spam bot" }).success,
    false,
  );
  // Strict phone rules (10-digit Indian mobile, optional +91/91).
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "9848878029" }).success,
    true,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "98488 78029" }).success,
    true,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "9123456789" }).success,
    true,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "919848878029" }).success,
    true,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "98488780291" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "+91 98488 780291" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "9198488780291" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "984887802" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "5848878029" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "9999999999" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, phone: "+1 98488 78029" }).success,
    false,
  );
  // Strict email rules.
  assert.equal(
    checkoutSchema.safeParse({ ...valid, email: "user@domain" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, email: "user..name@example.com" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, email: "user@domain.1" }).success,
    false,
  );
  // Strict address rules (min 15 chars, letters, 3+ words, valid 6-digit PIN).
  assert.equal(
    checkoutSchema.safeParse({ ...valid, address: "1234567890123456" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, address: "12 MG Road, Nizamabad, Telangana" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, address: "12 MG Road, Nizamabad 000000" }).success,
    false,
  );
  assert.equal(
    checkoutSchema.safeParse({ ...valid, address: "aaaaaaaaaa road 503002" }).success,
    false,
  );
  // Phone input sanitizer caps bare numbers at 10 digits and +91 at 12.
  assert.equal(sanitizePhoneInput("9848878029123"), "9848878029");
  assert.equal(sanitizePhoneInput("91234567899"), "9123456789");
  assert.equal(sanitizePhoneInput("+91 98488 780299"), "+91 98488 78029");
  assert.equal(sanitizePhoneInput("919848878029"), "+919848878029");
  assert.equal(sanitizePhoneInput("abc984-88 78029xyz"), "984-88 78029");
});

test("checkout email includes final price, items, savings and escapes HTML", () => {
  const { lines } = priceCartItems(sampleProducts, [
    { slug: "promo-product", quantity: 2 },
    { slug: "regular-product", quantity: 1 },
  ]);

  const email = buildCheckoutEmail({
    orderId: "OM-20261217-ABC123",
    placedAt: "2026-12-17T09:30:00.000Z",
    customer: {
      name: 'Asha <script>alert("x")</script>',
      email: "enjoybaap6@gmail.com",
      phone: "+91 98488 78029",
      address: "12 MG Road\nNizamabad",
    },
    lines,
    business: {
      name: "OM AYURVEDA HERBALS",
      email: "omayurvedah@gmail.com",
      phoneDisplay: "+91 98488 78029",
      whatsappNumber: "919848878029",
      websiteUrl: "https://omayurvedaherbals.xyz",
    },
  });

  assert.equal(email.totals.finalTotal, 1723);
  assert.match(email.subject, /New order OM-20261217-ABC123/);
  assert.match(email.subject, /₹1,723/);

  assert.match(email.text, /New order request/);
  assert.match(email.text, /FINAL CHECKOUT TOTAL: ₹1,723/);
  assert.match(email.text, /Promo Product \(60 Capsules\) × 2 — ₹1,598/);
  assert.match(email.text, /saved ₹400/);
  assert.match(email.text, /Regular subtotal: ₹2,123/);
  assert.match(email.text, /Discount savings: -₹400/);
  assert.match(email.text, /enjoybaap6@gmail\.com/);
  assert.match(email.text, /Reply to this email to contact the customer\./);
  assert.match(email.text, /No online payment has been collected/);

  assert.match(email.html, /₹1,723/);
  assert.match(email.html, /Promo Product/);
  assert.match(email.html, /enjoybaap6@gmail\.com/);
  assert.ok(!email.html.includes("<script>alert"));
  assert.ok(email.html.includes("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"));
});

test("escapeHtml neutralizes markup characters", () => {
  assert.equal(
    escapeHtml(`<a href="x">Tom & Jerry's</a>`),
    "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;",
  );
});
