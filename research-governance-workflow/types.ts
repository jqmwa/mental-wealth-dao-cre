// ============================================================================
// Research-Governance Workflow — Shared Types
// Mental Wealth DAO × Chainlink CRE
// ============================================================================

// --- Data Source Types ---

export enum DataSourceId {
	META_TRANSPARENCY = 'meta_transparency',
	PUBMED = 'pubmed',
	NEWS_FEED = 'news_feed',
	DAO_TREASURY = 'dao_treasury',
}

export interface MetaTransparencyReport {
	enforcementActions: number
	contentRemovals: number
	accountRestrictions: number
	transparencyScore: number // 0–100
	reportingPeriod: string
	algorithmicHarmIndicators: number
}

export interface PubMedArticle {
	pmid: string
	title: string
	journal: string
	publicationYear: number
	relevanceScore: number // 0–1
	keywords: string[]
	abstract: string
}

export interface PubMedResearch {
	articles: PubMedArticle[]
	totalResults: number
	query: string
}

export interface NewsArticle {
	title: string
	source: string
	publishedAt: string
	description: string
	harmRelevanceScore: number // 0–1
}

export interface NewsFeed {
	articles: NewsArticle[]
	totalResults: number
}

export interface DaoTreasuryData {
	totalValueUsd: bigint
	availableFundsUsd: bigint
	allocatedFundsUsd: bigint
	pendingProposals: number
	lastAllocationTimestamp: bigint
}

export interface ResearchBundle {
	metaTransparency: MetaTransparencyReport
	pubmedResearch: PubMedResearch
	newsFeed: NewsFeed
	daoTreasury: DaoTreasuryData
	fetchedAt: bigint
}

// --- Analysis Types ---

export enum HarmCategory {
	ALGORITHMIC_AMPLIFICATION = 0,
	BODY_IMAGE = 1,
	SOCIAL_COMPARISON = 2,
	ATTENTION_EXTRACTION = 3,
	DATA_EXPLOITATION = 4,
	KNOWLEDGE_SUPPRESSION = 5,
}

export enum Severity {
	LOW = 0,
	MODERATE = 1,
	HIGH = 2,
	CRITICAL = 3,
}

export interface HarmSignal {
	category: HarmCategory
	severity: Severity
	evidenceCount: number
	description: string
	affectedPopulation: string
}

export interface NeuroscienceImpact {
	stressResponseScore: number // 0–100
	cognitiveDevImpact: number // 0–100
	executiveFunctionRisk: number // 0–100
	socialDevelopmentRisk: number // 0–100
	overallNeuroharmIndex: number // 0–100
}

export interface GenderDivergence {
	detected: boolean
	girlImpactMultiplier: number // how much more girls are affected (e.g., 2.5x)
	primaryMechanisms: string[]
	evidenceSources: number // number of studies supporting this
}

export interface InflectionAnalysis {
	postInflectionDelta: number // percentage change after 2012
	trendDirection: 'worsening' | 'stable' | 'improving'
	confidenceScore: number // 0–100
	keyIndicator: string
}

export interface AnalysisReport {
	harmSignals: HarmSignal[]
	neuroscienceImpact: NeuroscienceImpact
	genderDivergence: GenderDivergence
	inflectionAnalysis: InflectionAnalysis
	overallRiskScore: number // 0–100
	researchGapScore: number // 0–100 (how much is unknown/suppressed)
	timestamp: bigint
}

// --- Proposal Types ---

export enum ProposalAction {
	FUND_RESEARCH = 0,
	ALLOCATE_COUNTER_MEASURE = 1,
	LAUNCH_AWARENESS_CAMPAIGN = 2,
	DEVELOP_EDUCATIONAL_MODULE = 3,
	COMMISSION_AUDIT = 4,
}

export interface ResourceAllocation {
	action: ProposalAction
	amountUsd: bigint
	rationale: string
	timeline: string
}

export interface GovernanceProposal {
	id: string
	title: string
	summary: string // plain language, 5th grade level
	evidenceSummary: string
	harmSignals: HarmSignal[]
	resourceAllocations: ResourceAllocation[]
	totalBudgetUsd: bigint
	riskAnalysis: string
	expectedOutcome: string
	votingDeadline: bigint
	proposedBy: string // 'azura-research-agent'
	timestamp: bigint
}

// --- On-Chain Types ---

export interface OnChainProposal {
	proposalHash: `0x${string}`
	dataSourceCount: number
	harmSignalCount: number
	overallRiskScore: number
	totalBudgetUsd: bigint
	timestamp: bigint
}
