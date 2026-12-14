import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3100";
const executablePath =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const screenshotDir = path.resolve(process.cwd(), "screenshots");

const widths = [375, 430, 768, 1366, 1920];
const routes = [
  "/",
  "/products",
  "/products/ashwagandha-capsules",
  "/products/yograj-guggul",
  "/products/herbal-nutrient-capsule",
  "/products/lip-o-gen-capsule",
  "/products/ortho-gen-relax-pain-relief-oil",
  "/products/moringa-capsules",
  "/products/livi-kare-syrup",
  "/products/ayur-nutri-more-energy-booster-powder",
  "/products/ortho-gen-deep-pain-relief-roll-on",
  "/products/b-safe-syrup",
  "/products/slim-tea",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

const screenshotTargets = [
  { route: "/", width: 375, name: "home-375" },
  { route: "/", width: 430, name: "home-430" },
  { route: "/", width: 768, name: "home-768" },
  { route: "/", width: 1366, name: "home-1366" },
  { route: "/", width: 1920, name: "home-1920" },
  { route: "/products", width: 375, name: "products-375" },
  { route: "/products", width: 1366, name: "products-1366" },
  { route: "/products/ashwagandha-capsules", width: 375, name: "pdp-375" },
  { route: "/products/ashwagandha-capsules", width: 1366, name: "pdp-1366" },
  { route: "/about", width: 1366, name: "about-1366" },
  { route: "/contact", width: 375, name: "contact-375" },
];

async function waitForServer() {
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(base, { redirect: "manual" });
      if (response.status < 500) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error(`Server did not become ready at ${base}`);
}

const failures = [];
const renderIssues = new Set();
const consoleErrors = new Set();

function pass(message) {
  console.log(`PASS  ${message}`);
}

function fail(message) {
  failures.push(message);
  console.log(`FAIL  ${message}`);
}

function expect(condition, message) {
  if (condition) pass(message);
  else fail(message);
}

await waitForServer();
await fs.mkdir(screenshotDir, { recursive: true });

const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 1366, height: 1000 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

page.on("pageerror", (error) => {
  consoleErrors.add(`pageerror: ${error.message}`);
});
page.on("console", (message) => {
  if (message.type() === "error") {
    consoleErrors.add(`console: ${message.text()}`);
  }
});
page.on("response", (response) => {
  const url = response.url();
  if (url.startsWith(base) && response.status() >= 400) {
    consoleErrors.add(`HTTP ${response.status()}: ${url}`);
  }
});

console.log("\nResponsive overflow and heading checks\n");

for (const width of widths) {
  await page.setViewportSize({ width, height: 1000 });

  for (const route of routes) {
    const response = await page.goto(`${base}${route}`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      h1Count: document.querySelectorAll("h1").length,
      title: document.title,
    }));

    const overflow =
      metrics.scrollWidth > metrics.clientWidth + 1 ||
      metrics.bodyScrollWidth > metrics.clientWidth + 1;

    if (overflow) {
      fail(
        `${route} @${width}px horizontal overflow (${metrics.scrollWidth}/${metrics.bodyScrollWidth} vs ${metrics.clientWidth})`,
      );
    }

    if (metrics.h1Count !== 1) {
      renderIssues.add(`${route} @${width}px has ${metrics.h1Count} h1 elements`);
    }

    if (!response || response.status() !== 200) {
      fail(`${route} @${width}px returned ${response?.status() ?? "no response"}`);
    }

    if (!metrics.title) {
      renderIssues.add(`${route} @${width}px has no document title`);
    }

    if (route.startsWith("/products/")) {
      const productEnquiryLinks = await page
        .locator('main a[href*="wa.me"]')
        .count();
      if (productEnquiryLinks === 0) {
        fail(`${route} @${width}px has no WhatsApp enquiry link`);
      }
    }
  }
}

if (failures.length === 0) {
  pass(`No horizontal overflow across ${routes.length} routes and ${widths.length} widths`);
}

console.log("\nHomepage and navigation checks\n");

await page.setViewportSize({ width: 375, height: 900 });
await page.goto(`${base}/`, { waitUntil: "networkidle" });

expect(
  (await page.getByRole("heading", { level: 1 }).innerText()).includes(
    "Discover the Essence of Ayurveda",
  ),
  "Homepage hero uses the requested headline",
);

const menuButton = page.getByRole("button", {
  name: "Open navigation menu",
});
expect(await menuButton.isVisible(), "Mobile navigation trigger is visible at 375px");

await menuButton.click();
await page
  .locator("#mobile-navigation")
  .waitFor({ state: "visible", timeout: 5_000 })
  .catch(() => {});
expect(
  await page.locator("#mobile-navigation").isVisible(),
  "Mobile navigation opens",
);
expect(
  (await page.getByRole("button", { name: "Close navigation menu" }).count()) === 1,
  "Mobile navigation can be closed",
);
await page.getByRole("button", { name: "Close navigation menu" }).click();
await page
  .locator("#mobile-navigation")
  .waitFor({ state: "hidden", timeout: 5_000 })
  .catch(() => {});
expect(
  (await page.locator("#mobile-navigation").count()) === 0,
  "Mobile navigation closes fully",
);

