/**
 * XR-Pulse: normalized XRPL signal feed bridging public-source news,
 * on-chain whale activity, and XLS-70/80/81 permissioned-domain
 * lifecycle events into one time-ordered stream.
 *
 * News carries a four-hour XRPL price-window correlation. Whale rows
 * carry sender + receiver addresses with XRPScan institutional
 * labels. Permissioned-domain rows mirror XR-Trust's /events with
 * cross-product enrichment. Paid via x402 ($0.10 USD per query).
 */

import type { ServiceDef } from "../types.js";

export const pulse: ServiceDef = {
  id: "pulse",
  label: "XR-Pulse",
  baseUrl: "https://pulse.xrpl-utilities.io",
  manifestUrl: "https://pulse.xrpl-utilities.io/agents.json",
  knownSchemaVersions: ["1.13.0", "1.14.0", "1.15.0", "1.16.0", "1.16.1", "1.17.0", "1.18.0", "1.19.0", "1.20.0", "1.21.0", "1.21.1", "1.21.2", "1.21.3", "1.22.0", "1.22.1", "1.23.0", "1.24.0", "1.25.0", "1.25.1", "1.25.2", "1.26.0", "1.27.0", "1.28.0", "1.28.1", "1.29.0", "1.30.0", "1.31.0", "1.32.0", "1.32.1", "1.32.2", "1.32.3", "1.33.0", "1.34.0", "1.34.1", "1.34.2", "1.35.0", "1.36.0", "1.37.0", "1.38.0", "1.39.0", "1.39.1", "1.39.2", "1.39.3", "1.40.0", "1.40.1", "1.41.0", "1.41.1", "1.42.0", "1.43.0", "1.44.0", "1.45.0", "1.46.0", "1.46.1", "1.46.2", "1.47.0", "1.48.0", "1.49.0", "1.50.0", "1.51.0", "1.52.0", "1.53.0", "1.54.0", "1.55.0", "1.56.0", "1.57.0", "1.57.1", "1.58.0", "1.58.1", "1.59.0", "1.60.0", "1.61.0", "1.62.0", "1.63.0", "1.64.0", "1.64.1", "1.65.0", "1.66.0", "1.66.1", "1.67.0", "1.68.0", "1.69.0", "1.70.0", "1.70.1", "1.71.0", "1.72.0", "1.73.0", "1.74.0", "1.75.0", "1.76.0", "1.77.0", "1.78.0", "1.79.0", "1.80.0", "1.81.0", "1.82.0", "1.83.0", "1.84.0", "1.85.0", "1.86.0", "1.87.0", "1.88.0", "1.89.0", "1.90.0", "1.90.1", "1.90.2", "1.91.0", "1.92.0", "1.93.0", "1.94.0", "1.94.1", "1.95.0", "1.96.0", "1.96.1", "1.96.2", "1.97.0", "1.97.1", "1.98.0", "1.98.1", "1.98.2", "1.98.3", "1.98.4", "1.98.5", "1.98.6", "1.98.7", "1.98.8", "1.98.9", "1.98.10", "1.98.11", "1.98.12", "1.98.13", "1.98.14", "1.98.15", "1.98.16", "1.98.17", "1.98.18", "1.98.19", "1.98.20", "1.98.21", "1.98.22", "1.98.23", "1.98.24", "1.98.25", "1.98.26", "1.98.27", "1.98.28", "1.98.29", "1.99.0", "1.99.1", "1.100.0", "1.100.1", "1.100.2", "1.101.0", "1.102.0", "1.103.0", "1.104.0", "1.105.0", "1.106.0", "1.107.0", "1.108.0", "1.108.1", "1.108.2", "1.108.3", "1.109.0", "1.109.1", "1.110.0", "1.110.1", "1.111.0", "1.112.0", "1.113.0", "1.114.0", "1.115.0", "1.116.0", "1.117.0", "1.118.0", "1.119.0", "1.120.0", "1.120.1", "1.121.0", "1.122.0", "1.123.0", "1.124.0", "1.125.0", "1.126.0"],
  tools: [
    {
      name: "xrpl_pulse_recent_events",
      description:
        "Paid ($0.10 USD). " +
        "Most-recent XRPL signal events newest-first. Mixes news, whale activity, " +
        "permissioned-domain lifecycle, Sentinel signals, and RWA issuer flows. " +
        "Filterable by kind, time range, and min whale USD.",
      inputSchema: {
        type: "object",
        properties: {
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 500,
            default: 50,
          },
          since_iso: {
            type: "string",
            description: "ISO 8601 lower bound on published_at.",
          },
          before_iso: {
            type: "string",
            description: "ISO 8601 upper bound for backward pagination.",
          },
          kind: {
            type: "string",
            enum: ["news", "activity"],
            description: "Filter by source bucket. Omit for mixed feed.",
          },
          min_whale_usd: {
            type: "number",
            description: "USD floor for whale events. Default $1M.",
            minimum: 0,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "POST",
      path: "/events/recent",
      authMode: "inline_x402",
      bodyFromArgs: true,
      stripArgs: ["payment_signature"],
    },
    {
      name: "xrpl_pulse_events_by_address",
      description:
        "Paid ($0.10 USD). " +
        "Pulse events referencing a specific XRPL address (whale, sentinel signal, " +
        "news, permissioned-domain). Complements xrpl_sentinel_scan with event history.",
      inputSchema: {
        type: "object",
        properties: {
          address: {
            type: "string",
            description: "XRPL r-address.",
            pattern: "^r[1-9A-HJ-NP-Za-km-z]{24,34}$",
          },
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 200,
            default: 50,
          },
          since_iso: {
            type: "string",
            description: "ISO 8601 lower bound on published_at.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        required: ["address"],
        additionalProperties: false,
      },
      method: "POST",
      path: "/events/by-address",
      authMode: "inline_x402",
      bodyFromArgs: true,
      stripArgs: ["payment_signature"],
    },
    {
      name: "xrpl_pulse_stream_purchase",
      description:
        "Paid (tiered: 1h ~$0.50 / 6h ~$2.50 / 24h ~$7.50). " +
        "Buy a time-boxed WebSocket subscription to live Pulse events. Returns " +
        "a stream_token JWT and ws_url. Server-side filtering by source, signal, " +
        "and min USD is bound into the token at purchase.",
      inputSchema: {
        type: "object",
        properties: {
          duration: {
            type: "string",
            enum: ["1h", "6h", "24h"],
            default: "1h",
          },
          min_usd: {
            type: "number",
            description: "USD floor for whale events. Bound into JWT.",
            minimum: 0,
          },
          sources: {
            type: "array",
            items: { type: "string" },
            description: "Source allowlist. Omit for all sources.",
            maxItems: 32,
          },
          signals: {
            type: "array",
            items: { type: "string" },
            description: "Signal allowlist. Omit for all signals.",
            maxItems: 32,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "POST",
      path: "/stream/purchase",
      authMode: "inline_x402",
      bodyFromArgs: true,
      stripArgs: ["payment_signature"],
    },
    {
      name: "xrpl_pulse_ripple_counterparties",
      description:
        "Paid ($0.01 USD). " +
        "Anonymized Ripple-counterparty auto-discovery and relay-burst detector findings. " +
        "Score-tier and funding-source distributions; specific wallet addresses not exposed.",
      inputSchema: {
        type: "object",
        properties: {
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 200,
            default: 50,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/ripple-counterparties",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_ripple_topology",
      description:
        "Paid ($0.01 USD). " +
        "Ripple ecosystem topology map: Source (treasury/issuer/escrow wallets), " +
        "Pipeline (curated middle layer by role), and Exits (named CEX hot wallets).",
      inputSchema: {
        type: "object",
        properties: {
          layer: {
            type: "string",
            enum: ["source", "pipeline", "exits"],
            description: "Return only this layer. Omit for all three.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/ripple-topology",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_cex_attribution",
      description:
        "Paid ($0.01 USD). " +
        "CEX attribution walker findings: backward-walked payment chains ending at " +
        "named exchanges. Hop count, total USD, anchor and terminal labels; " +
        "specific addresses not exposed.",
      inputSchema: {
        type: "object",
        properties: {
          limit: {
            type: "integer",
            minimum: 1,
            maximum: 200,
            default: 50,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/cex-attribution",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_network_stats",
      description:
        "Free. " +
        "XRPL network summary: funded addresses, trustline count, offer count, " +
        "24h active addresses, and snapshot freshness.",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/network",
      authMode: "free",
    },
    {
      name: "xrpl_pulse_xrpl_primitives",
      description:
        "Paid ($0.01 USD). " +
        "Ledger-wide XRPL object counts: PermissionedDomain, Credential, DID, Oracle, " +
        "MPTokenIssuance, AMM, Escrow, DepositPreauth, Check, PayChannel, NFTokenPage and more, " +
        "plus canonical XRP supply (total, burned, escrowed, circulating) and AMM aggregates. " +
        "This is the denominator for any XRPL adoption claim: counts are of ledger OBJECTS, not " +
        "of distinct operators or issuers. Sampled once per UTC day, with day-over-day, 7d and " +
        "30d deltas and the full series.",
      inputSchema: {
        type: "object",
        properties: {
          window_days: {
            type: "integer",
            description: "Series window in days.",
            minimum: 1,
            maximum: 365,
            default: 30,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/xrpl-primitives",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_whale_flow_24h",
      description:
        "Paid ($0.01 USD). " +
        "Trailing 24h whale Payment aggregate: total USD, tx count, top labels, " +
        "per-currency breakdown. No specific addresses returned.",
      inputSchema: {
        type: "object",
        properties: {
          include_hourly: {
            type: "boolean",
            description: "Include the 24 hourly buckets (default true). Set false for totals only.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/whale-flow-24h",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_exchange_flow_delta",
      description:
        "Paid ($0.01 USD). " +
        "Per-UTC-day series of net XRPL exchange flow: inbound, outbound, net, " +
        "and settlement volume. Same series used in XR-Flows ETF correlation.",
      inputSchema: {
        type: "object",
        properties: {
          days: {
            type: "integer",
            description: "Trailing days.",
            minimum: 1,
            maximum: 90,
            default: 30,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/exchange-flow-delta",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_rwa_summary",
      description:
        "Paid ($0.01 USD). " +
        "Cross-issuer RWA rollup: obligations, net-circulating supply, trustline count, " +
        "24h mint/burn flow, and AMM pool exposure per tracked issuer.",
      inputSchema: {
        type: "object",
        properties: {
          asset_class: {
            type: "string",
            pattern: "^[a-z0-9_]+$",
            description: "Only issuers in this asset class, for example treasuries or fiat_stable_usd. Totals stay portfolio-wide.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/rwa-summary",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_exchange_net_flow",
      description:
        "Paid ($0.01 USD). " +
        "Per-exchange directional net flow from labeled whale events. " +
        "Inflow/outflow/net per named exchange with trend and market positioning flag. " +
        "Holder-centric sign: net_flow_usd = outflow minus inflow, so positive = XRP leaving the exchange (off-exchange accumulation), negative = XRP arriving (distribution).",
      inputSchema: {
        type: "object",
        properties: {
          hours: {
            type: "integer",
            description: "Lookback window in hours (default 24, max 336 = 14 days).",
            default: 24,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/exchange-net-flow",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_escrow_calendar",
      description:
        "Paid ($0.01 USD). " +
        "Forward-looking Ripple XRP escrow release calendar with monthly unlock " +
        "schedule, relock history, and net release rate.",
      inputSchema: {
        type: "object",
        properties: {
          months: {
            type: "integer",
            minimum: 1,
            maximum: 120,
            description: "Return only the next N months of the release calendar.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/escrow-calendar",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_entity_positioning",
      description:
        "Paid ($0.01 USD). " +
        "Per-entity (exchange, treasury, MM) accumulation vs distribution scoring " +
        "from labeled whale events with daily breakdown. " +
        "net_usd is the objective balance delta (inflow minus outflow); net_direction is holder-centric and role-aware (accumulation = XRP leaving the liquid market, i.e. exchange withdrawals or a treasury/MM pulling XRP in).",
      inputSchema: {
        type: "object",
        properties: {
          days: {
            type: "integer",
            description: "Lookback window in days (default 7, max 90).",
            default: 7,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/entity-positioning",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_rlusd_distribution",
      description:
        "Paid ($0.01 USD). " +
        "RLUSD mint-to-CEX distribution: where Ripple's freshly-minted RLUSD goes. " +
        "Splits outgoing RLUSD from the distribution wallet into by_exchange (named venue), " +
        "to_labeled_non_exchange (transit hops, consolidators, MMs), and unattributed, with " +
        "to_exchange_pct + a mint_context block. Corrects reading a fresh RLUSD mint as XRP " +
        "sell-pressure: RLUSD routed to an exchange is institutional stablecoin provisioning. " +
        "Amounts are RLUSD face value (USD-pegged ~$1).",
      inputSchema: {
        type: "object",
        properties: {
          days: {
            type: "integer",
            description: "Lookback window in days (default 7, max 30).",
            default: 7,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/rlusd-distribution",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_desk_briefing",
      description:
        "Paid ($0.01 USD). " +
        "Composite desk briefing: market posture, headline narrative, positioning " +
        "(top accumulator/distributor + reversals), RLUSD health (velocity + growth + peg), " +
        "supply pressure (escrow + relock), RWA market, whale activity, and alerts. " +
        "One call replaces 6-8 separate tool calls.",
      inputSchema: {
        type: "object",
        properties: {
          sections: {
            type: "string",
            description: "Comma-separated sections to return: positioning, stablecoin_health, supply_pressure, rwa_market, whale_activity, network_settlement, alerts. Omit for all.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/desk-briefing",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_wallet_check",
      description:
        "Paid ($0.25 USD). Bundle: who an XRPL wallet is and what it has been doing, in one call " +
        "and one payment. Combines the XR-Sentinel activity scan (with change since the previous " +
        "scan and narrative), a domain check, XR-Pulse events for the address, a 90-day XR-Ledger " +
        "statement and the wallet's XR-Trust permissioned-domain role. Returns summary, key_numbers " +
        "and sections; each section says ok, stale or unreadable. Not charged if the main scan fails.",
      inputSchema: {
        type: "object",
        properties: {
          address: {
            type: "string",
            description: "XRPL classic address (r...) to check.",
            pattern: "^r[1-9A-HJ-NP-Za-km-z]{24,34}$",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        required: ["address"],
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/wallet-check",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_xrp_market_briefing",
      description:
        "Paid ($0.05 USD). Bundle: what is moving the XRP market today, in one call and one " +
        "payment. Market posture and headline, whale count (1M+ XRP wallets) and its change, " +
        "exchange net flow, entity positioning, Ripple escrow calendar, XRP fund holdings " +
        "(XR-Flows) and on-ledger sell impact for $1M, $10M and $100M (XR-Telemetry). Returns " +
        "summary, key_numbers and sections; each section says ok, stale or unreadable.",
      inputSchema: {
        type: "object",
        properties: {
          sections: {
            type: "string",
            description: "Comma-separated sections to return: briefing, whales, exchange_net_flow, entity_positioning, escrow_calendar, fund_holdings, liquidity. Omit for all. summary and key_numbers always come back.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/xrp-market-briefing",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_rwa_token_report",
      description:
        "Paid ($0.15 USD). Bundle: is a tokenized real-world asset on the XRP Ledger growing, and " +
        "who holds it, in one call and one payment. Supply, holders (trustlines), 7 and 30-day " +
        "growth and top-holder share from the XR-Pulse RWA tracker, 30 days of daily supply " +
        "changes, tracked AMM pools, the issuer's XR-Trust permissioned-domain role and a 90-day " +
        "XR-Ledger statement of the issuer wallet. Amounts are in the token's own unit. Returns " +
        "summary, key_numbers and sections. An issuer that is not tracked returns 404 and is not charged.",
      inputSchema: {
        type: "object",
        properties: {
          issuer: {
            type: "string",
            description: "Issuer wallet (r...) of a tracked RWA token.",
            pattern: "^r[1-9A-HJ-NP-Za-km-z]{24,34}$",
          },
          currency: {
            type: "string",
            description: "Currency code. Needed only when the issuer has more than one tracked token.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        required: ["issuer"],
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/rwa-token-report",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_fund_flow_report",
      description:
        "Paid ($0.10 USD). Bundle: are XRP funds growing, and does the ledger agree, in one call " +
        "and one payment. Fund assets and their change per fund, price moves included (XR-Flows), " +
        "XRP held by funds, net XRP flow on and off exchanges over the same days, whether the two point the same way, and " +
        "the rolling correlation (a measurement, not a causal claim). Returns summary, key_numbers " +
        "and sections; each section says ok, stale or unreadable.",
      inputSchema: {
        type: "object",
        properties: {
          days: {
            type: "integer",
            description: "Window in days: 7 or 30. Default 7.",
            enum: [7, 30],
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/fund-flow-report",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_permissioned_venue_report",
      description:
        "Paid ($0.10 USD). Bundle: who runs an XRPL permissioned domain (XLS-80) and is it active, " +
        "in one call and one payment. XR-Trust operator profile (name, jurisdiction, domains, " +
        "credentials outstanding, 24h permissioned offers, AMM events and traders), attribution and " +
        "the latest domain activity. Give operator or domain_id. Unknown operator or domain returns " +
        "404 and is not charged. Running a domain is not a compliance certification.",
      inputSchema: {
        type: "object",
        properties: {
          operator: {
            type: "string",
            description: "Operator wallet (r...) that owns the permissioned domain. Give this or domain_id.",
            pattern: "^r[1-9A-HJ-NP-Za-km-z]{24,34}$",
          },
          domain_id: {
            type: "string",
            description: "PermissionedDomain ledger object ID (64 hex). Give this or operator.",
            pattern: "^[0-9A-Fa-f]{64}$",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/permissioned-venue-report",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_network_snapshot",
      description:
        "Paid ($0.10 USD). Bundle: how big and how busy the XRP Ledger is, in one call and one " +
        "payment. Funded accounts and daily active accounts and transactions with 7 and 30-day " +
        "changes, ledger object counts, XRP supply (circulating, escrowed, burned), XRP and RLUSD " +
        "payment volume (XR-Telemetry) and on-ledger sell impact. Returns summary, key_numbers and " +
        "sections; each section says ok, stale or unreadable.",
      inputSchema: {
        type: "object",
        properties: {
          sections: {
            type: "string",
            description: "Comma-separated sections to return: network, ledger_objects, settlement, liquidity. Omit for all. summary and key_numbers always come back.",
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/bundles/xrpl-network-snapshot",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_token_health",
      description:
        "Paid ($0.01 USD). " +
        "Per-token health scores for top 200 XRPL tokens: sovereignty, distribution, " +
        "liquidity, transparency, demand pipeline. Each dimension 0-10 with green/yellow/red. " +
        "Filter by issuer wallet or currency code.",
      inputSchema: {
        type: "object",
        properties: {
          issuer: {
            type: "string",
            description: "XRPL issuer wallet address (r-address). Returns single token.",
            pattern: "^r[1-9A-HJ-NP-Za-km-z]{24,34}$",
          },
          code: {
            type: "string",
            description: "Currency code (e.g. SOLO, RLUSD). May return multiple issuers.",
          },
          sort: {
            type: "string",
            description: "Sort field: total, sovereignty, distribution, liquidity, transparency, demand_pipeline, marketcap, holders.",
            default: "total",
          },
          limit: {
            type: "number",
            description: "Max results (1-200).",
            default: 50,
          },
          payment_signature: {
            type: "string",
            description: "x402 payment header.",
          },
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/token-health",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_whale_census",
      description:
        "Paid ($0.01 USD). " +
        "XRP whale census: every account holding 1M+ XRP, size bands, holder categories, the top 100 by balance and one history point per day. Refreshed every 6 hours; stale=true when the latest count is over a day old.",
      inputSchema: {
        type: "object",
        properties: {
          "history_days": {
            "type": "integer",
            "description": "Days of daily history (default 90, max 365).",
            "minimum": 1,
            "maximum": 365
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/whales",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_whale_flow_history",
      description:
        "Paid ($0.01 USD). " +
        "Daily whale and institutional USD flow history on XRPL, one row per UTC day.",
      inputSchema: {
        type: "object",
        properties: {
          "days": {
            "type": "integer",
            "description": "Days of history (default 30, max 180).",
            "minimum": 1,
            "maximum": 180
          },
          "start_date": {
            "type": "string",
            "description": "Start date YYYY-MM-DD (optional)."
          },
          "end_date": {
            "type": "string",
            "description": "End date YYYY-MM-DD (optional)."
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/whale-flow-history",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_rwa_supply_history",
      description:
        "Paid ($0.01 USD). " +
        "Daily supply change per tracked real-world-asset issuer on XRPL, in each token's own units.",
      inputSchema: {
        type: "object",
        properties: {
          "days": {
            "type": "integer",
            "description": "Days of history (default 30, max 90).",
            "minimum": 1,
            "maximum": 90
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/rwa-supply-history",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_xls85_totals",
      description:
        "Paid ($0.01 USD). " +
        "Token escrow (XLS-85) event counts: all time, last 7 days and last 24 hours, raw and with high-rate issuers removed, plus distinct issuers.",
      inputSchema: {
        type: "object",
        properties: {
          "include_issuers": {
            "type": "boolean",
            "description": "Include the list of high-rate issuers left out of the organic count (default true)."
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/xls85-totals",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_ripple_counterparty_graph",
      description:
        "Paid ($0.01 USD). " +
        "Two-hop graph built from the Ripple counterparty queue: nodes and edges for wallets Ripple's operational wallets pay and where that XRP goes next.",
      inputSchema: {
        type: "object",
        properties: {
          "limit": {
            "type": "integer",
            "description": "Most edges to return (default 200, max 2000).",
            "minimum": 1,
            "maximum": 2000
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/ripple-counterparty-graph",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_recent_choreographies",
      description:
        "Paid ($0.01 USD). " +
        "Recent coordinated institutional move patterns on XRPL: groups of linked payments that happen together.",
      inputSchema: {
        type: "object",
        properties: {
          "window_hours": {
            "type": "integer",
            "description": "Look-back window in hours (default 24, max 168).",
            "minimum": 1,
            "maximum": 168
          },
          "limit": {
            "type": "integer",
            "description": "Most patterns to return (default 10, max 50).",
            "minimum": 1,
            "maximum": 50
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/recent-choreographies",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_top_destinations",
      description:
        "Paid ($0.01 USD). " +
        "Wallets receiving XRP from several watched source wallets, ranked by how many distinct sources pay them.",
      inputSchema: {
        type: "object",
        properties: {
          "min_distinct_sources": {
            "type": "integer",
            "description": "Least number of distinct watched sources (default 2).",
            "minimum": 1
          },
          "limit": {
            "type": "integer",
            "description": "Most wallets to return (default 30, max 200).",
            "minimum": 1,
            "maximum": 200
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/top-destinations",
      authMode: "inline_x402",
    },
    {
      name: "xrpl_pulse_moex_xrp_index",
      description:
        "Paid ($0.01 USD). " +
        "Moscow Exchange XRP index: latest value and daily history.",
      inputSchema: {
        type: "object",
        properties: {
          "history_days": {
            "type": "integer",
            "description": "Days of daily history (default 30).",
            "minimum": 1,
            "maximum": 365
          },
          "payment_signature": {
            "type": "string",
            "description": "x402 payment header."
          }
        },
        additionalProperties: false,
      },
      method: "GET",
      path: "/stats/moex-xrp-index",
      authMode: "inline_x402",
    },
  ],
};
