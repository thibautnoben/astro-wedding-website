type Runtime = import("@astrojs/cloudflare").Runtime;

declare namespace App {
  interface Locals extends Runtime {}
}

declare namespace Cloudflare {
  // Worker secrets are not in cloudflare.config.ts, so they are declared here.
  // Set with `npx cf workers secrets update <NAME>`; locally in .dev.vars.
  interface Env {
    TURNSTILE_SECRET_KEY: string;
  }
}
