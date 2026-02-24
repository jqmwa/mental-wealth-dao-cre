// Auto-generated ABI for MWDGovernance.sol
// Used by writer.ts to encode proposal submissions

export const MWDGovernanceABI = [
	{
		inputs: [{ name: '_forwarder', type: 'address' }],
		stateMutability: 'nonpayable',
		type: 'constructor',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, name: 'proposalHash', type: 'bytes32' },
			{ indexed: false, name: 'dataSourceCount', type: 'uint8' },
			{ indexed: false, name: 'harmSignalCount', type: 'uint8' },
			{ indexed: false, name: 'overallRiskScore', type: 'uint8' },
			{ indexed: false, name: 'totalBudgetUsd', type: 'uint256' },
			{ indexed: false, name: 'timestamp', type: 'uint256' },
		],
		name: 'ProposalSubmitted',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, name: 'proposalHash', type: 'bytes32' },
			{ indexed: true, name: 'voter', type: 'address' },
			{ indexed: false, name: 'support', type: 'bool' },
		],
		name: 'VoteCast',
		type: 'event',
	},
	{
		anonymous: false,
		inputs: [
			{ indexed: true, name: 'proposalHash', type: 'bytes32' },
		],
		name: 'ProposalExecuted',
		type: 'event',
	},
	{
		inputs: [
			{ name: 'proposalHash', type: 'bytes32' },
			{ name: 'dataSourceCount', type: 'uint8' },
			{ name: 'harmSignalCount', type: 'uint8' },
			{ name: 'overallRiskScore', type: 'uint8' },
			{ name: 'totalBudgetUsd', type: 'uint256' },
			{ name: 'timestamp', type: 'uint256' },
		],
		name: 'submitProposal',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [
			{ name: 'proposalHash', type: 'bytes32' },
			{ name: 'support', type: 'bool' },
		],
		name: 'vote',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [{ name: 'proposalHash', type: 'bytes32' }],
		name: 'executeProposal',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [],
		name: 'getProposalCount',
		outputs: [{ name: '', type: 'uint256' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [{ name: 'proposalHash', type: 'bytes32' }],
		name: 'getProposal',
		outputs: [
			{
				components: [
					{ name: 'proposalHash', type: 'bytes32' },
					{ name: 'dataSourceCount', type: 'uint8' },
					{ name: 'harmSignalCount', type: 'uint8' },
					{ name: 'overallRiskScore', type: 'uint8' },
					{ name: 'totalBudgetUsd', type: 'uint256' },
					{ name: 'timestamp', type: 'uint256' },
					{ name: 'votesFor', type: 'uint256' },
					{ name: 'votesAgainst', type: 'uint256' },
					{ name: 'executed', type: 'bool' },
					{ name: 'exists', type: 'bool' },
				],
				name: '',
				type: 'tuple',
			},
		],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'proposalCount',
		outputs: [{ name: '', type: 'uint256' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'owner',
		outputs: [{ name: '', type: 'address' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [],
		name: 'authorizedForwarder',
		outputs: [{ name: '', type: 'address' }],
		stateMutability: 'view',
		type: 'function',
	},
	{
		inputs: [{ name: '_forwarder', type: 'address' }],
		name: 'setForwarder',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
	{
		inputs: [{ name: '_period', type: 'uint256' }],
		name: 'setVotingPeriod',
		outputs: [],
		stateMutability: 'nonpayable',
		type: 'function',
	},
] as const
