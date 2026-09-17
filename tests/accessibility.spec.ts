import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const publicRoutes = ["/", "/services", "/products", "/faq-policies", "/book"];

for (const route of publicRoutes) {
  test(`${route} exposes a bypass to its main content`, async ({ page }) => {
    await page.goto(route);
    await page.keyboard.press("Tab");

    const skip = page.getByRole("link", { name: "Skip to main content" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();

    await page.keyboard.press("Enter");
    await expect(page.locator("main#main-content")).toBeFocused();
  });

  test(`${route} has no automatically detected accessibility violations`, async ({
    page,
  }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        targets: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });

  for (const width of [320, 390]) {
    test(`${route} does not overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });
  }

  test(`${route} has no detected mobile accessibility violations`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(
      results.violations.map((violation) => ({
        id: violation.id,
        targets: violation.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  });
}

test("booking route retains the Square handoff", async ({ page }) => {
  await page.goto("/book");
  await expect(page.getByRole("link", { name: "Book An Appointment" })).toHaveAttribute(
    "href",
    /^https:\/\/square\.site\/book\//,
  );
});

test("offstage mobile booking dock is absent from keyboard order", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  for (let index = 0; index < 50; index += 1) {
    await page.keyboard.press("Tab");
    const focusIsInHiddenDock = await page.evaluate(() => {
      const dock = document.querySelector<HTMLElement>(".mobile-cta");
      return Boolean(
        dock &&
        getComputedStyle(dock).opacity === "0" &&
        document.activeElement?.closest(".mobile-cta"),
      );
    });
    expect(focusIsInHiddenDock).toBe(false);
  }
});

test("mobile booking dock is available when shown after scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 1200));
  await expect(page.locator("html")).toHaveAttribute("data-scroll", "down");
  await page.evaluate(() => window.scrollTo(0, 900));
  await expect(page.locator(".mobile-cta")).toHaveCSS("visibility", "visible");
  await expect(
    page.locator(".mobile-cta").getByRole("link", { name: "Book an appointment" }),
  ).toBeVisible();
});

test("shared footer does not overflow a 1280px desktop viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("footer policy link leads to the policy content it names", async ({ page }) => {
  await page.goto("/");
  await page
    .locator(".footer-legal")
    .getByRole("link", { name: "FAQ & Policies" })
    .click();
  await expect(page).toHaveURL(/\/faq-policies$/);
  await expect(
    page.getByRole("heading", { name: /frequently asked questions/i }),
  ).toBeVisible();
});

test("keyboard users can reach the Square booking handoff", async ({ page }) => {
  await page.goto("/");
  const booking = page.getByRole("link", { name: "Book Your Appointment" });
  await booking.focus();
  await expect(booking).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/book$/);
  await expect(page.getByRole("link", { name: "Book An Appointment" })).toHaveAttribute(
    "href",
    /^https:\/\/square\.site\/book\//,
  );
});

test("phone booking CTA goes directly to Square", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Book Your Appointment" })).toHaveAttribute(
    "href",
    /^https:\/\/square\.site\/book\//,
  );
});

test("FAQ questions open from the keyboard", async ({ page }) => {
  await page.goto("/faq-policies");
  const question = page.locator(".faq-policy-question").filter({
    has: page.getByText("Do I need to create an account to book?"),
  });
  await question.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(question).toHaveAttribute("open", "");
});

test("reduced-motion preference disables the mobile effects engine", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveAttribute("data-mfx", "on");
});

test("reduced-motion preference avoids smooth document scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
});

test("phone service carousel can be focused and scrolled with the keyboard", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Service previews" });
  await carousel.focus();
  await expect(carousel).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => carousel.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
});
