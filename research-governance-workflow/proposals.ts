// ============================================================================
// Proposal Generation — Evidence-Backed Governance Proposals
// Mental Wealth DAO × Chainlink CRE
// ============================================================================
// Generates plain-language (5th grade level) governance proposals from
// analysis results. Each proposal includes evidence summary, resource
// allocation, risk analysis, and expected outcomes. Follows the Beloved
// Community principle: transparent, participatory, data-grounded.
// ============================================================================

import type { Runtime } from '@chainlink/cre-sdk'
import type { Config } from './main'
import {
	type AnalysisReport,
	type DaoTreasuryData,
	type GovernanceProposal,
	HarmCategory,
	ProposalAction,
	type ResourceAllocation,
	Severity,
} from './types'

// --- Plain Language Generator ---

const harmCategoryToPlainLanguage: Record<HarmCategory, string> = {
	[HarmCategory.ALGORITHMIC_AMPLIFICATION]:
		'Apps are pushing harmful content to young people more than they normally would see',
	[HarmCategory.BODY_IMAGE]:
		'Social media is making young people feel bad about how they look',
	[HarmCategory.SOCIAL_COMPARISON]:
		'Apps are designed to make people compare themselves to others, which hurts their feelings',
	[HarmCategory.ATTENTION_EXTRACTION]:
		'Apps are built to keep people scrolling as long as possible, which makes it hard to focus',
	[HarmCategory.DATA_EXPLOITATION]:
		'Companies are collecting personal information and using it in ways people did not agree to',
	[HarmCategory.KNOWLEDGE_SUPPRESSION]:
		'Companies found out their apps cause harm but tried to hide the evidence',
}

const severityToPlainLanguage: Record<Severity, string> = {
	[Severity.LOW]: 'a small concern',
	[Severity.MODERATE]: 'a real concern that needs attention',
	[Severity.HIGH]: 'a serious problem that needs action now',
	[Severity.CRITICAL]: 'a very serious problem that is hurting people right now',
}

const actionToPlainLanguage: Record<ProposalAction, string> = {
	[ProposalAction.FUND_RESEARCH]:
		'Pay researchers to study this problem more',
	[ProposalAction.ALLOCATE_COUNTER_MEASURE]:
		'Build tools that protect people from this harm',
	[ProposalAction.LAUNCH_AWARENESS_CAMPAIGN]:
		'Tell people about this problem so they can protect themselves',
	[ProposalAction.DEVELOP_EDUCATIONAL_MODULE]:
		'Create lessons that teach people how to stay safe online',
	[ProposalAction.COMMISSION_AUDIT]:
		'Hire experts to check if companies are being honest about their apps',
}

// --- Proposal ID Generator (deterministic) ---

const generateProposalId = (analysis: AnalysisReport): string => {
	const riskHex = analysis.overallRiskScore.toString(16).padStart(2, '0')
	const signalHex = analysis.harmSignals.length.toString(16).padStart(2, '0')
	const tsHex = (analysis.timestamp % 1000000n).toString(16).padStart(6, '0')
	return `MWD-${riskHex}${signalHex}-${tsHex}`
}

// --- Resource Allocation Logic ---

