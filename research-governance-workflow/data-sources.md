# Data Sources — Research + Governance Workflow

## Overview

This workflow ingests data from **4 diverse real-world APIs** to ground governance proposals in verifiable evidence. Each source provides a different lens on algorithmic harm and platform accountability.

---

## 1. Meta Transparency Center

**Purpose:** Platform enforcement data — how Meta handles harmful content, algorithmic amplification, and user safety.

**Endpoint:**
```
GET https://transparency.meta.com/api/v1/community-standards-enforcement
```

**What We Extract:**
| Field | Description |
|-------|-------------|
| `enforcement_actions` | Total enforcement actions taken |
| `content_actioned` | Content removed or restricted |
| `accounts_actioned` | Accounts restricted or banned |
| `transparency_score` | Self-reported transparency metric |
| `algorithmic_indicators` | Signals of algorithmic harm patterns |

**Example Response:**
```json
{
  "enforcement_actions": 2400,
  "content_actioned": 18500,
  "accounts_actioned": 3200,
  "transparency_score": 45,
  "algorithmic_indicators": 156
}
```

**Why This Source:** Meta's own enforcement data reveals gaps between stated policy and actual protection. Low transparency scores indicate knowledge suppression — companies discover harm, then limit access to the evidence.

---

## 2. PubMed / NCBI E-utilities

**Purpose:** Peer-reviewed academic research on algorithmic harm, adolescent mental health, and social media effects.

**Endpoint:**
```
GET https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi
    ?db=pubmed
    &retmode=json
    &retmax=20
    &sort=relevance
    &term=algorithmic+harm+adolescent+mental+health+social+media
```

**What We Extract:**
| Field | Description |
|-------|-------------|
| `count` | Total matching papers in PubMed |
| `idlist` | Article PMIDs (unique identifiers) |
| `querytranslation` | How PubMed interpreted the search |

**Example Response:**
```json
{
  "esearchresult": {
    "count": "847",
    "retmax": "20",
    "retstart": "0",
    "idlist": ["39245871", "39198234", "39167892"],
    "querytranslation": "algorithmic[All Fields] AND harm[All Fields] AND adolescent[MeSH Terms] AND mental health[MeSH Terms]"
  }
}
```

**Why This Source:** PubMed represents the global scientific consensus. Research volume on algorithmic harm has grown exponentially since the 2012 inflection point, confirming that this is an evidence-backed crisis, not speculation.

---

## 3. News Feed API

**Purpose:** Current news coverage of platform violations, regulatory actions, lawsuits, and accountability reporting.

**Endpoint:**
```
GET https://newsapi.org/v2/everything
    ?q=social+media+harm+teen+mental+health
    &sortBy=relevancy
    &pageSize=20
    &apiKey={API_KEY}
```

**What We Extract:**
| Field | Description |
|-------|-------------|
| `totalResults` | Total matching news articles |
| `articles[].title` | Article headline |
| `articles[].description` | Article summary |
| `articles[].source.name` | Publication source |

**Example Response:**
```json
{
  "status": "ok",
  "totalResults": 1243,
  "articles": [
    {
      "source": { "name": "Reuters" },
      "title": "Meta faces $5B settlement over teen mental health claims",
      "description": "Legal action highlights platform's knowledge of algorithmic harm...",
      "publishedAt": "2026-02-20T14:30:00Z"
    }
  ]
}
```

**Violation Detection:** Articles are scanned for keywords (`violation`, `fine`, `lawsuit`, `privacy`, `harm`) to identify platform accountability events.

**Why This Source:** News coverage reveals the real-time accountability landscape — lawsuits, regulatory fines, and whistleblower reports that academic research may not yet capture.

---

## 4. DAO Treasury (On-Chain)

**Purpose:** Current treasury state — available funds, allocations, and pending proposals. Ensures recommendations are grounded in actual resource availability.

**Contract Reads (via CRE EVMClient):**
| Function | Returns | Description |
|----------|---------|-------------|
| `getTotalValueUsd()` | `uint256` | Total treasury value in USD (18 decimals) |
| `getAvailableFunds()` | `uint256` | Unallocated funds available for new proposals |
| `getAllocatedFunds()` | `uint256` | Funds currently allocated to active proposals |
| `getPendingProposalCount()` | `uint256` | Number of proposals awaiting vote |
| `getLastAllocationTimestamp()` | `uint256` | Unix timestamp of last resource allocation |

**Network:** Ethereum Sepolia Testnet

**Why This Source:** Governance proposals must be grounded in reality. You cannot recommend spending funds that do not exist. On-chain data is verifiable and tamper-proof.

---

## Data Flow

```
Meta Transparency ─┐
                    │
PubMed Research  ───┤──→ ResearchBundle ──→ Analysis ──→ Proposal ──→ On-Chain
                    │
News Feed ──────────┤
                    │
DAO Treasury ───────┘
```

## Consensus Aggregation

All HTTP calls go through CRE's `ConsensusAggregationByFields` with `median` aggregation. This means:
- Multiple Chainlink nodes independently fetch the same endpoints
- Results are aggregated by taking the median of each field
- Byzantine fault tolerance: no single node can manipulate the data
- The workflow only proceeds when nodes reach consensus

## Rate Limits

| Source | Rate Limit | Our Usage |
|--------|-----------|-----------|
| Meta Transparency | Public API | 1 request per 6-hour cycle |
| PubMed E-utilities | 3 req/sec (no API key), 10 req/sec (with key) | 1 request per cycle |
| NewsAPI | 100 req/day (free tier) | 1 request per cycle (4/day) |
| DAO Treasury | Sepolia RPC | 5 contract reads per cycle |
