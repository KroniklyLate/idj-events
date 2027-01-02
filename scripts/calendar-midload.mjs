import { chromium } from "playwright";

const base = process.env.CALENDAR_BASE_URL || "http://127.0.0.1:3000";

function monthTitle(date) {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

function isoDate(year, monthIndex0, day) {
  return `${year}-${String(monthIndex0 + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

const now = new Date();
const january = { year: now.getFullYear(), monthIndex0: now.getMonth() };
const februaryDate = new Date(january.year, january.monthIndex0 + 1, 1);
const february = {
  year: februaryDate.getFullYear(),
  monthIndex0: februaryDate.getMonth(),
};

const januaryEvent = {
  id: "jan-event",
  title: "Current Month Harbor Night",
  date: isoDate(january.year, january.monthIndex0, 12),
  event_type_label: "Nightlife",
};
const februaryEvent = {
  id: "feb-event",
  title: "Next Month Ridge Night",
  date: isoDate(february.year, february.monthIndex0, 9),
  event_type_label: "Nightlife",
};

const browser = await chromium.launch({
  executablePath: "/usr/bin/google-chrome",
  args: ["--no-sandbox"],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

let januaryGate;
const januaryWait = new Promise((resolve) => {
  januaryGate = resolve;
});
let februaryGate;
const februaryWait = new Promise((resolve) => {
  februaryGate = resolve;
});

await page.route("**/api/calendar**", async (route) => {
  const url = new URL(route.request().url());
  const from = url.searchParams.get("from") || "";
  const month = Number(from.slice(5, 7));
  if (month === january.monthIndex0 + 1) {
    await januaryWait;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ events: [januaryEvent] }),
    });
    return;
  }
  if (month === february.monthIndex0 + 1) {
    await februaryWait;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ events: [februaryEvent] }),
    });
    return;
  }
  await route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify({ events: [] }),
  });
});

await page.goto(`${base}/calendar`, { waitUntil: "domcontentloaded" });
await page.getByText("Loading…").waitFor({ timeout: 10000 });

const next = page.getByRole("button", { name: /Next/ });
const prev = page.getByRole("button", { name: /Prev/ });
if (!(await next.isDisabled()) || !(await prev.isDisabled())) {
  throw new Error("Prev/Next stayed enabled during the initial load");
}

await next.click({ force: true });
const headerDuringLoad = await page.locator("h2").first().innerText();
if (headerDuringLoad !== monthTitle(new Date(january.year, january.monthIndex0, 1))) {
  throw new Error(`Header changed during load: ${headerDuringLoad}`);
}

januaryGate();
await page.getByText("Current Month Harbor Night").first().waitFor({ timeout: 10000 });
await page.getByText("Loading…").waitFor({ state: "hidden", timeout: 10000 });

const februaryClick = next.click();
await page.getByText("Loading…").waitFor({ timeout: 10000 });
if (!(await next.isDisabled())) {
  throw new Error("Next stayed enabled while February was loading");
}
februaryGate();
await februaryClick;
await page.getByText("Next Month Ridge Night").first().waitFor({ timeout: 10000 });

const header = await page.locator("h2").first().innerText();
const expectedFebruary = monthTitle(februaryDate);
if (header !== expectedFebruary) {
  throw new Error(`Expected header ${expectedFebruary}, got ${header}`);
}
if (await page.getByText("Current Month Harbor Night").count()) {
  throw new Error("Previous month data remained after navigating forward");
}

await page.setViewportSize({ width: 360, height: 780 });
await page.waitForTimeout(200);
const narrowBox = await page.locator("button.press-feedback").first().boundingBox();
if (!narrowBox || narrowBox.width < 44) {
  throw new Error(`Day cell width at 360px is ${narrowBox?.width ?? "missing"}`);
}

console.log(
  JSON.stringify({
    ok: true,
    header,
    event: "Next Month Ridge Night",
    narrowDayWidth: narrowBox.width,
  }),
);

await browser.close();