console.log("\nCatalogue search and filter checks\n");

await page.setViewportSize({ width: 1366, height: 1000 });
await page.goto(`${base}/products`, { waitUntil: "networkidle" });

expect(
  (await page.locator("[data-product-card]").count()) === 11,
  "Catalogue renders all 11 products",
);

await page.locator('[data-filter="syrups"]').click();
expect(
  (await page.locator("[data-product-card]").count()) === 2,
  "Category filter narrows the catalogue to 2 syrups",
);

await page.getByLabel("Search products").fill("moringa");
expect(
  (await page.locator("[data-product-card]").count()) === 0,
  "Search combines correctly with the active category filter",
);

await page.getByRole("button", { name: "Reset filters" }).click();
await page.getByLabel("Search products").fill("moringa");
expect(
  (await page.locator("[data-product-card]").count()) === 1,
  "Ingredient/product search returns the Moringa product",
);

const resultText = await page.locator("[data-result-count]").innerText();
expect(resultText.trim().startsWith("1"), "Live result count updates to 1");

await page.getByRole("button", { name: "Clear search" }).click();
expect(
  (await page.locator("[data-product-card]").count()) === 11,
  "Clearing search restores all products",
);

await page.goto(`${base}/products?category=syrups`, {
  waitUntil: "networkidle",
});
expect(
  (await page.locator("[data-product-card]").count()) === 2 &&
    (await page.locator('[data-filter="syrups"]').getAttribute("aria-pressed")) ===
      "true",
  "Category deep links initialise the correct filter",
);

console.log("\nProduct detail and WhatsApp checks\n");

await page.goto(`${base}/products/ashwagandha-capsules`, {
  waitUntil: "networkidle",
});

const productEnquiryHref = await page
  .locator('main a[href*="wa.me"]')
  .first()
  .getAttribute("href");
const decodedEnquiry = decodeURIComponent(productEnquiryHref ?? "");

expect(
  decodedEnquiry.includes("Ashwagandha Capsules") &&
    decodedEnquiry.includes("₹999"),
  "PDP WhatsApp link includes the product name and confirmed price",
);

expect(
  (await page.locator("table").count()) > 0,
  "PDP renders the printed ingredient table",
);

await page.goto(`${base}/products/ortho-gen-deep-pain-relief-roll-on`, {
  waitUntil: "networkidle",
});
expect(
  (await page.getByText("Suggested use pending").count()) === 1,
  "Roll-On displays the required suggested-use placeholder",
);

await page.goto(`${base}/products/slim-tea`, {
  waitUntil: "networkidle",
});
expect(
  (await page.getByText("Suggested use pending").count()) === 1,
  "Slim Tea displays the required suggested-use placeholder",
);

console.log("\nContact enquiry form checks\n");

await page.goto(`${base}/contact`, { waitUntil: "networkidle" });
await page.evaluate(() => {
  window.open = (url) => {
    window.__lastOpenedEnquiry = typeof url === "string" ? url : "";
    return null;
  };
});

await page.getByLabel(/Your name/).fill("Test Enquiry");
await page.getByLabel(/Phone/).fill("9999999999");
await page.getByLabel("Product of interest").selectOption("ashwagandha-capsules");
await page.getByLabel(/Your message/).fill("Is the 60-capsule pack available?");
await page.getByRole("button", { name: "Send enquiry via WhatsApp" }).click();

const openedEnquiry = await page.evaluate(
  () => window.__lastOpenedEnquiry ?? "",
);
const decodedForm = decodeURIComponent(openedEnquiry);

expect(
  decodedForm.includes("Ashwagandha Capsules") &&
    decodedForm.includes("MRP ₹999") &&
    decodedForm.includes("9999999999") &&
    decodedForm.includes("Is the 60-capsule pack available?"),
  "Enquiry form prepares a complete WhatsApp message",
);

console.log("\nScreenshots\n");

async function scrollThroughPage() {
  await page.evaluate(async () => {
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const step = Math.max(320, Math.round(window.innerHeight * 0.75));
    for (let top = 0; top < document.body.scrollHeight; top += step) {
      window.scrollTo({ top, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    root.style.scrollBehavior = previousBehavior;
  });
  await page.waitForTimeout(350);
}

for (const target of screenshotTargets) {
  await page.setViewportSize({ width: target.width, height: 1000 });
  await page.goto(`${base}${target.route}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await scrollThroughPage();
  const filePath = path.join(screenshotDir, `${target.name}.png`);
  await page.screenshot({ path: filePath, fullPage: true });
  console.log(`Saved ${path.relative(process.cwd(), filePath)}`);
}

if (renderIssues.size > 0) {
  console.log("\nRender issues:");
  for (const issue of renderIssues) {
    console.log(`- ${issue}`);
    failures.push(issue);
  }
}

if (consoleErrors.size > 0) {
  console.log("\nConsole / network errors:");
  for (const error of consoleErrors) {
    console.log(`- ${error}`);
  }
} else {
  pass("No browser console or same-origin network errors");
}

await browser.close();

console.log(`\n${failures.length === 0 ? "ALL CHECKS PASSED" : `${failures.length} CHECK(S) FAILED`}`);

if (failures.length > 0) {
  process.exitCode = 1;
}
