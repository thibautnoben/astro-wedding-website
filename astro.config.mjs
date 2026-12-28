// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://thikibono.noben.net",
	// Keep the admin pages out of the sitemap so they aren't advertised to crawlers and scanners.
	integrations: [sitemap({ filter: (page) => !new URL(page).pathname.startsWith("/admin/") })],
	// Sessions are unused; disabling them stops the adapter from adding a SESSION KV binding.
	session: false,
	adapter: cloudflare({
		imageService: "compile",
		prerenderEnvironment: "node",
	}),
});
