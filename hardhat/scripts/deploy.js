const hre = require('hardhat');

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log('Deploying with', deployer.address);
  const StableEscrow = await hre.ethers.getContractFactory('StableEscrow');
  const escrow = await StableEscrow.deploy();
  await escrow.deployed();
  console.log('StableEscrow deployed to', escrow.address);

  // Deploy mock token for testing
  const ERC20Mock = await hre.ethers.getContractFactory('ERC20Mock');
  const mockToken = await ERC20Mock.deploy('MockUSD', 'mUSD', deployer.address, hre.ethers.parseUnits('1000000', 18));
  await mockToken.deployed();
  console.log('MockUSD deployed to', mockToken.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
