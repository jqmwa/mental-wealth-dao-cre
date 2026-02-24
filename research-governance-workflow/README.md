# Mental Wealth DAO — Research + Governance Workflow

An autonomous research agent built on Chainlink Runtime Environment (CRE) that ingests real-world data, analyzes it through neuroscience and systemic harm frameworks, and generates evidence-backed governance proposals for Mental Wealth DAO.

## How It Works

### 1. Research Phase
The agent fetches data from **4 diverse real-world APIs** every 6 hours:
- **Meta Transparency Center** — Platform enforcement data and algorithmic harm indicators
- **PubMed (NCBI E-utilities)** — Peer-reviewed research on algorithmic harm and adolescent mental health
- **News Feed API** — Current reporting on platform violations, lawsuits, and regulatory action
- **DAO Treasury (on-chain)** — Current treasury state and available funds

All HTTP calls go through CRE's consensus aggregation — multiple Chainlink nodes independently fetch the data and agree on the result before proceeding.

### 2. Analysis Phase
Research data is processed through MWA harm frameworks:
- **Harm Signal Detection** — Identifies algorithmic amplification, body image harm, attention extraction, data exploitation, knowledge suppression
- **Neuroscience Impact Assessment** — Scores stress response, cognitive development impact, executive function risk
- **Gender Divergence Detection** — Quantifies disproportionate impact on girls (post-2012 data: teen girl suicides +189%)
- **2012 Inflection Analysis** — Measures deviation from pre-smartphone baseline

### 3. Proposal Generation
The agent creates governance proposals in **plain language (5th grade reading level)**:
- What problems were found and why they matter
- What actions the DAO should take
- How much money each action costs
- What outcomes to expect

### 4. On-Chain Execution
Proposals are written to the blockchain via CRE:
- Proposal hash commits the full proposal content on-chain
- Consensus-signed by Chainlink's Decentralized Oracle Network
- DAO members vote to approve or reject
- Every decision has a transparent, immutable audit trail

## Architecture

```
CronTrigger (every 6 hours)
    │
    ├── research.ts    → Fetch from 4 APIs with consensus aggregation
    │
    ├── analysis.ts    → Deterministic harm analysis + pattern recognition
    │
    ├── proposals.ts   → Generate plain-language governance proposals
    │
    └── writer.ts      → Encode + write proposal on-chain via CRE
```

## Files

| File | Purpose |
|------|---------|
| `main.ts` | Workflow entry point, CRE handler, config schema |
| `research.ts` | Data ingestion from Meta, PubMed, News, Treasury |
| `analysis.ts` | Harm signal detection, neuroscience scoring, gender divergence |
| `proposals.ts` | Governance proposal generator (5th grade level) |
| `writer.ts` | On-chain writer via CRE consensus reports |
| `types.ts` | Shared TypeScript types and enums |
| `data-sources.md` | Detailed API documentation and example payloads |

## Quick Start

```bash
# Install dependencies
cd azura/research-governance-workflow
bun install

# Simulate the workflow
cre workflow simulate azura/research-governance-workflow --target staging-settings --engine-logs

# Deploy to CRE registry
cre workflow deploy azura/research-governance-workflow --target staging-settings

# Activate on network
cre workflow activate azura/research-governance-workflow --target staging-settings
```

## Configuration

Edit `config.staging.json` to customize:
- `schedule` — Cron expression for research cycle frequency
- `metaTransparencyUrl` — Meta Transparency Center endpoint
- `pubmedSearchUrl` — PubMed search query
- `newsFeedUrl` — News feed endpoint (requires API key)
- `chainSelectorName` — Target testnet
- Contract addresses for treasury and governance

## Principles

This workflow follows the **Beloved Community** governance model:
- **Transparent** — Every decision recorded on-chain with full audit trail
- **Participatory** — AI recommends, humans approve (DAO vote)
- **Data-grounded** — Evidence-backed proposals, not opinion
- **Oriented toward flourishing** — Countering extraction with protection

## Dependencies

- `@chainlink/cre-sdk` ^1.0.9 — Chainlink Runtime Environment
- `viem` 2.34.0 — Ethereum encoding/decoding
- `zod` 3.25.76 — Runtime schema validation
