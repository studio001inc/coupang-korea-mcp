// Connector identity and the Apify tools this endpoint mirrors.
export const CONNECTOR = {
  name: "coupang-korea-mcp",
  registryName: "dev.studio001/coupang-korea-mcp",
  title: "Coupang Korea MCP (Studio 001)",
  version: "1.2.0",
  description: "Coupang Korea search ranks, product pages, Rocket flags and a price and stock monitor.",
  repository: "https://github.com/studio001inc/coupang-korea-mcp",
  upstreamTools: "fetch-actor-details,studio001/coupang-search-detail-pro-api",
  actors: ["studio001/coupang-search-detail-pro-api"],
};
