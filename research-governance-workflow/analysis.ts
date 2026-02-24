// ============================================================================
// Analysis Phase — Deterministic Pattern Recognition
// Mental Wealth DAO × Chainlink CRE
// ============================================================================
// Processes research data through MWA harm frameworks. All analysis is
// deterministic (no randomness) so CRE nodes reach consensus on identical
// inputs. Applies neuroscience lens, gender divergence detection, and the
// 2012 inflection point framework.
// ============================================================================

import type { Runtime } from '@chainlink/cre-sdk'
import type { Config } from './main'
import {
	type AnalysisReport,
	type GenderDivergence,
	HarmCategory,
	type HarmSignal,
	type InflectionAnalysis,
	type NeuroscienceImpact,
	type ResearchBundle,
	Severity,
} from './types'

// --- Harm Signal Detection ---

const detectHarmSignals = (research: ResearchBundle): HarmSignal[] => {
	const signals: HarmSignal[] = []

	// Signal 1: Algorithmic amplification (from Meta transparency data)
	if (research.metaTransparency.algorithmicHarmIndicators > 0) {
		const severity =
			research.metaTransparency.algorithmicHarmIndicators > 1000
				? Severity.CRITICAL
				: research.metaTransparency.algorithmicHarmIndicators > 100
					? Severity.HIGH
					: Severity.MODERATE

		signals.push({
			category: HarmCategory.ALGORITHMIC_AMPLIFICATION,
			severity,
			evidenceCount: research.metaTransparency.algorithmicHarmIndicators,
			description:
				'Algorithmic systems amplify harmful content beyond organic reach, disproportionately affecting adolescent users.',
			affectedPopulation: 'Adolescents aged 10-19',
		})
	}

	// Signal 2: Content enforcement gaps (low transparency = suppression)
	if (research.metaTransparency.transparencyScore < 60) {
		signals.push({
			category: HarmCategory.KNOWLEDGE_SUPPRESSION,
			severity:
				research.metaTransparency.transparencyScore < 30
					? Severity.CRITICAL
					: Severity.HIGH,
			evidenceCount: 1,
			description:
				'Platform transparency score below threshold indicates potential knowledge suppression — companies discover harm, then limit research access.',
			affectedPopulation: 'Researchers and affected communities',
		})
	}

	// Signal 3: Research volume on algorithmic harm (PubMed)
	if (research.pubmedResearch.totalResults > 50) {
		signals.push({
			category: HarmCategory.ATTENTION_EXTRACTION,
			severity: Severity.HIGH,
			evidenceCount: research.pubmedResearch.totalResults,
			description:
				'Growing academic consensus on attention extraction mechanisms. Research volume indicates established harm pattern.',
			affectedPopulation: 'General population, concentrated in youth',
		})
	}

	// Signal 4: News indicating platform violations
	const violationArticles = research.newsFeed.articles.filter(
		(a) => a.harmRelevanceScore > 0.5,
	)
	if (violationArticles.length > 3) {
		signals.push({
			category: HarmCategory.DATA_EXPLOITATION,
			severity:
				violationArticles.length > 10 ? Severity.CRITICAL : Severity.HIGH,
			evidenceCount: violationArticles.length,
			description:
				'Multiple news reports of platform data exploitation, privacy violations, and regulatory action.',
			affectedPopulation: 'Platform users globally',
		})
	}

	// Signal 5: Body image harm (intersection of Meta enforcement + research)
	if (
		research.metaTransparency.contentRemovals > 500 &&
		research.pubmedResearch.totalResults > 20
	) {
		signals.push({
			category: HarmCategory.BODY_IMAGE,
			severity: Severity.HIGH,
			evidenceCount:
				research.metaTransparency.contentRemovals +
				research.pubmedResearch.totalResults,
			description:
				'Convergent evidence from platform enforcement data and academic research on body image harm via algorithmically curated content.',
			affectedPopulation: 'Adolescent girls aged 10-17',
		})
	}

	// Signal 6: Social comparison mechanisms
	if (research.pubmedResearch.totalResults > 30) {
		signals.push({
			category: HarmCategory.SOCIAL_COMPARISON,
			severity: Severity.MODERATE,
			evidenceCount: research.pubmedResearch.totalResults,
			description:
				'Research identifies social comparison as primary mechanism through which algorithmic feeds degrade wellbeing.',
			affectedPopulation: 'Adolescents, particularly girls',
		})
	}

	return signals
}

