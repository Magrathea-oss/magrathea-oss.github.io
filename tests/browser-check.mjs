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

  // Verify user search & category filter chips + dark theme toggle
  await desktop.locator("[data-product-search]").fill("Time Machine");
  check(
    await desktop.locator("[data-product-grid] .product-card:visible").count() === 1,
    "user search for 'Time Machine' did not match Object Storage",
  );
  await desktop.locator("[data-product-search]").fill("");

  await desktop.locator('[data-filter="available"]').click();
  check(
    await desktop.locator("[data-product-grid] .product-card:visible").count() === 1,
    "available filter chip did not narrow catalog to 1 open product",
  );
  await desktop.locator('[data-filter="all"]').click();
  check(
    await desktop.locator("[data-product-grid] .product-card:visible").count() === 6,
    "all filter chip did not restore all 6 suite products",
  );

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
  await desktop.locator("#products a.product-link").click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/"), `unexpected Object Storage URL: ${desktop.url()}`);
  check(
    await desktop.getByRole("heading", { level: 1, name: "Magrathea Object Storage", exact: true }).isVisible(),
    "Object Storage h1 is not visible",
  );

  // Verify Guided Scenarios Studio (Time Machine Backup & Restore via Samba & Dedicated Time Machine) + Benchmarks
  check(
    await desktop.locator("#panel-tm-samba").isVisible(),
    "first scenario panel (Time Machine Backup & Restore via SMB/Samba) should be visible by default",
  );
  await desktop.locator('#panel-tm-samba [data-goto-step="3"]').click();
  check(
    await desktop.locator('#panel-tm-samba [data-slide="3"]').isVisible(),
    "Time Machine Samba Step 4 (Full Restore) animated slide did not activate",
  );
  await desktop.locator("#tab-tm-native").click();
  check(
    await desktop.locator("#panel-tm-native").isVisible(),
    "second scenario panel (Dedicated Time Machine ...incoming) did not open",
  );
  await desktop.locator("#tab-tm-samba").click();
  check(
    await desktop.locator("#benchmarks .bench-table tbody tr").count() === 5,
    "expected 5 MinIO Warp reference measurement rows in #benchmarks",
  );
  check(
    await desktop.locator('#benchmarks a[href="https://docs.min.io/aistor/operations/benchmarking/"]').first().isVisible(),
    "expected visible MinIO official benchmarking methodology link (docs.min.io) in #benchmarks",
  );
  check(
    await desktop.locator('#benchmarks a[href="https://docs.min.io/warp/"]').first().isVisible(),
    "expected visible MinIO Warp official docs link (docs.min.io/warp) in #benchmarks",
  );

  // Verify user device filter on Object Storage (Windows -> 3 active ways, macOS -> 4 ways incl. Time Machine)
  await desktop.locator('[data-device="windows"]').click();
  check(
    await desktop.locator("[data-device-grid] .adapter-card:visible").count() === 3,
    "Windows device filter should show 3 compatible connection methods (S3, WebDAV, SMB)",
  );
  await desktop.locator('[data-device="mac"]').click();
  check(
    await desktop.locator("[data-device-grid] .adapter-card:visible").count() === 4,
    "macOS device filter should show 4 connection methods including incoming Time Machine",
  );
  await desktop.locator('[data-device="all"]').click();

  const reqRows = await desktop.locator("#requirements .req-table tbody tr").count();
  check(reqRows === 4, `expected exactly 4 adapter requirement rows, got ${reqRows}`);
  check(
    await desktop.locator("#adapter-timemachine .badge--incoming").textContent() === "...incoming",
    "4th adapter must display ...incoming badge",
  );
  check(await noHorizontalOverflow(desktop), "desktop Object Storage page has horizontal overflow");
  await desktop.evaluate(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo(0, 0);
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
    if (label === "mobile") {
      await page.screenshot({
        path: new URL("../test-results/site-mobile-object-storage.png", import.meta.url).pathname,
        fullPage: true,
      });
    }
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
