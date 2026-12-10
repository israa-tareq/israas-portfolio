import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		tags: z.array(z.string()),
		image: z.string().optional(),
		imageAlt: z.string().optional(),
		order: z.number(),
		status: z.enum(["done", "coming-soon"]).default("done"),
		repo: z.string().url().optional(),
		live: z.string().url().optional(),
		/** Arabic title, summary and image alt; the Arabic write-up lives in projects-ar/<same id>.md */
		ar: z.object({ title: z.string(), summary: z.string(), imageAlt: z.string().optional() }).optional(),
	}),
});

/** Arabic write-ups: body only, matched to a project by file name */
const projectsAr = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects-ar" }),
	schema: z.object({}),
});

export const collections = { projects, projectsAr };
