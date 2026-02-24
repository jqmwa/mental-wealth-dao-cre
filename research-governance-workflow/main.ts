// ============================================================================
// Mental Wealth DAO — Research + Governance Workflow
// Chainlink Runtime Environment (CRE) × AI Agent
// ============================================================================
// Autonomous research agent that ingests data from multiple real APIs,
// analyzes it through neuroscience and systemic harm frameworks, generates
// evidence-backed governance proposals in plain language, and executes
// them on-chain via CRE consensus.
//
// Data Flow:
//   CronTrigger → Research (4 APIs) → Analysis → Proposal → On-Chain Write
//
// Principles (Beloved Community):
//   - Transparent: every decision recorded on-chain with full audit trail
//   - Participatory: AI recommends, humans approve (DAO vote)
//   - Data-grounded: evidence-backed, not opinion
//   - Oriented toward flourishing, not extraction
// ============================================================================

import {
	type CronPayload,
	CronCapability,
	Runner,
	handler,
	type Runtime,
} from '@chainlink/cre-sdk'
import { z } from 'zod'
import { analyzeResearch } from './analysis'
import { generateProposal } from './proposals'
import { fetchAllResearch } from './research'
import { writeProposal } from './writer'

// --- Configuration Schema ---

const configSchema = z.object({
	// Scheduling
	schedule: z.string(), // cron expression (e.g., "0 0 */6 * * *" = every 6 hours)

	// Data source URLs
	metaTransparencyUrl: z.string(), // Meta Transparency Center API
	pubmedSearchUrl: z.string(), // NCBI E-utilities search endpoint
	newsFeedUrl: z.string(), // News feed API endpoint

	// Chain configuration
	chainSelectorName: z.string(), // e.g., "ethereum-testnet-sepolia"
	gasLimit: z.string(),

	// Contract addresses
	treasuryAddress: z.string(), // DAO treasury contract
	governanceContractAddress: z.string(), // Governance proposal contract
})

export type Config = z.infer<typeof configSchema>

// --- Utility ---

const safeJsonStringify = (obj: any): string =>
	JSON.stringify(
		obj,
		(_, value) => (typeof value === 'bigint' ? value.toString() : value),
		2,
	)

// --- Workflow Handler ---

const onCronTrigger = (
	runtime: Runtime<Config>,
	payload: CronPayload,
): string => {
	if (!payload.scheduledExecutionTime) {
		throw new Error('Scheduled execution time is required')
	}

	// Use consensus-agreed timestamp from CronPayload (deterministic across all nodes)
	// CRE docs: NEVER use Date.now() or new Date() — they break consensus
	// scheduledExecutionTime is an object with seconds/nanos fields in CRE runtime
	const execTime = payload.scheduledExecutionTime as any
	let consensusTimestamp: bigint
	if (execTime && typeof execTime === 'object' && 'seconds' in execTime) {
		consensusTimestamp = BigInt(execTime.seconds)
	} else if (typeof execTime === 'number' && Number.isFinite(execTime)) {
		consensusTimestamp = BigInt(Math.floor(execTime))
	} else {
		consensusTimestamp = 0n
	}

	runtime.log('=== Mental Wealth DAO Research + Governance Workflow ===')
	runtime.log(`Triggered at: ${consensusTimestamp.toString()}`)

	// Phase 1: Research — Ingest data from multiple real APIs
	runtime.log('--- Phase 1: Research ---')
	const research = fetchAllResearch(runtime, consensusTimestamp)
	runtime.log(
		`Research bundle assembled: ${research.pubmedResearch.totalResults} papers, ` +
			`${research.newsFeed.totalResults} news articles, ` +
			`${research.metaTransparency.enforcementActions} enforcement actions`,
	)

	// Phase 2: Analysis — Process through harm frameworks
	runtime.log('--- Phase 2: Analysis ---')
	const analysis = analyzeResearch(runtime, research, consensusTimestamp)
	runtime.log(
		`Analysis complete: ${analysis.harmSignals.length} harm signals, ` +
			`risk score ${analysis.overallRiskScore}/100, ` +
			`neuroharm index ${analysis.neuroscienceImpact.overallNeuroharmIndex}/100`,
	)

	// Phase 3: Proposal — Generate governance proposal
	runtime.log('--- Phase 3: Proposal Generation ---')
	const proposal = generateProposal(
		runtime,
		analysis,
		research.daoTreasury,
	)
	runtime.log(
		`Proposal "${proposal.title}" — ${proposal.resourceAllocations.length} allocations, ` +
			`budget: ${proposal.totalBudgetUsd.toString()} USD`,
	)
	runtime.log(`Proposal summary:\n${proposal.summary}`)

	// Phase 4: On-Chain Write — Execute via CRE consensus
	runtime.log('--- Phase 4: On-Chain Execution ---')
	const txHash = writeProposal(runtime, proposal, analysis.overallRiskScore)

	runtime.log('=== Workflow Complete ===')
	runtime.log(`Proposal ID: ${proposal.id}`)
	runtime.log(`Transaction: ${txHash}`)
	runtime.log(
		`Full proposal:\n${safeJsonStringify(proposal)}`,
	)

	return txHash
}

// --- Workflow Initialization ---

const initWorkflow = (config: Config) => {
	const cronTrigger = new CronCapability()

	return [
		handler(
			cronTrigger.trigger({
				schedule: config.schedule,
			}),
			onCronTrigger,
		),
	]
}

// --- Entry Point ---

export async function main() {
	const runner = await Runner.newRunner<Config>({
		configSchema,
	})
	await runner.run(initWorkflow)
}
