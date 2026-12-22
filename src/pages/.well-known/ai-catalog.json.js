import { getLatestRelease } from "../../utils/releases.js";

export async function GET() {
  const release = await getLatestRelease();
  if (!release) throw new Error("The MCP server card needs a published Operately release.");

  // Embed the server card so discovery needs only one request.
  return Response.json({
    specVersion: "0.9",
    entries: [
      {
        identifier: "urn:air:operately.com:operately:mcp",
        displayName: "Operately MCP",
        type: "application/mcp-server-card+json",
        representativeQueries: [
          "Which goals are off track this quarter?",
          "What changed in my projects this week?",
          "Which tasks are assigned to me?",
        ],
        data: {
          $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
          name: "com.operately/operately",
          version: release.version,
          title: "Operately MCP",
          description: "Find and update goals, projects, tasks and documents in your Operately company.",
          websiteUrl: "https://operately.com/help/mcp-connections/",
          remotes: [{ type: "streamable-http", url: "https://app.operately.com/mcp" }],
        },
      },
    ],
  });
}
