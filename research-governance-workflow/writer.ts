// ============================================================================
// CRE Writer — On-Chain Proposal Execution
// Mental Wealth DAO × Chainlink CRE
// ============================================================================
// Encodes governance proposals and writes them on-chain via CRE's consensus-
// signed report mechanism. Creates a transparent, immutable audit trail of
// every proposal — what data was analyzed, what was recommended, and what
// resources were allocated.
// ============================================================================

import {
	EVMClient,
	TxStatus,
	bytesToHex,
	getNetwork,
	hexToBase64,
	type Runtime,
} from '@chainlink/cre-sdk'
import { encodeFunctionData, keccak256, toHex } from 'viem'
import { MWDGovernanceABI } from './contracts/MWDGovernanceABI'
import type { Config } from './main'
import type { GovernanceProposal, OnChainProposal } from './types'

const safeJsonStringify = (obj: any): string =>
	JSON.stringify(
		obj,
		(_, value) => (typeof value === 'bigint' ? value.toString() : value),
		2,
	)

// --- Proposal Hash ---

const hashProposal = (proposal: GovernanceProposal): `0x${string}` => {
	// Create a deterministic hash of the full proposal content
	// This serves as the on-chain commitment to the off-chain proposal details
	const proposalData = [
		proposal.id,
		proposal.title,
		proposal.summary,
		proposal.evidenceSummary,
		proposal.harmSignals.length.toString(),
		proposal.totalBudgetUsd.toString(),
		proposal.timestamp.toString(),
	].join('|')

	return keccak256(toHex(proposalData))
}

// --- Encode for On-Chain ---

export const encodeProposal = (
	proposal: GovernanceProposal,
	overallRiskScore: number,
): `0x${string}` => {
	const proposalHash = hashProposal(proposal)

	return encodeFunctionData({
		abi: MWDGovernanceABI,
		functionName: 'submitProposal',
		args: [
			proposalHash,
			4, // 4 data sources: Meta, PubMed, News, DAO Treasury
			proposal.harmSignals.length,
			overallRiskScore,
			proposal.totalBudgetUsd,
			proposal.timestamp,
		],
	})
}

// --- Write On-Chain ---

export const writeProposal = (
	runtime: Runtime<Config>,
	proposal: GovernanceProposal,
	overallRiskScore: number,
): string => {
	const network = getNetwork({
		chainFamily: 'evm',
		chainSelectorName: runtime.config.chainSelectorName,
		isTestnet: true,
	})

	if (!network) {
		throw new Error(
			`Network not found for chain: ${runtime.config.chainSelectorName}`,
		)
	}

	const evmClient = new EVMClient(network.chainSelector.selector)

	// Encode the proposal
	const callData = encodeProposal(proposal, overallRiskScore)
	const proposalHash = hashProposal(proposal)

	runtime.log(`Encoding proposal ${proposal.id} — hash: ${proposalHash}`)
	runtime.log(`Proposal data: ${safeJsonStringify(buildOnChainProposal(proposal, overallRiskScore))}`)

	// Generate consensus-signed report
	runtime.log('Generating consensus-signed governance report...')

	const reportResponse = runtime
		.report({
			encodedPayload: hexToBase64(callData),
			encoderName: 'evm',
			signingAlgo: 'ecdsa',
			hashingAlgo: 'keccak256',
		})
		.result()

	// Write to chain via governance contract
	const resp = evmClient
		.writeReport(runtime, {
			receiver: runtime.config.governanceContractAddress,
			report: reportResponse,
			gasConfig: {
				gasLimit: runtime.config.gasLimit,
			},
		})
		.result()

	if (resp.txStatus !== TxStatus.SUCCESS) {
		throw new Error(
			`Failed to write proposal on-chain: ${resp.errorMessage || resp.txStatus}`,
		)
	}

	const txHash = resp.txHash || new Uint8Array(32)
	const txHashHex = bytesToHex(txHash)

	runtime.log(
		`Proposal ${proposal.id} written on-chain. txHash: ${txHashHex}`,
	)

	return txHashHex
}

// --- Build On-Chain Proposal Summary ---

const buildOnChainProposal = (
	proposal: GovernanceProposal,
	overallRiskScore: number,
): OnChainProposal => ({
	proposalHash: hashProposal(proposal),
	dataSourceCount: 4,
	harmSignalCount: proposal.harmSignals.length,
	overallRiskScore,
	totalBudgetUsd: proposal.totalBudgetUsd,
	timestamp: proposal.timestamp,
})
