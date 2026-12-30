export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const endpoints = {
      "/api/symbols":
        "https://www.tokocrypto.com/open/v1/common/symbols",

      "/api/test-klines":
        "https://www.tokocrypto.site/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=5"
    };

    const endpoint = endpoints[url.pathname];

    if (endpoint) {
      try {
        const response = await fetch(endpoint);

        if (!response.ok) {
          throw new Error("Tokocrypto HTTP " + response.status);
        }

        const data = await response.json();

        return Response.json(data, {
          headers: {
            "Cache-Control": "no-store"
          }
        });

      } catch (error) {
        return Response.json({
          success: false,
          error: error.message
        }, {
          status: 502
        });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