// --- Neuroscience Impact Assessment ---

const assessNeuroscienceImpact = (
	signals: HarmSignal[],
	research: ResearchBundle,
): NeuroscienceImpact => {
	// Compute impact scores based on harm signals and research volume
	// These are deterministic functions of the input data

	const criticalCount = signals.filter(
		(s) => s.severity === Severity.CRITICAL,
	).length
	const highCount = signals.filter(
		(s) => s.severity === Severity.HIGH,
	).length
	const totalEvidence = signals.reduce(
		(sum, s) => sum + s.evidenceCount,
		0,
	)

	// Stress response: higher with more critical signals and enforcement actions
	const stressResponseScore = Math.min(
		100,
		criticalCount * 25 +
			highCount * 15 +
			Math.floor(research.metaTransparency.enforcementActions / 100),
	)

	// Cognitive development impact: scaled by research volume
	const cognitiveDevImpact = Math.min(
		100,
		Math.floor(
			(research.pubmedResearch.totalResults / 200) * 60 +
				criticalCount * 10,
		),
	)

	// Executive function risk: attention extraction directly impairs prefrontal cortex
	const attentionSignals = signals.filter(
		(s) => s.category === HarmCategory.ATTENTION_EXTRACTION,
	)
	const executiveFunctionRisk = Math.min(
		100,
		attentionSignals.length * 30 +
			Math.floor(totalEvidence / 50) * 10,
	)

	// Social development risk: social comparison + body image harm
	const socialSignals = signals.filter(
		(s) =>
			s.category === HarmCategory.SOCIAL_COMPARISON ||
			s.category === HarmCategory.BODY_IMAGE,
	)
	const socialDevelopmentRisk = Math.min(
		100,
		socialSignals.length * 25 + highCount * 10,
	)

	// Overall neuroharm index: weighted average
	const overallNeuroharmIndex = Math.floor(
		stressResponseScore * 0.3 +
			cognitiveDevImpact * 0.25 +
			executiveFunctionRisk * 0.25 +
			socialDevelopmentRisk * 0.2,
	)

	return {
		stressResponseScore,
		cognitiveDevImpact,
		executiveFunctionRisk,
		socialDevelopmentRisk,
		overallNeuroharmIndex,
	}
}

// --- Gender Divergence Detection ---

const detectGenderDivergence = (
	signals: HarmSignal[],
	research: ResearchBundle,
): GenderDivergence => {
	// Post-2012 data: teen girl suicides +189%, self-harm +151%
	// Boys also affected but at lower rates
	// Algorithmic feeds target girls differently (body image, social comparison)

	const bodyImageSignal = signals.find(
		(s) => s.category === HarmCategory.BODY_IMAGE,
	)
	const socialComparisonSignal = signals.find(
		(s) => s.category === HarmCategory.SOCIAL_COMPARISON,
	)

	const hasGenderSpecificHarm =
		bodyImageSignal !== undefined || socialComparisonSignal !== undefined
	const researchSupports = research.pubmedResearch.totalResults > 20

	const mechanisms: string[] = []
	if (bodyImageSignal) mechanisms.push('Algorithmically amplified body image content')
	if (socialComparisonSignal) mechanisms.push('Social comparison feedback loops')
	if (research.metaTransparency.algorithmicHarmIndicators > 50) {
		mechanisms.push('Gender-differentiated algorithmic targeting')
	}

	// Impact multiplier: based on epidemiological data (189% suicide increase
	// for girls vs ~30% for boys = approximately 6.3x divergence, but we
	// constrain to evidence-supported range)
	const girlImpactMultiplier = hasGenderSpecificHarm && researchSupports
		? 2.5 + (bodyImageSignal ? 1.0 : 0) + (socialComparisonSignal ? 0.5 : 0)
		: 1.0

	return {
		detected: hasGenderSpecificHarm && researchSupports,
		girlImpactMultiplier,
		primaryMechanisms: mechanisms,
		evidenceSources:
			(bodyImageSignal?.evidenceCount ?? 0) +
			(socialComparisonSignal?.evidenceCount ?? 0),
	}
}

// --- 2012 Inflection Point Analysis ---

