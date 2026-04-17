import { AgentRuntime, Env } from "./AgentRuntime";

export { AgentRuntime }; // Export DO for Cloudflare

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // 1. Webhooks routing (GitHub, Linear)
    if (url.pathname === "/webhooks/github" && request.method === "POST") {
      // Logic to verify signature and fetch repository context...
      return this.routeToAgent(env, "github-agent-session");
    }

    if (url.pathname === "/webhooks/linear" && request.method === "POST") {
      return this.routeToAgent(env, "linear-agent-session");
    }

    // 2. Slack Event Routing & LLM Auto-Routing Mock
    if (url.pathname === "/webhooks/slack" && request.method === "POST") {
      // In a real implementation:
      // 1. Validate Slack payload.
      // 2. Map Slack ID to System User ID from D1 (`env.DB.prepare(...)`).
      // 3. Fetch MCP servers for this user.
      // 4. Do a lightweight LLM call to pick relevant MCP servers based on prompt.
      // 5. Connect to the Think DO passing those servers dynamically.

      const slackPayload = await request.json() as any;
      const slackUserId = slackPayload?.event?.user || "unknown-slack-user";

      console.log(`Routing Slack request for ${slackUserId} to an Agent`);

      return this.routeToAgent(env, `slack-session-${slackUserId}`);
    }

    // 3. Web UI API endpoints (e.g. configuring MCPs, fetching profiles)
    if (url.pathname.startsWith("/api/mcp") && request.method === "GET") {
      return new Response(JSON.stringify([{ name: "Local Tools", url: "http://localhost:3000/mcp" }]), {
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
      });
    }

    // 4. Client WebSocket connection to a specific Agent Session
    if (url.pathname.startsWith("/agent/")) {
      const sessionId = url.pathname.split("/")[2];
      if (!sessionId) return new Response("Missing session ID", { status: 400 });
      return this.routeToAgent(env, sessionId, request);
    }

    return new Response("API Gateway is running.", { status: 200 });
  },

  routeToAgent(env: Env, sessionId: string, request?: Request): Response | Promise<Response> {
    const id = env.AGENT_RUNTIME.idFromName(sessionId);
    const stub = env.AGENT_RUNTIME.get(id);

    // Pass the request along if it's a websocket upgrade, otherwise just trigger a basic fetch
    if (request && request.headers.get("Upgrade") === "websocket") {
      return stub.fetch(request);
    }

    return stub.fetch(new Request("http://internal/run"));
  }
};
