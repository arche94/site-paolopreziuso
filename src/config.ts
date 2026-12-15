// Values that change when the setup changes. Edit them here, nowhere else.

// Final public address of the site (no trailing slash).
export const SITE_URL = "https://paolopreziuso.com";

// Where the contact form posts: the Worker route in worker/index.ts.
export const CONTACT_ENDPOINT = "/api/contact";

// Public alias shown on the site and in error messages. It forwards to the
// real mailbox through Cloudflare Email Routing, so the real address stays out of the repo.
export const CONTACT_EMAIL = "contact@paolopreziuso.com";

// Cloudflare Turnstile site key (it is meant to be public).
// Create the widget in the dashboard (Turnstile), then paste the key here.
export const TURNSTILE_SITE_KEY = "<SITE_KEY>";
