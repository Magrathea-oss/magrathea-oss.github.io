#!/usr/bin/env node
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import process from "node:process";

const host = "127.0.0.1";
const port = 4173;
const baseUrl = `http://${host}:${port}`;
const failures = [];
const localFailures = [];

const check = (condition, message) => {
  if (!condition) failures.push(message);
};

const server = spawn("python3", ["-m", "http.server", String(port), "--bind", host], {
  cwd: new URL("..", import.meta.url),
  stdio: "ignore",
});

const waitForServer = async () => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/`, { redirect: "manual" });
      if (response.ok) return;
    } catch (_error) {
      // Waiting for local static preview server.
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("Local preview server did not start");
};

const watchPage = (page, label) => {
  page.on("console", (message) => {
    if (message.type() === "error") failures.push(`${label} console error: ${message.text()}`);
  });
  page.on("pageerror", (error) => failures.push(`${label} page error: ${error.message}`));
  page.on("response", (response) => {
    const url = new URL(response.url());
    if (url.origin === baseUrl && response.status() >= 400 && url.pathname !== "/404.html") {
      localFailures.push(`${response.status()} ${url.pathname}`);
    }
  });
};

const noHorizontalOverflow = (page) => page.evaluate(
  () => document.documentElement.scrollWidth <= window.innerWidth + 1,
);

let browser;
try {
  await waitForServer();
  await mkdir(new URL("../test-results", import.meta.url), { recursive: true });
  browser = await chromium.launch({ headless: true });

  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const desktop = await desktopContext.newPage();
  watchPage(desktop, "desktop");
  const homeResp = await desktop.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  check(homeResp?.status() === 200, "desktop home did not return HTTP 200");

  // Above-the-fold functional check: product grid starts well within the first 1000px viewport!
  const productsTop = await desktop.locator("#products").evaluate((el) => el.getBoundingClientRect().top);
  check(productsTop < 520, `products directory should appear above the fold, got top=${productsTop}`);

  for (const product of [
    "Magrathea Object Storage",
    "Magrathea Git",
    "Magrathea Registry",
    "Magrathea PKI & KMS",
    "Magrathea CI/CD",
    "Magrathea Identity / OIDC",
  ]) {
    check(
      await desktop.getByRole("heading", { level: 3, name: product, exact: true }).isVisible(),
      `missing generic suite product card: ${product}`,
    );
  }

  const productLinkCount = await desktop.locator("#products a.product-link").count();
  check(productLinkCount === 1, `expected sole direct product site link on home, got ${productLinkCount}`);

  check(await noHorizontalOverflow(desktop), "desktop home has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-home.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Follow direct link to Object Storage site
  await desktop.locator("#products a.product-link").click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/"), `unexpected Object Storage URL: ${desktop.url()}`);
  check(
    await desktop.getByRole("heading", { level: 1, name: "Magrathea Object Storage", exact: true }).isVisible(),
    "Object Storage h1 is not visible",
  );
  const reqRows = await desktop.locator(".req-table tbody tr").count();
  check(reqRows === 4, `expected exactly 4 adapter requirement rows, got ${reqRows}`);
  check(
    await desktop.locator("#adapter-timemachine .badge--incoming").textContent() === "...incoming",
    "4th adapter must display ...incoming badge",
  );
  check(await noHorizontalOverflow(desktop), "desktop Object Storage page has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-object-storage.png", import.meta.url).pathname,
    fullPage: true,
  });
  await desktopContext.close();

  // Narrow mobile (320x720) & regular mobile (390x844) checks on both pages
  for (const [label, width, height] of [["mobile", 390, 844], ["narrow", 320, 720]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    watchPage(page, label);
    await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
    const menu = page.getByRole("button", { name: /Menu/i });
    check(await menu.isVisible(), `${label} menu button not visible`);
    await menu.click();
    check(await menu.getAttribute("aria-expanded") === "true", `${label} menu did not expand`);
    await page.keyboard.press("Escape");
    check(await menu.getAttribute("aria-expanded") === "false", `${label} Escape did not close menu`);
    check(await noHorizontalOverflow(page), `${label} home has horizontal overflow`);

    await page.goto(`${baseUrl}/object-storage/`, { waitUntil: "networkidle" });
    check(await noHorizontalOverflow(page), `${label} Object Storage page has horizontal overflow`);
    await ctx.close();
  }

  // JavaScript-free check
  const noJsCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJs = await noJsCtx.newPage();
  watchPage(noJs, "no-js");
  await noJs.goto(`${baseUrl}/object-storage/`, { waitUntil: "networkidle" });
  check(await noJs.locator("#site-nav").isVisible(), "JavaScript-free navigation is hidden");
  check(await noHorizontalOverflow(noJs), "JavaScript-free Object Storage page overflows");
  await noJsCtx.close();

  check(localFailures.length === 0, `local asset failures: ${[...new Set(localFailures)].join(", ")}`);
} catch (error) {
  failures.push(error.stack || error.message);
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}

if (failures.length) {
  console.error("BROWSER CHECK: FAIL");
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}

console.log("BROWSER CHECK: PASS (/ and /object-storage/ across desktop, mobile, 320px, and no-JS)");