const determineAllocations = (
	analysis: AnalysisReport,
	treasuryData: DaoTreasuryData,
): ResourceAllocation[] => {
	const allocations: ResourceAllocation[] = []
	const availableFunds = treasuryData.availableFundsUsd

	// Rule 1: If research gap is high, fund more research
	if (analysis.researchGapScore > 50) {
		const researchBudget = (availableFunds * 30n) / 100n // 30% of available
		allocations.push({
			action: ProposalAction.FUND_RESEARCH,
			amountUsd: researchBudget,
			rationale:
				`There is a ${analysis.researchGapScore}% gap in what we know about these harms. ` +
				'We need more research to understand the full picture before we can protect people.',
			timeline: '3 months',
		})
	}

	// Rule 2: If critical harm signals exist, allocate counter-measures
	const criticalSignals = analysis.harmSignals.filter(
		(s) => s.severity === Severity.CRITICAL,
	)
	if (criticalSignals.length > 0) {
		const counterBudget = (availableFunds * 25n) / 100n
		allocations.push({
			action: ProposalAction.ALLOCATE_COUNTER_MEASURE,
			amountUsd: counterBudget,
			rationale:
				`We found ${criticalSignals.length} very serious problems that are hurting people right now. ` +
				'We need to build tools and programs that protect people from these harms immediately.',
			timeline: '1 month',
		})
	}

	// Rule 3: If gender divergence detected, launch targeted awareness
	if (analysis.genderDivergence.detected) {
		const awarenessBudget = (availableFunds * 15n) / 100n
		allocations.push({
			action: ProposalAction.LAUNCH_AWARENESS_CAMPAIGN,
			amountUsd: awarenessBudget,
			rationale:
				`Girls are being hurt ${analysis.genderDivergence.girlImpactMultiplier}x more than boys by these algorithms. ` +
				'We need to tell families and schools about this so they can help protect young girls.',
			timeline: '2 months',
		})
	}

	// Rule 4: If neuroharm index is high, develop educational modules
	if (analysis.neuroscienceImpact.overallNeuroharmIndex > 40) {
		const educationBudget = (availableFunds * 20n) / 100n
		allocations.push({
			action: ProposalAction.DEVELOP_EDUCATIONAL_MODULE,
			amountUsd: educationBudget,
			rationale:
				'Brain science shows that these apps are changing how young brains develop. ' +
				'We need to create lessons that help people understand what these apps do to their minds.',
			timeline: '2 months',
		})
	}

	// Rule 5: If knowledge suppression detected, commission audit
	const suppressionSignals = analysis.harmSignals.filter(
		(s) => s.category === HarmCategory.KNOWLEDGE_SUPPRESSION,
	)
	if (suppressionSignals.length > 0) {
		const auditBudget = (availableFunds * 10n) / 100n
		allocations.push({
			action: ProposalAction.COMMISSION_AUDIT,
			amountUsd: auditBudget,
			rationale:
				'Companies are hiding what they know about harm. ' +
				'We need independent experts to investigate what information is being suppressed.',
			timeline: '4 months',
		})
	}

	return allocations
}

// --- Evidence Summary Builder ---

const buildEvidenceSummary = (analysis: AnalysisReport): string => {
	const lines: string[] = []

	lines.push(
		`We looked at data from ${analysis.harmSignals.reduce((sum, s) => sum + s.evidenceCount, 0)} pieces of evidence.`,
	)

	for (const signal of analysis.harmSignals) {
		lines.push(
			`- ${harmCategoryToPlainLanguage[signal.category]} ` +
				`(this is ${severityToPlainLanguage[signal.severity]}, backed by ${signal.evidenceCount} data points)`,
		)
	}

	if (analysis.genderDivergence.detected) {
		lines.push(
			`- Girls are affected ${analysis.genderDivergence.girlImpactMultiplier}x more than boys`,
		)
	}

	lines.push(
		`- Brain impact score: ${analysis.neuroscienceImpact.overallNeuroharmIndex} out of 100`,
	)
	lines.push(
		`- Overall risk level: ${analysis.overallRiskScore} out of 100`,
	)

	return lines.join('\n')
}

// --- Risk Analysis Builder ---

const buildRiskAnalysis = (analysis: AnalysisReport): string => {
	const risks: string[] = []

	if (analysis.overallRiskScore > 70) {
		risks.push(
			'HIGH RISK: The data shows serious and ongoing harm to young people.',
		)
	} else if (analysis.overallRiskScore > 40) {
		risks.push(
			'MODERATE RISK: The data shows real problems that will get worse without action.',
		)
	} else {
		risks.push(
			'LOW RISK: The data shows some concerns but the situation is manageable.',
		)
	}

	if (analysis.inflectionAnalysis.trendDirection === 'worsening') {
		risks.push('Things are getting worse, not better. Quick action is needed.')
	} else if (analysis.inflectionAnalysis.trendDirection === 'stable') {
		risks.push(
			'Things are not improving on their own. Intervention is needed to change the trend.',
		)
	}

	if (analysis.researchGapScore > 60) {
		risks.push(
			'There is a lot we still do not know. Companies may be hiding important information.',
		)
	}

	return risks.join(' ')
}

