export default {
  async fetch(request) {
    const headers = {
      "Access-Control-Allow-Origin": "https://kacang123.github.io",
      "Content-Type": "application/json"
    };
    try {
      const response = await fetch(
        "https://www.tokocrypto.com/open/v1/common/symbols"
      );
      if (!response.ok) {
        throw new Error("Tokocrypto HTTP " + response.status);
      }
      const data = await response.json();
      return new Response(JSON.stringify(data), { headers });
    } catch (error) {
      return new Response(JSON.stringify({
        success: false,
        error: error.message
      }), { status: 502, headers });
    }
  }
};
