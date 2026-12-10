// Cross-platform version of the course's grep checks (bun's shell on Windows has no `!`).
//   node scripts/check-raw.mjs tokens  -> no raw bracket classes like bg-[#fff] in .astro files
//   node scripts/check-raw.mjs hex     -> no raw hex colours outside src/styles/global.css
// Prints every hit as file:line and exits 1 if anything is found.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const mode = process.argv[2];
const rules = {
	tokens: { re: /\b(bg|text|border|rounded|p|px|py|m|gap|w|h)-\[/, files: (f) => f.endsWith(".astro") },
	hex: { re: /#[0-9a-fA-F]{3,8}\b/, files: (f) => !f.endsWith("global.css") },
};
const rule = rules[mode];
if (!rule) {
	console.error("usage: check-raw.mjs tokens|hex");
	process.exit(2);
}

const hits = [];
function walk(dir) {
	for (const name of readdirSync(dir)) {
		const p = join(dir, name);
		if (statSync(p).isDirectory()) {
			if (name !== "ui") walk(p);
		} else if (rule.files(p)) {
			readFileSync(p, "utf8")
				.split("\n")
				.forEach((line, i) => {
					if (rule.re.test(line)) hits.push(`${relative(".", p)}:${i + 1}: ${line.trim()}`);
				});
		}
	}
}
walk("src");
if (hits.length) {
	console.error(`check:${mode} found raw values — use a token instead:\n${hits.join("\n")}`);
	process.exit(1);
}
console.log(`check:${mode} ✓ clean`);
