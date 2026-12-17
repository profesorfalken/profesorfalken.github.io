import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    order: z.number().default(0),
    accent: z.enum(["mint", "amber", "coral", "sky", "violet"]),
    icon: z.enum(["thermometer", "list", "chip", "terminal", "windows"]),
    platforms: z.array(z.string()).min(1),
    java: z.string().default("8+"),
    license: z.string().default("Apache-2.0"),
    groupId: z.string(),
    artifactId: z.string(),
    repo: z.string(),
    docs: z.string(),
    maven: z.string(),
    issues: z.string(),
    releases: z.string(),
    standalone: z.boolean().default(false),
    releaseNote: z.string(),
    jarNote: z.string().optional(),
    quickstart: z.string(),
    features: z.array(z.string()).min(1),
    requirements: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = { projects };
