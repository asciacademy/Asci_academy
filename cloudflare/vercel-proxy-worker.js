const UPSTREAM_ORIGIN = "https://asci-academy.vercel.app";

const worker = {
  async fetch(request) {
    const incomingUrl = new URL(request.url);
    const targetUrl = new URL(
      incomingUrl.pathname + incomingUrl.search,
      UPSTREAM_ORIGIN
    );

    const headers = new Headers(request.headers);
    headers.set("host", new URL(UPSTREAM_ORIGIN).host);
    headers.set("x-forwarded-host", incomingUrl.host);
    headers.set("x-forwarded-proto", incomingUrl.protocol.replace(":", ""));

    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      init.body = request.body;
      init.duplex = "half";
    }

    try {
      return await fetch(targetUrl.toString(), init);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error(
        JSON.stringify({
          level: "error",
          event: "proxy_upstream_error",
          method: request.method,
          path: incomingUrl.pathname,
          upstream: UPSTREAM_ORIGIN,
          message,
        })
      );
      return new Response(
        JSON.stringify({
          error: "Service Temporarily Unavailable",
          message: "Upstream origin could not be reached.",
        }),
        {
          status: 502,
          headers: { "content-type": "application/json; charset=utf-8" },
        }
      );
    }
  },
};

export default worker;