// --- Title Generator ---

const generateTitle = (analysis: AnalysisReport): string => {
	const topSignal = [...analysis.harmSignals].sort(
		(a, b) => b.severity - a.severity || b.evidenceCount - a.evidenceCount,
	)[0]

	if (!topSignal) {
		return 'Research Review: Monitoring Algorithmic Harm Indicators'
	}

	const titles: Record<HarmCategory, string> = {
		[HarmCategory.ALGORITHMIC_AMPLIFICATION]:
			'Fund Protection Against Algorithmic Harm to Young People',
		[HarmCategory.BODY_IMAGE]:
			'Fund Research on How Social Media Hurts Body Image',
		[HarmCategory.SOCIAL_COMPARISON]:
			'Build Tools to Protect Kids from Harmful Social Comparison',
		[HarmCategory.ATTENTION_EXTRACTION]:
			'Fund Counter-Measures Against Attention Extraction',
		[HarmCategory.DATA_EXPLOITATION]:
			'Commission Audit of Platform Data Exploitation',
		[HarmCategory.KNOWLEDGE_SUPPRESSION]:
			'Investigate Corporate Suppression of Harm Research',
	}

	return titles[topSignal.category]
}

// --- Main Proposal Generation ---

export const generateProposal = (
	runtime: Runtime<Config>,
	analysis: AnalysisReport,
	treasuryData: DaoTreasuryData,
): GovernanceProposal => {
	runtime.log('Proposal phase: generating governance proposal...')

	const allocations = determineAllocations(analysis, treasuryData)
	const totalBudget = allocations.reduce(
		(sum, a) => sum + a.amountUsd,
		0n,
	)

	const title = generateTitle(analysis)
	const evidenceSummary = buildEvidenceSummary(analysis)
	const riskAnalysis = buildRiskAnalysis(analysis)

	// Build plain-language summary (5th grade level)
	const actionDescriptions = allocations
		.map((a) => `- ${actionToPlainLanguage[a.action]}`)
		.join('\n')

	const summary =
		`Our research agent looked at data from scientists, news reporters, and tech companies. ` +
		`It found ${analysis.harmSignals.length} problems that are hurting people, especially young people. ` +
		`The biggest concern is that ${analysis.harmSignals.length > 0 ? harmCategoryToPlainLanguage[analysis.harmSignals[0].category].toLowerCase() : 'algorithmic harm exists'}. ` +
		`We are asking the DAO to approve spending money on these solutions:\n${actionDescriptions}\n` +
		`Every decision is recorded on the blockchain so everyone can see exactly how money is being spent.`

	const expectedOutcome =
		`If this proposal passes, we will:\n` +
		allocations
			.map(
				(a) =>
					`- ${actionToPlainLanguage[a.action]} (within ${a.timeline})`,
			)
			.join('\n') +
		`\nThis will help protect young people from the harms we found in our research.`

	const proposal: GovernanceProposal = {
		id: generateProposalId(analysis),
		title,
		summary,
		evidenceSummary,
		harmSignals: analysis.harmSignals,
		resourceAllocations: allocations,
		totalBudgetUsd: totalBudget,
		riskAnalysis,
		expectedOutcome,
		votingDeadline: analysis.timestamp + 604800n, // 7 days from now
		proposedBy: 'azura-research-agent',
		timestamp: analysis.timestamp,
	}

	runtime.log(
		`Proposal generated — "${title}" with ${allocations.length} resource allocations`,
	)

	return proposal
}
