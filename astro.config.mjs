// @ts-check
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Windows paths aren't case-sensitive, but Vite's module ids are. Opening the project as
// …\desktop\… while the folder is really …\Desktop\… made the build drop every page's CSS link.
// Use the folder's real spelling so the build is the same however the project was opened.
const root = realpathSync.native(fileURLToPath(new URL(".", import.meta.url)));

export default defineConfig({
	root,
	site: "https://israas-portfolio-testrun.vercel.app",
	devToolbar: { enabled: false },
	// Project 3 was published as "project-three" before it had a name; old links still land on it.
	redirects: { "/projects/project-three": "/projects/limu-student-portal" },
	integrations: [react()],
	vite: { plugins: [tailwindcss()] },
});
