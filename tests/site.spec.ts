import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", h1: "I build web and mobile products end to end." },
  { path: "/projects", h1: "Projects" },
  { path: "/experience", h1: "Professional experience" },
  { path: "/expertise", h1: "Technical expertise" },
  { path: "/about", h1: "About" },
  { path: "/contact", h1: "Contact" },
  { path: "/case-studies", h1: "Case studies" },
  { path: "/case-studies/white-label-wallet", h1: "One codebase, many brands" },
  { path: "/case-studies/multi-tenant-saas", h1: "Multi-tenant SaaS on PostgreSQL" },
  { path: "/case-studies/performance-and-migrations", h1: "Performance and modernization" },
  { path: "/es", h1: "Construyo productos web y mobile de punta a punta." },
  { path: "/es/projects", h1: "Proyectos" },
  { path: "/es/case-studies/multi-tenant-saas", h1: "SaaS multi-tenant sobre PostgreSQL" },
];

test.describe("pages", () => {
  for (const { path, h1 } of PAGES) {
    test(`renders ${path}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
      await expect(page).toHaveTitle(/Ramiro Toulemonde/);
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const viewport = page.viewportSize()!.width;
      expect(scrollWidth, "no horizontal overflow").toBeLessThanOrEqual(viewport);
      expect(errors).toEqual([]);
    });
  }

  test("unknown routes show the 404 page", async ({ page }) => {
    await page.goto("/does-not-exist");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  });
});

test.describe("seo", () => {
  test("sets lang, canonical and hreflang per locale", async ({ page }) => {
    await page.goto("/es/projects");
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.ramirotoulemonde.com.ar/es/projects");
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", "https://www.ramirotoulemonde.com.ar/projects");
  });

  test("serves sitemap, robots and og image", async ({ request }) => {
    for (const path of ["/sitemap.xml", "/robots.txt", "/og.png", "/favicon.svg"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });
});

test.describe("navigation", () => {
  test("switches language and keeps the current page", async ({ page }) => {
    await page.goto("/experience");
    await page.getByRole("link", { name: "Español" }).click();
    await expect(page).toHaveURL(/\/es\/experience$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Experiencia profesional");
    await page.getByRole("link", { name: "English" }).click();
    await expect(page).toHaveURL(/\/experience$/);
  });

  test("main navigation reaches every section", async ({ page, isMobile }) => {
    await page.goto("/");
    for (const [name, h1] of [
      ["Projects", "Projects"],
      ["Experience", "Professional experience"],
      ["Expertise", "Technical expertise"],
      ["About", "About"],
      ["Contact", "Contact"],
    ]) {
      if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
      await page.getByRole("navigation", { name: isMobile ? "Mobile" : "Main" }).getByRole("link", { name }).click();
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(h1);
    }
  });

  test("project filters narrow the list", async ({ page }) => {
    await page.goto("/projects");
    const cards = page.locator("article");
    const total = await cards.count();
    await page.getByRole("button", { name: "AI-powered" }).click();
    await expect(page.getByRole("button", { name: "AI-powered" })).toHaveAttribute("aria-pressed", "true");
    const ai = await cards.count();
    expect(ai).toBeGreaterThan(0);
    expect(ai).toBeLessThan(total);
  });

  test("command palette opens with the keyboard and navigates", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard shortcut is a desktop feature");
    await page.goto("/");
    await page.keyboard.press("ControlOrMeta+k");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.type("wallet");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/case-studies\/white-label-wallet$/);
    await expect(dialog).toBeHidden();
  });
});

test.describe("theme", () => {
  test("toggles and persists across reloads", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Toggle color theme" }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "light");
  });
});

test.describe("cv downloads", () => {
  test("every CV link resolves to a PDF", async ({ page, request }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Pick the version closest to the role." }).first().click();
    const hrefs = await page.locator('a[href^="/cv/"]').evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute("href")!))]);
    expect(hrefs.length).toBeGreaterThanOrEqual(5);
    for (const href of hrefs) {
      const res = await request.get(href);
      expect(res.status(), href).toBe(200);
      expect(res.headers()["content-type"], href).toContain("pdf");
    }
  });
});

test.describe("contact form", () => {
  test("validates fields and submits", async ({ page }) => {
    await page.route("https://formsubmit.co/**", (route) => route.fulfill({ status: 200, json: { success: "true" } }));
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("This field is required.").first()).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();

    await page.getByRole("textbox", { name: "Name" }).fill("Jane Recruiter");
    await page.getByRole("textbox", { name: "Email" }).fill("jane@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("We have a Senior React Native role.");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toHaveText("Thanks! Your message was sent.");
  });
});

test.describe("accessibility", () => {
  for (const scheme of ["light", "dark"] as const) {
    for (const path of ["/", "/projects", "/experience", "/expertise", "/about", "/contact", "/case-studies/multi-tenant-saas", "/es"]) {
      test(`${path} has no serious axe violations (${scheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
        await page.goto(path);
        await page.getByRole("heading", { level: 1 }).waitFor();
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
        expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(", ")}`)).toEqual([]);
      });
    }
  }
});
