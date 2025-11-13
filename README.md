# Lasavo Stablecoin Hackathon — Complete Starter Codebase
This repo is a comprehensive hackathon starter for the Korea Stablecoin Hackathon.
It includes:
- Frontend: Next.js + React + ethers.js (MetaMask integration)
  - Pages: Home, Create Escrow, My Escrows, Admin release
- Backend: Express.js relayer/reader (optional) with endpoints to index events
- Smart Contract: `contracts/StableEscrow.sol` (ERC20 escrow with events & dispute)
- Hardhat project: compile, test, deploy scripts
- Example unit tests (Hardhat + ethers)
- Dockerfile (backend)

## Quick start (local, EVM)
Prereqs: Node 18+, npm/yarn, Hardhat
1. Install dependencies (root, frontend, backend):
   - cd frontend && npm install
   - cd backend && npm install
   - cd hardhat && npm install
2. Start local Hardhat node:
   - cd hardhat
   - npx hardhat node
3. Deploy contract to local node:
   - npx hardhat run scripts/deploy.js --network localhost
4. Start backend:
   - cd backend && npm start
5. Start frontend:
   - cd frontend && npm run dev

## Notes
- This is a scaffold meant for hackathon demos. DO NOT use the contract in production without audits.
- Extend with Solana SPL logic if you want Solana support.


### Expanded features added:
- Tailwind + UI scaffold
- JWT auth (mock) + role-based admin release proxy
- Enhanced tx history with etherscan links
- Solana Anchor scaffold + Phantom connect frontend

See frontend and backend README sections for run instructions.
