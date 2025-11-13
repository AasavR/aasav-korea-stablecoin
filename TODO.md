# TODO List for Implementing All Interests

## 1. Deploy Solidity Contract to Testnet
- [ ] Update hardhat.config.js for testnet (e.g., Sepolia)
- [ ] Modify deploy.js to use testnet network
- [ ] Run deploy and capture addresses
- [ ] Update frontend/backend with deployed addresses

## 2. Add E2E Tests for Frontend
- [ ] Install Playwright for E2E testing
- [ ] Create test scripts simulating wallet connections (MetaMask/Phantom) and escrow flows
- [ ] Use test wallets/private keys for simulations

## 3. Implement Production-Ready Auth
- [ ] Replace mock JWT with OAuth (e.g., Google OAuth)
- [ ] Set up MongoDB for user DB
- [ ] Update backend routes for OAuth login and user management
- [ ] Enhance admin dashboard for user management (CRUD operations)

## 4. Build Full Solana Anchor Program
- [ ] Expand lib.rs to include state accounts for escrows, SPL token transfers
- [ ] Add instructions for create, release, refund escrows with token handling
- [ ] Update Anchor.toml for Devnet deployment
- [ ] Deploy to Devnet and integrate with frontend

## 5. Polish UI and Integrations
- [ ] Add icons, make responsive for mobile, improve copywriting
- [ ] Wire up KakaoPay/LINE integrations (mock since API keys needed)
- [ ] Update pages for better UX

## 6. Critical-Path Testing
- [ ] Test contract deployments (Ethereum testnet, Solana Devnet)
- [ ] Test basic wallet connects (MetaMask, Phantom)
- [ ] Verify auth flow and admin dashboard basics
- [ ] Run E2E tests for key flows

## 7. Push to GitHub
- [ ] Commit changes
- [ ] Push to https://github.com/AasavR/aasav-korea-stablecoin
