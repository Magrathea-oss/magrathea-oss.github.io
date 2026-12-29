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

const allRoutes = [
  "/",
  "/object-storage/",
  "/object-storage/manual/",
  "/object-storage/s3/",
  "/object-storage/smb/",
  "/object-storage/webdav/",
  "/object-storage/time-machine/",
  "/object-storage/sync/",
  "/object-storage/benchmarks/",
];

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
  check(await noHorizontalOverflow(desktop), "desktop home has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-home.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Navigate to Protocol Hub (/object-storage/)
  await desktop.locator("#object-storage a.product-link").click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/"), `unexpected Object Storage URL: ${desktop.url()}`);

  const protocolCards = await desktop.locator("#protocols .protocol-card").count();
  check(protocolCards === 5, `expected 5 protocol cards on /object-storage/, got ${protocolCards}`);
  const reqRows = await desktop.locator("#requirements .req-table tbody tr").count();
  check(reqRows === 5, `expected 5 protocol namespace rows, got ${reqRows}`);
  check(
    await desktop.locator("#adapter-timemachine .badge--incoming").textContent() === "...incoming",
    "Time Machine row must display ...incoming badge",
  );
  check(
    await desktop.locator("#adapter-sync .badge--incoming").textContent() === "...incoming",
    "Sync & Drive row must display ...incoming badge",
  );
  check(await noHorizontalOverflow(desktop), "desktop Object Storage protocol hub has horizontal overflow");
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-object-storage.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Open dedicated SMB Protocol page and verify 1:1 synchronized preview <-> instruction steps
  await desktop.locator('#protocols a[href="smb/"]').click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/smb/"), `unexpected SMB protocol URL: ${desktop.url()}`);
  await desktop.locator('#panel-tm-samba [data-goto-step="3"]').click();
  check(
    await desktop.locator('#panel-tm-samba [data-slide="3"]').isVisible(),
    "SMB Time Machine Step 4 preview slide did not activate",
  );
  check(
    await desktop.locator('#panel-tm-samba [data-step-item="3"]').evaluate((el) => el.classList.contains("is-active")),
    "SMB Time Machine Step 4 right-hand instruction did not highlight in sync",
  );
  // Click instruction step 1 on the right and verify left slide 1 activates!
  await desktop.locator('#panel-tm-samba [data-step-item="0"]').click();
  check(
    await desktop.locator('#panel-tm-samba [data-slide="0"]').isVisible(),
    "clicking instruction step 1 did not sync left preview slide 1",
  );
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-protocol-smb.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Open dedicated Sync & Drive incoming page and verify both Graphical Desktop and CLI tabs
  await desktop.locator('.proto-switcher a[href="../sync/"]').click();
  await desktop.waitForLoadState("networkidle");
  check(desktop.url().endsWith("/object-storage/sync/"), `unexpected Sync protocol URL: ${desktop.url()}`);
  check(await desktop.locator("#panel-desktop-drive").isVisible(), "Desktop Drive scenario should be visible");
  await desktop.locator("#tab-sync-cli").click();
  check(await desktop.locator("#panel-sync-cli .term-mock").first().isVisible(), "CLI sync scenario terminal did not open");
  await desktop.locator("#tab-desktop-drive").click();
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-protocol-sync.png", import.meta.url).pathname,
    fullPage: true,
  });

  // Verify remaining dedicated pages (S3, WebDAV, Time Machine, Benchmarks) on desktop
  for (const route of [
    "/object-storage/manual/",
    "/object-storage/s3/",
    "/object-storage/webdav/",
    "/object-storage/time-machine/",
    "/object-storage/benchmarks/",
  ]) {
    const resp = await desktop.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
    check(resp?.status() === 200, `desktop ${route} did not return HTTP 200`);
    check(await noHorizontalOverflow(desktop), `desktop ${route} has horizontal overflow`);
  }
  check(
    await desktop.locator("#measurements .bench-table tbody tr").count() === 5,
    "expected 5 MinIO Warp reference measurement rows on /object-storage/benchmarks/",
  );
  await desktop.screenshot({
    path: new URL("../test-results/site-desktop-benchmarks.png", import.meta.url).pathname,
    fullPage: true,
  });
  await desktopContext.close();

  // Narrow mobile (320x720) & regular mobile (390x844) checks across all 8 routes
  for (const [label, width, height] of [["mobile", 390, 844], ["narrow", 320, 720]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    watchPage(page, label);

    for (const route of allRoutes) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
      check(await noHorizontalOverflow(page), `${label} ${route} has horizontal overflow`);
    }
    await ctx.close();
  }

  // JavaScript-free check across all 8 routes
  const noJsCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJs = await noJsCtx.newPage();
  watchPage(noJs, "no-js");
  for (const route of allRoutes) {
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

console.log("BROWSER CHECK: PASS (all 9 routes across desktop, mobile, 320px, and no-JS)");
