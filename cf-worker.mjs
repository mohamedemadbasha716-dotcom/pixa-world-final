// Wrapper so private artwork under /_art/* is never served directly.
// The art routes read it through the ASSETS binding after their login check.
import openNext from "./.open-next/worker.js";
export * from "./.open-next/worker.js";
export default {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname.startsWith("/_art/")) {
      return new Response("Not found", { status: 404 });
    }
    return openNext.fetch(request, env, ctx);
  },
};
