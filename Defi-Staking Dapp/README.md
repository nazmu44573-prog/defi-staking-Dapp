# DeFi Staking dApp

Foundry + solidity + React + wagmi + Tailwind CSS == simple DeFi Staking dApp।

## Rules to deploy.

### ১. Smart Contracts (Foundry)
```bash
cd contracts
forge install OpenZeppelin/openzeppelin-contracts --no-commit
forge test
anvil 
npm install 
npm build
npm run dev
