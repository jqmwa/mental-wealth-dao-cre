#!/bin/bash
set -e

# Load private key
export $(grep "^CRE_ETH_PRIVATE_KEY" /Users/james/Moltbook-Agent/.env)
export ETH_RPC_URL="https://ethereum-sepolia-rpc.publicnode.com"

DEPLOYER=$(cast wallet address --private-key "$CRE_ETH_PRIVATE_KEY")
echo "Deployer: $DEPLOYER"
echo "Balance: $(cast balance "$DEPLOYER" --rpc-url "$ETH_RPC_URL") wei"
echo "Deploying MWDGovernance to Sepolia..."

forge create MWDGovernance.sol:MWDGovernance \
  --constructor-args "$DEPLOYER" \
  --private-key "$CRE_ETH_PRIVATE_KEY"