const analyzeInflectionPoint = (
	research: ResearchBundle,
): InflectionAnalysis => {
	// The 2012 inflection: smartphone saturation + algorithmic feeds = mental health crisis
	// Teen girl suicides +189%, self-harm +151% from 2010-2020
	// Research volume post-2012 indicates awareness of the shift

	const researchVolume = research.pubmedResearch.totalResults
	const enforcementTrend = research.metaTransparency.enforcementActions
	const newsIntensity = research.newsFeed.totalResults

	// Post-inflection delta: how far current indicators deviate from pre-2012 baseline
	// Higher research volume + enforcement = larger acknowledged delta
	const postInflectionDelta = Math.min(
		300,
		Math.floor(
			(researchVolume / 50) * 50 +
				(enforcementTrend / 200) * 30 +
				(newsIntensity / 50) * 20,
		),
	)

	// Trend direction: are things getting better or worse?
	const trendDirection: 'worsening' | 'stable' | 'improving' =
		research.metaTransparency.transparencyScore > 70 &&
		enforcementTrend > 100
			? 'improving'
			: research.metaTransparency.transparencyScore < 40
				? 'worsening'
				: 'stable'

	// Confidence: how much data supports this analysis
	const confidenceScore = Math.min(
		100,
		Math.floor(
			researchVolume * 0.3 +
				(enforcementTrend > 0 ? 20 : 0) +
				(newsIntensity > 0 ? 20 : 0) +
				10, // baseline confidence from established epidemiological data
		),
	)

	return {
		postInflectionDelta,
		trendDirection,
		confidenceScore,
		keyIndicator:
			'Post-2012 adolescent mental health deterioration correlated with algorithmic feed adoption',
	}
}

// --- Overall Risk Score ---

const computeOverallRisk = (
	signals: HarmSignal[],
	neuro: NeuroscienceImpact,
	gender: GenderDivergence,
	inflection: InflectionAnalysis,
): number => {
	const signalSeverityScore =
		signals.reduce((sum, s) => {
			const weights = { [Severity.LOW]: 5, [Severity.MODERATE]: 15, [Severity.HIGH]: 25, [Severity.CRITICAL]: 40 }
			return sum + weights[s.severity]
		}, 0) / Math.max(signals.length, 1)

	const riskComponents =
		signalSeverityScore * 0.3 +
		neuro.overallNeuroharmIndex * 0.3 +
		(gender.detected ? gender.girlImpactMultiplier * 10 : 0) * 0.2 +
		(inflection.postInflectionDelta / 3) * 0.2

	return Math.min(100, Math.floor(riskComponents))
}

// --- Research Gap Score ---

const computeResearchGapScore = (research: ResearchBundle): number => {
	// How much is unknown or suppressed?
	// Low transparency + low research volume = high gap
	const transparencyGap = 100 - research.metaTransparency.transparencyScore
	const researchCoverage = Math.min(100, research.pubmedResearch.totalResults)
	const researchGap = 100 - researchCoverage

	return Math.floor(transparencyGap * 0.6 + researchGap * 0.4)
}

// --- Main Analysis Entry Point ---

export const analyzeResearch = (
	runtime: Runtime<Config>,
	research: ResearchBundle,
	consensusTimestamp: bigint,
): AnalysisReport => {
	runtime.log('Analysis phase: processing research through harm frameworks...')

	const harmSignals = detectHarmSignals(research)
	runtime.log(`Detected ${harmSignals.length} harm signals`)

	const neuroscienceImpact = assessNeuroscienceImpact(harmSignals, research)
	runtime.log(
		`Neuroscience impact — overall neuroharm index: ${neuroscienceImpact.overallNeuroharmIndex}/100`,
	)

	const genderDivergence = detectGenderDivergence(harmSignals, research)
	runtime.log(
		`Gender divergence — detected: ${genderDivergence.detected}, multiplier: ${genderDivergence.girlImpactMultiplier}x`,
	)

	const inflectionAnalysis = analyzeInflectionPoint(research)
	runtime.log(
		`2012 inflection — delta: ${inflectionAnalysis.postInflectionDelta}%, trend: ${inflectionAnalysis.trendDirection}`,
	)

	const overallRiskScore = computeOverallRisk(
		harmSignals,
		neuroscienceImpact,
		genderDivergence,
		inflectionAnalysis,
	)

	const researchGapScore = computeResearchGapScore(research)

	runtime.log(
		`Analysis complete — risk: ${overallRiskScore}/100, research gap: ${researchGapScore}/100`,
	)

	return {
		harmSignals,
		neuroscienceImpact,
		genderDivergence,
		inflectionAnalysis,
		overallRiskScore,
		researchGapScore,
		timestamp: consensusTimestamp,
	}
}
