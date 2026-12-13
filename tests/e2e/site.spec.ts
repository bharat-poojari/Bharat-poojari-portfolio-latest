import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const routes = ["/", "/about", "/education", "/experience", "/skills", "/projects",
  "/projects/offyai", "/projects/furniqo", "/projects/drilldeck", "/projects/primenews",
  "/projects/codepolish", "/projects/portfolios",
  "/certifications", "/contact"];

const watch = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
};

for (const route of routes) {
  test(`renders ${route} without errors or broken images`, async ({ page }) => {
    const errors = watch(page);
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll("img")) img.loading = "eager";
      await Promise.all([...document.images].filter((i) => !i.closest("dialog")).map((i) => i.decode().catch(() => {})));
    });
    const broken = await page.evaluate(() => [...document.images].filter((i) => !i.closest("dialog") && !i.naturalWidth).map((i) => i.src));
    expect(broken).toEqual([]);
    expect(errors).toEqual([]);
  });

  for (const theme of ["dark", "light"]) {
    test(`has no accessibility violations on ${route} (${theme})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce", colorScheme: theme as "dark" | "light" });
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 4).join(" | ")}`)).toEqual([]);
    });
  }
}

for (const width of [320, 390, 768, 1280, 1920]) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of routes) {
      await page.goto(route);
      const over = await page.evaluate(() => {
        const w = document.documentElement.clientWidth;
        // An element counts if it sticks out and no ancestor clips or scrolls it.
        return [...document.querySelectorAll("main *")].filter((el) => {
          if (el.getBoundingClientRect().right <= w + 1) return false;
          for (let p = el.parentElement; p && p !== document.body; p = p.parentElement)
            if (getComputedStyle(p).overflowX !== "visible") return false;
          return !el.closest("[aria-hidden=true]");
        }).map((el) => `${el.tagName}.${el.className}`).slice(0, 3);
      });
      expect(over, route).toEqual([]);
    }
  });
}

test("global search finds a skill and navigates", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Search portfolio/ }).click();
  await page.getByRole("combobox", { name: "Search portfolio" }).fill("tailwind");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/skills\?skill=tailwind/);
  await expect(page.getByTestId("skill-detail")).toContainText("Tailwind CSS");
});

test("Ctrl+K opens search and Escape closes it", async ({ page }) => {
  await page.goto("/about");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog", { name: "Search the portfolio" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog", { name: "Search the portfolio" })).toBeHidden();
});

test("theme choice persists across reloads", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("mobile menu navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/experience/);
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
});

test("academic milestones switch by click and keyboard, with a document viewer", async ({ page }) => {
  await page.goto("/education");
  await expect(page.locator("canvas")).toBeVisible();
  await page.getByRole("tab", { name: /PUC/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText("88.33%");
  await page.keyboard.press("ArrowLeft");
  await expect(page.getByRole("tabpanel")).toContainText("93.76%");
  await page.getByRole("button", { name: "Open document viewer for SSLC Marks Statement" }).click();
  const dialog = page.getByRole("dialog", { name: "SSLC Marks Statement document viewer" });
  await dialog.getByRole("button", { name: "Zoom in" }).click();
  await expect(dialog.getByRole("button", { name: "Reset zoom" })).toHaveText("150%");
  await dialog.getByRole("button", { name: "Close document viewer" }).click();
  await expect(dialog).toBeHidden();
});

test("skill comparison and project links work", async ({ page }) => {
  await page.goto("/skills?skill=llamacpp");
  await page.getByLabel("First technology").selectOption("mongodb");
  await expect(page.getByRole("region", { name: "Compare technologies" })).toContainText("No public project evidence");
  await page.getByTestId("skill-detail").getByRole("link", { name: "OffyAI" }).click();
  await expect(page).toHaveURL(/projects\/offyai/);
});

test("resume and documents download", async ({ page, request }) => {
  await page.goto("/");
  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("link", { name: "Download Resume" }).click()]);
  expect(download.suggestedFilename()).toBe("Bharat_Poojari_Resume.pdf");
  for (const f of ["BCA_Marksheet", "PUC_Marksheet", "SSLC_Marksheet", "frontend-certificate", "iot-certificate"])
    expect((await request.get(`/docs/${f}.pdf`)).status(), f).toBe(200);
});

test("contact form validates, then reports that email is not configured", async ({ page }) => {
  await page.goto("/contact");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Send message" }).click();
  const nameField = page.getByLabel(/Your name/);
  expect(
    await nameField.evaluate((element) => (element as HTMLInputElement).validity.valid),
  ).toBe(false);
  await page.getByLabel(/Your name/).fill("Asha Rao");
  await page.getByLabel(/Your email/).fill("asha@example.com");
  await page.getByLabel("Subject").fill("Hello");
  await page.getByLabel(/Your message/).fill("A message that is long enough.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText(/The form is not connected yet/)).toBeVisible();
});

test("metadata routes, security headers and 404", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image"]) expect((await request.get(path)).status(), path).toBe(200);
  expect((await request.get("/")).headers()["x-content-type-options"]).toBe("nosniff");
  expect((await request.get("/projects/nope")).status()).toBe(404);
});
