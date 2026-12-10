// Day 7: axe checks every page against WCAG 2.2 A and AA,
// in English and Arabic (RTL), light and dark. Language and theme are saved in localStorage.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
	"/",
	"/about/",
	"/projects/",
	"/projects/docker-integration/",
	"/projects/flower-shop/",
	"/projects/limu-student-portal/",
	"/contact/",
	"/404",
];
const MODES = [
	{ lang: "en", theme: "light" },
	{ lang: "ar", theme: "light" },
	{ lang: "en", theme: "dark" },
	{ lang: "ar", theme: "dark" },
];

for (const path of PAGES) {
	for (const { lang, theme } of MODES) {
		test(`${path} (${lang}, ${theme}) has no WCAG A/AA violations`, async ({ page }) => {
			await page.addInitScript(
				([l, t]) => {
					localStorage.setItem("lang", l);
					localStorage.setItem("theme", t);
				},
				[lang, theme],
			);
			await page.emulateMedia({ reducedMotion: "reduce" }); // skip the zipper intro
			await page.goto(path);
			const results = await new AxeBuilder({ page })
				.withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
				.analyze();
			expect(results.violations).toEqual([]);
		});
	}
}
