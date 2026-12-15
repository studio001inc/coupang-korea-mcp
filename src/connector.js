// Connector identity and the Apify tools this endpoint mirrors.
export const CONNECTOR = {
  name: "coupang-korea-mcp",
  registryName: "dev.studio001/coupang-korea-mcp",
  title: "Coupang Korea MCP (Studio 001)",
  version: "1.1.0",
  description: "Coupang Korea search results, product details, organic rank and Rocket delivery flags.",
  repository: "https://github.com/studio001inc/coupang-korea-mcp",
  upstreamTools: "fetch-actor-details,studio001/coupang-search-detail-pro-api",
  actors: ["studio001/coupang-search-detail-pro-api"],
};
