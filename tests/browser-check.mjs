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

  // Above-the-fold functional check: featured spotlight starts well within the first 1000px viewport
  const productsTop = await desktop.locator("#products").evaluate((el) => el.getBoundingClientRect().top);
  check(productsTop < 480, `available spotlight should appear above the fold, got top=${productsTop}`);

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

  const productLinkCount = await desktop.locator("main a.product-link").count();
  check(productLinkCount === 1, `expected sole direct product site link on home, got ${productLinkCount}`);
  check(
    await desktop.locator("#suite-roadmap a.product-link").count() === 0,
    "incoming roadmap cards must not expose product links",
  );

  check(await noHorizontalOverflow(desktop), "desktop home has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-home.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Theme toggle on Home
  await desktop.locator("[data-theme-toggle]").click();
  check(
    await desktop.locator("html").getAttribute("data-theme") === "dark",
    "theme toggle did not switch to dark theme",
  );
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-home-dark.png", import.meta.url).pathname,
    fullPage: true,
  });
  await desktop.locator("[data-theme-toggle]").click();
  check(
    await desktop.locator("html").getAttribute("data-theme") === "light",
    "theme toggle did not switch back to light theme",
  );

  // Follow direct link to Object Storage site
  await desktop.locator("#object-storage a.product-link").click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/"), `unexpected Object Storage URL: ${desktop.url()}`);
  check(
    await desktop.getByRole("heading", { level: 1, name: "Magrathea Object Storage", exact: true }).isVisible(),
    "Object Storage h1 is not visible",
  );
  check(
    await desktop.locator("#quickstart").isVisible(),
    "Step 0 Quick Start card is not visible on Object Storage page",
  );

  // Verify single authoritative 4-row Supported Access table & direct scenario jump buttons
  const reqRows = await desktop.locator("#requirements .req-table tbody tr").count();
  check(reqRows === 4, `expected exactly 4 adapter requirement rows, got ${reqRows}`);
  check(
    await desktop.locator("#adapter-timemachine .badge--incoming").textContent() === "...incoming",
    "4th adapter must display ...incoming badge",
  );

  await desktop.locator('#adapter-timemachine [data-open-scenario="tm-native"]').click();
  check(
    await desktop.locator("#panel-tm-native").isVisible(),
    "clicking Time Machine preview guide button did not activate #panel-tm-native",
  );

  await desktop.locator('#adapter-s3 [data-open-scenario="s3-sync"]').click();
  check(
    await desktop.locator("#panel-s3-sync .term-mock").first().isVisible(),
    "clicking S3 sync guide button did not show terminal preview in #panel-s3-sync",
  );

  await desktop.locator('#adapter-samba [data-open-scenario="tm-samba"]').click();
  check(
    await desktop.locator("#panel-tm-samba").isVisible(),
    "clicking SMB Time Machine guide button did not activate #panel-tm-samba",
  );
  await desktop.locator('#panel-tm-samba [data-goto-step="3"]').click();
  check(
    await desktop.locator('#panel-tm-samba [data-slide="3"]').isVisible(),
    "Time Machine Samba Step 4 (Full Restore) preview slide did not activate",
  );
  await desktop.locator('#panel-tm-samba [data-goto-step="0"]').click();

  check(await noHorizontalOverflow(desktop), "desktop Object Storage page has horizontal overflow");
  await desktop.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-object-storage.png", import.meta.url).pathname,
    fullPage: true,
  });

  await desktop.locator("[data-theme-toggle]").click();
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-object-storage-dark.png", import.meta.url).pathname,
    fullPage: true,
  });
  await desktop.locator("[data-theme-toggle]").click();

  // Navigate to dedicated Benchmarks subpage
  await desktop.locator('.callout-strip a[href="benchmarks/"]').click();
  await desktop.waitForLoadState("networkidle");
  check(
    desktop.url().endsWith("/object-storage/benchmarks/"),
    `unexpected Benchmarks URL: ${desktop.url()}`,
  );
  check(
    await desktop.locator("#measurements .bench-table tbody tr").count() === 5,
    "expected 5 MinIO Warp reference measurement rows on /object-storage/benchmarks/",
  );
  check(
    await desktop.locator('#methodology a[href="https://docs.min.io/aistor/operations/benchmarking/"]').isVisible(),
    "expected visible MinIO official benchmarking methodology link (docs.min.io) on /object-storage/benchmarks/",
  );
  check(
    await desktop.locator('#methodology a[href="https://docs.min.io/warp/"]').isVisible(),
    "expected visible MinIO Warp official docs link (docs.min.io/warp) on /object-storage/benchmarks/",
  );
  check(await noHorizontalOverflow(desktop), "desktop Benchmarks page has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-benchmarks.png", import.meta.url).pathname,
    fullPage: true,
  });
  await desktopContext.close();

  // Narrow mobile (320x720) & regular mobile (390x844) checks across all 3 pages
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
    if (label === "mobile") {
      await page.screenshot({
        path: new URL("../test-results/site-mobile-object-storage.png", import.meta.url).pathname,
        fullPage: true,
      });
    }

    await page.goto(`${baseUrl}/object-storage/benchmarks/`, { waitUntil: "networkidle" });
    check(await noHorizontalOverflow(page), `${label} Benchmarks page has horizontal overflow`);
    await ctx.close();
  }

  // JavaScript-free check across all 3 pages
  const noJsCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJs = await noJsCtx.newPage();
  watchPage(noJs, "no-js");
  for (const route of ["/", "/object-storage/", "/object-storage/benchmarks/"]) {
    await noJs.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    check(await noJs.locator("#site-nav").isVisible(), `JavaScript-free navigation is hidden on ${route}`);
    check(await noHorizontalOverflow(noJs), `JavaScript-free page overflows on ${route}`);
  }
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

console.log("BROWSER CHECK: PASS (/, /object-storage/, and /object-storage/benchmarks/ across desktop, mobile, 320px, and no-JS)");
