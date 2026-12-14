import type { Transport } from "./network.js";

export const sample = {
  name: "Fictional offline sample · Example SDK",
  url: "https://sift.invalid/docs/start",
  allowed_paths: ["/docs"],
  limits: { pages: 1, depth: 0, concurrency: 1, retention: 2 },
};

// The reserved sample URL never resolves or falls back to public transport.
export const sampleTransport: Transport = {
  async fetch(url, { allowed, signal }) {
    signal.throwIfAborted();
    if (!allowed(url)) throw new Error("Outside sample scope");
    const found = url === sample.url;
    return {
      url,
      status: found ? 200 : 404,
      headers: { "content-type": "text/html" },
      body: found
        ? `<main><h1>Example SDK guide</h1>
           <p>This fictional guide is bundled with Sift for offline practice.</p>
           <h2>Retry policy</h2>
           <p>The retry delay is 500 milliseconds. Retry only idempotent requests
           after a temporary failure. Stop after three attempts and show the last error.</p></main>`
        : "",
    };
  },
};
