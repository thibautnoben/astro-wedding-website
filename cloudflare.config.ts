import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "kirsten-en-thibaut-website",
		compatibilityDate: "2026-07-19",
		compatibilityFlags: [
			"nodejs_compat",
		],
		observability: {
			enabled: true,
		},
		env: {
			TURNSTILE_SITE_KEY: bindings.text("0x4AAAAAAD4p44SyuNbZkFwN"),
			ACCESS_TEAM_DOMAIN: bindings.text("noben.cloudflareaccess.com"),
			ACCESS_AUD: bindings.text("9358548b55fbfa9415df1649fc27e8ef3169fac8625caa4c5b5bd3bcfd7ad234"),
			DB: bindings.d1({
				name: "kirsten-en-thibaut-rsvp",
				id: "b0e5cc40-e04b-44e0-b5fa-9ea56c902a25",
			}),
			// Account-level secret shared with other Workers (Secrets Store), read with `await env.RESEND_API_KEY.get()`.
			RESEND_API_KEY: bindings.secretsStoreSecret({
				storeId: "ec00c6411a61449e97f1d6aadc720908",
				secretName: "RESEND_API_KEY",
			}),
			ASSETS: bindings.assets(),
		},
	},
});
