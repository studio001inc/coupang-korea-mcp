# Coupang Korea MCP Server (쿠팡 MCP)

[![Apify Store](https://img.shields.io/badge/Apify%20Store-coupang--search--detail--pro--api-00aa5b)](https://apify.com/studio001/coupang-search-detail-pro-api?fpr=fp2m8h)
[![Pricing](https://img.shields.io/badge/Pay--Per--Event-%241.40%20Gold%20%2F%20%242.00%20Free%20per%201K-blue)](https://apify.com/studio001/coupang-search-detail-pro-api?fpr=fp2m8h)
[![Transport](https://img.shields.io/badge/MCP-Streamable%20HTTP-purple)](https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-gray)](./LICENSE)

**English** | **[한국어 (쿠팡 MCP 가이드)](#한국어--쿠팡-mcp-서버)**

Connect **Claude Code, Claude Desktop, Cursor, VS Code, or Windsurf** directly to live **Coupang Korea (쿠팡)** search rankings and product details over a single Streamable HTTP MCP URL — no login, no cookies, and zero headless browsers (`256 MB` RAM vs `2–4 GB` Playwright scrapers).

Powered by **[`studio001/coupang-search-detail-pro-api`](https://apify.com/studio001/coupang-search-detail-pro-api?fpr=fp2m8h)** on Apify (`$1.40/1K` Gold · `$2.00/1K` Free · `$0.00005` start fee · `$0` on failed queries · hard `maxTotalChargeUsd` spend cap).

---

## Pinned MCP Endpoint

```text
https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api
```

- **Protocol:** Streamable HTTP (`Authorization: Bearer <APIFY_TOKEN>` or Apify OAuth sign-in)
- **Tools exposed:**
  - `fetch-actor-details` — free schema & pricing inspection before running
  - `studio001--coupang-search-detail-pro-api` — Coupang Korea keyword search & product detail extraction
- **Extracted fields:** `organicRank`, ad vs organic indicator, sale/original price, discount rate, unit price, rating, review count, Rocket Delivery (`로켓배송` / `로켓와우` / `로켓직구`) badge, product options/variants, specs, `productId` / `itemId` / `vendorItemId`, seller & delivery metadata.

---

## Open Endpoint (Tool List Without a Token)

```text
https://coupang-korea-mcp.studio001.dev/mcp
```

- `initialize` and `tools/list` answer without credentials, so MCP directories and health checks can read the full tool schemas. This is the URL published to the official MCP Registry as `dev.studio001/coupang-korea-mcp`.
- Running a tool starts the Actor on **your** Apify account. Send your own token as `Authorization: Bearer <APIFY_TOKEN>`; the endpoint relays it to `mcp.apify.com` for that call and stores nothing. `fetch-actor-details` also works without a token.
- Want Apify OAuth sign-in instead of a token? Use the pinned `mcp.apify.com` URL above.
- The endpoint is the small Cloudflare Worker in [`src/`](./src). `npm test` runs its checks, and `npm run sync-tools` refreshes the tool snapshot from `mcp.apify.com` with your `APIFY_TOKEN`.
- [`bin/stdio.mjs`](./bin/stdio.mjs) serves the same handler over stdio for clients that launch a local process (`node bin/stdio.mjs`, Node 20+, no dependencies). Glama's build checks use it. Listing tools needs no token; set `APIFY_TOKEN` in its environment to run the Actor.

---

## Quick Setup (1-Click Copy)

Get an Apify API token from **Apify Console → Settings → API & Integrations** (or use Apify OAuth in Claude Desktop), then set `export APIFY_TOKEN="apify_api_..."`.

### Claude Code
```bash
claude mcp add --transport http coupang-korea \
  "https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api" \
  --header "Authorization: Bearer $APIFY_TOKEN"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "coupang-korea": {
      "url": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api",
      "headers": {
        "Authorization": "Bearer ${env:APIFY_TOKEN}"
      }
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)
```json
{
  "inputs": [
    {
      "type": "promptString",
      "id": "apify-token",
      "description": "Apify API token (Console > Settings > API & Integrations)",
      "password": true
    }
  ],
  "servers": {
    "coupang-korea": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api",
      "headers": {
        "Authorization": "Bearer ${input:apify-token}"
      }
    }
  }
}
```

### Windsurf (`~/.codeium/windsurf/mcp_config.json`)
```json
{
  "mcpServers": {
    "coupang-korea": {
      "serverUrl": "https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api",
      "headers": {
        "Authorization": "Bearer ${env:APIFY_TOKEN}"
      }
    }
  }
}
```

### Claude Desktop (OAuth — No Token Needed)
Open **Settings → Connectors → Add custom connector** and paste:
```text
https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api
```

---

## Example Prompts for Your AI Agent

- *"Search Coupang Korea for `무선 이어폰`, return the top 20 organic results (excluding ads) with price, unit price, rating, review count, and Rocket Delivery status."*
- *"Check our SKU's organic rank on Coupang for `단백질 쉐이크` and compare prices and discounts against the top 10 Rocket Delivery competitors."*
- *"Fetch full product detail, options, specs, and `vendorItemId` for these 5 Coupang URLs."*

---

## Honest Price Comparison (Audited Live)

Live Apify Store pricing comparison (audited continuously at [studio001inc.github.io/studio001-agent-tools/#compare](https://studio001inc.github.io/studio001-agent-tools/#compare)):

| Scraper / API | Free Tier / 1K | Gold Tier / 1K | Start Fee | Scope & Trade-off |
|---|---:|---:|---:|---|
| **[`studio001/coupang-search-detail-pro-api`](https://apify.com/studio001/coupang-search-detail-pro-api?fpr=fp2m8h)** | **$2.00** | **$1.40** | **$0.00005** | Search + Detail in one `256 MB` zero-browser Actor; `$0` on failed queries. Newer listing (`users30d` still growing). |
| `piotrv1001/coupang-listings-scraper` | $2.50 | $1.90 | $0.00005 | Listings/search only (no deep detail page specs); more established user count. |
| `zen-studio/coupang-search-scraper` | $4.99 | $3.99 | $0.005 | Search only; established user base (`85+` 30d users). |
| `zen-studio/coupang-detail-scraper` | $3.99 | $3.99 | $0.009 | Separate Actor for product detail (combining search + detail runs ~$8–$9/1K). |
| Typical headless-browser Coupang stacks | $5.00–$7.00+ | $5.00–$7.00+ | varies | `2–4 GB` RAM containers + residential proxy overhead. |

> **Spend safety:** Every run supports `maxTotalChargeUsd` so an AI agent loop or scheduled monitor can never exceed your budget.

---

## 한국어 — 쿠팡 MCP 서버

**Claude, Cursor, VS Code, Windsurf** 같은 AI 에이전트에서 별도 로그인이나 헤드리스 브라우저 없이 **쿠팡 검색 순위·가격·로켓배송 여부·상품 상세 스펙**을 바로 조회할 수 있는 원격 MCP 서버 설정입니다.

### 핵심 특징
- **단일 URL 연결 (Streamable HTTP):** 위 `https://mcp.apify.com/?tools=fetch-actor-details,studio001/coupang-search-detail-pro-api` 주소만 붙이면 즉시 도구 2개(`fetch-actor-details`, `studio001--coupang-search-detail-pro-api`)가 등록됩니다.
- **제로 브라우저 (`256 MB` 경량 HTTP):** 무거운 `2~4 GB` Playwright 크롤러 대신 경량 HTTP 요청으로 빠르게 수집합니다.
- **투명한 종량제 (Pay-Per-Event):**
  - Free 티어 **`$2.00 / 1,000건`**, Gold 티어 **`$1.40 / 1,000건`** (시작 수수료 `$0.00005`, 실패/빈 응답은 **`$0` 과금 없음**).
  - 일반 `$5~$7/1K` 쿠팡 스크래퍼나 검색/상세 분리형 유료 액터 대비 비용을 크게 낮췄으며, `maxTotalChargeUsd`로 실행당 최대 비용 상한을 걸 수 있습니다.
- **수집 항목:** 자연 검색 순위(`organicRank`), 광고 여부, 판매가·정가·할인율·단위가격, 평점·리뷰 수, 로켓배송/로켓와우/로켓직구 배지, 옵션/스펙, `productId` / `itemId` / `vendorItemId`.

### 활용 예시
- 키워드별 **쿠팡 자연 검색 순위(오가닉 랭킹)** 및 로켓배송 경쟁 상품 가격 모니터링
- 상품 URL 기반 **옵션·스펙·판매자 ID** 일괄 수집 및 마진 분석
- 한국 이커머스 자동화 (쿠팡 + 올리브영 + 네이버 블로그/카페 n8n 워크플로우: [`studio001-apify-clients`](https://github.com/studio001inc/studio001-apify-clients))

---

## More Studio 001 MCP Tools & Workflows

- **All Studio 001 Actors in one MCP URL (Korea + US + B2B + Finance):** [`studio001inc/studio001-agent-tools`](https://github.com/studio001inc/studio001-agent-tools)
- **Live honest price comparison & interactive MCP config builder:** [studio001inc.github.io/studio001-agent-tools](https://studio001inc.github.io/studio001-agent-tools/)
- **Apify Storefront:** [apify.com/studio001/coupang-search-detail-pro-api](https://apify.com/studio001/coupang-search-detail-pro-api?fpr=fp2m8h)
- **n8n templates, Clay recipes & Python examples:** [`studio001inc/studio001-apify-clients`](https://github.com/studio001inc/studio001-apify-clients)
- **TikTok Shop US MCP Server:** [`studio001inc/tiktok-shop-us-mcp`](https://github.com/studio001inc/tiktok-shop-us-mcp)

## License

MIT — see [LICENSE](./LICENSE).
