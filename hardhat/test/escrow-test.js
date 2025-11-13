const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('StableEscrow', function () {
  let token, escrow, owner, payer, payee;

  beforeEach(async function () {
    [owner, payer, payee] = await ethers.getSigners();
    const ERC20Mock = await ethers.getContractFactory('ERC20Mock');
    token = await ERC20Mock.deploy('MockUSD', 'mUSD', payer.address, ethers.parseUnits('1000', 18));
    await token.deployed();

    const StableEscrow = await ethers.getContractFactory('StableEscrow');
    escrow = await StableEscrow.deploy();
    await escrow.deployed();
  });

  it('creates and releases escrow', async function () {
    const amount = ethers.parseUnits('10', 18);
    // payer approves and creates escrow
    await token.connect(payer).approve(escrow.target, amount);
    const tx = await escrow.connect(payer).createEscrow(payee.address, token.target, amount);
    const rc = await tx.wait();
    // parse event to get id
    const ev = rc.events.find(e => e.event === 'EscrowCreated');
    const id = ev.args[0];
    // release
    await escrow.connect(payer).release(id);
    const payeeBal = await token.balanceOf(payee.address);
    expect(payeeBal).to.equal(amount);
  });
});
