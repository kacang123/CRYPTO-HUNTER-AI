export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/symbols") {
      try {
        const response = await fetch(
          "https://www.tokocrypto.com/open/v1/common/symbols"
        );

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
