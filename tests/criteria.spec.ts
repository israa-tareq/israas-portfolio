// Day 7: the eight checks every portfolio must pass (see portfolio-criteria.md).
// Phone width (390 px, from playwright.config.ts) unless a test says otherwise.
// Reduced motion skips the zipper intro, so nothing covers the page while we look at it.
import { readdirSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import { site } from "../src/lib/site";

const PAGES = ["/", "/about/", "/projects/", "/projects/docker-integration/", "/projects/flower-shop/", "/projects/limu-student-portal/", "/contact/", "/404"];
const PROJECTS = readdirSync("src/content/projects")
	.filter((f) => f.endsWith(".md"))
	.map((f) => f.replace(/\.md$/, ""));

test.beforeEach(async ({ page }) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
});

// 1
test("1. Who you are: name and role are visible on the home page without scrolling", async ({ page }) => {
	await page.goto("/");
	const h1 = page.locator("h1");
	await expect(h1).toContainText(site.name);
	await expect(h1).toBeInViewport();
	const role = page.getByText(site.role.en, { exact: true });
	await expect(role).toBeVisible();
	await expect(role).toBeInViewport();
});

// 2
for (const id of PROJECTS) {
	test(`2. Your work: the home page opens /projects/${id}`, async ({ page }) => {
		await page.goto("/");
		const link = page.locator(`main a[href="/projects/${id}"], main a[href="/projects/${id}/"]`).first();
		await expect(link).toBeVisible();
		await link.click();
		await expect(page).toHaveURL(new RegExp(`/projects/${id}/?$`));
		await expect(page.locator("h1")).toBeVisible();
	});
}

// 3
test("3. Page names: every page has one h1 and its own <title>", async ({ page }) => {
	const titles = new Set<string>();
	for (const path of PAGES) {
		await page.goto(path);
		await expect(page.locator("h1"), `${path}: exactly one h1`).toHaveCount(1);
		const title = await page.title();
		expect(title.trim(), `${path}: has a <title>`).not.toBe("");
		expect(titles.has(title), `${path}: title "${title}" is used by another page`).toBe(false);
		titles.add(title);
	}
});

// 4
/** what makes focus visible: compare the link's look with and without focus */
const look = (page: Page) =>
	page.evaluate(() => {
		const el = document.activeElement as HTMLElement;
		const s = getComputedStyle(el);
		return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.transform].join(" | ");
	});

for (const path of PAGES) {
	test(`4. Contact by keyboard: Tab reaches the contact link on ${path}, with a visible focus ring`, async ({ page }) => {
		await page.goto(path);
		let found = false;
		for (let i = 0; i < 40 && !found; i++) {
			await page.keyboard.press("Tab");
			found = await page.evaluate(() => /^\/contact\/?$/.test(document.activeElement?.getAttribute("href") ?? ""));
		}
		expect(found, "the contact link is reached within 40 Tabs").toBe(true);
		const focused = await look(page);
		// same link, focus taken away
		await page.evaluate(() => (document.activeElement as HTMLElement).setAttribute("data-was-focused", ""));
		await page.evaluate(() => (document.activeElement as HTMLElement).blur());
		const unfocused = await page.locator("[data-was-focused]").evaluate((el) => {
			const s = getComputedStyle(el);
			return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.transform].join(" | ");
		});
		expect(focused, "the link looks different when it has keyboard focus").not.toBe(unfocused);
		expect(focused.startsWith("none"), "the focus outline is not turned off").toBe(false);
	});
}

// 5
for (const path of PAGES) {
	test(`5. Images: every image on ${path} has alt text (or alt="" for decoration)`, async ({ page }) => {
		await page.goto(path);
		const missing = await page.locator("img:not([alt])").evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).src));
		expect(missing).toEqual([]);
	});
}

// 6
for (const path of PAGES) {
	test(`6. No sideways scroll: ${path} at 320 px`, async ({ page }) => {
		await page.setViewportSize({ width: 320, height: 640 });
		await page.goto(path);
		const sideways = await page.evaluate(() => {
			window.scrollTo(200, 0);
			return { scrollX: window.scrollX, wider: document.documentElement.scrollWidth > document.documentElement.clientWidth };
		});
		expect(sideways).toEqual({ scrollX: 0, wider: false });
	});
}

// 7
test("7. Lost visitors: a wrong address shows the 404 page with a link back home", async ({ page }) => {
	const res = await page.goto("/this-page-does-not-exist/");
	expect(res?.status()).toBe(404);
	await expect(page.locator("h1")).toBeVisible();
	const home = page.locator('main a[href="/"]');
	await expect(home).toBeVisible();
	await home.click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.locator("h1")).toContainText(site.name);
});

// 8: this site has no /ar/ pages. Arabic is a switch that is remembered, so we check every page in Arabic instead.
test('8. Arabic pages: the language switch sets lang="ar" and dir="rtl", and every page keeps it', async ({ page }) => {
	await page.goto("/");
	const html = page.locator("html");
	await expect(html).toHaveAttribute("lang", "en");
	await page.locator("#lang-toggle").click();
	await expect(html).toHaveAttribute("lang", "ar");
	await expect(html).toHaveAttribute("dir", "rtl");
	for (const path of PAGES) {
		await page.goto(path);
		await expect(html, `${path} lang`).toHaveAttribute("lang", "ar");
		await expect(html, `${path} dir`).toHaveAttribute("dir", "rtl");
		await expect(page.getByText(site.nameAr).first(), `${path} shows Arabic text`).toBeAttached();
	}
});
