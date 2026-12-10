// Day 7: Playwright for this Astro portfolio.
// Local: builds the site and serves it on Astro's preview port, 4321.
// Through a tunnel: BASE_URL=https://<random-words>.trycloudflare.com bun x playwright test
import { defineConfig } from "@playwright/test";

const live = process.env.BASE_URL;

export default defineConfig({
	testDir: "./tests",
	use: {
		baseURL: live ?? "http://localhost:4321",
		viewport: { width: 390, height: 844 }, // a phone first
	},
	webServer: live
		? undefined
		: { command: "bun run build && bun run preview", url: "http://localhost:4321", reuseExistingServer: true },
});
