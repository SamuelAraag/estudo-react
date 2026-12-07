const ALLOWED_ORIGIN = "https://samuelaraag.github.io"
const NVIDIA_URL = "https://integrate.api.nvidia.com/v1/chat/completions"

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors })
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: cors })
    }

    const response = await fetch(NVIDIA_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.NVIDIA_API_KEY}`,
      },
      body: await request.text(),
    })

    return new Response(response.body, {
      status: response.status,
      headers: { ...cors, "Content-Type": "application/json" },
    })
  },
}
