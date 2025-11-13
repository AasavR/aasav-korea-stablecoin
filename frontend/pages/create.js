import { useState } from 'react';
import { ethers } from 'ethers';

export default function Create(){
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [escrowAddr, setEscrowAddr] = useState(''); // set after deploy
  const [tokenAddr, setTokenAddr] = useState(''); // mock token
  const [payee, setPayee] = useState('');
  const [amount, setAmount] = useState('');

  async function connect() {
    if (!window.ethereum) return alert('Install MetaMask');
    const p = new ethers.BrowserProvider(window.ethereum);
    await p.send('eth_requestAccounts', []);
    const s = await p.getSigner();
    setProvider(p);
    setSigner(s);
    const addr = await s.getAddress();
    console.log('Connected', addr);
  }

  async function createEscrow(){
    if(!signer) return alert('connect wallet');
    if(!escrowAddr || !tokenAddr || !payee || !amount) return alert('fill fields');
    const abi = [ 'function createEscrow(address,uint256,address) external returns (uint)',
                  'function createEscrow(address,address,uint256) external returns (uint)',
                  'function createEscrow(address,address,uint256) public returns (uint)' ];
    // correct ABI below:
    const escrowAbi = [
      'function createEscrow(address,uint256) external returns (uint)',
    ];
    // actual contract ABI expected:
    const contractAbi = [
      'function createEscrow(address payee, address token, uint256 amount) external returns (uint)'
    ];
    const contract = new ethers.Contract(escrowAddr, contractAbi, signer);
    const decimals = 18;
    const value = ethers.parseUnits(amount, decimals);
    // approve token first
    const token = new ethers.Contract(tokenAddr, ['function approve(address,uint256) public returns (bool)'], signer);
    const approveTx = await token.approve(escrowAddr, value);
    await approveTx.wait();
    const tx = await contract.createEscrow(payee, tokenAddr, value);
    const rc = await tx.wait();
    alert('Escrow created. See console for tx');
    console.log(rc);
  }

  return (
    <div className='container'>
      <h2>Create Escrow</h2>
      <button onClick={connect}>Connect MetaMask</button>
      <div style={{marginTop:12}}>
        <label>Escrow Contract Address<br/><input value={escrowAddr} onChange={e=>setEscrowAddr(e.target.value)} style={{width:400}}/></label><br/>
        <label>ERC20 Token Address (mock mUSD)<br/><input value={tokenAddr} onChange={e=>setTokenAddr(e.target.value)} style={{width:400}}/></label><br/>
        <label>Payee Address<br/><input value={payee} onChange={e=>setPayee(e.target.value)} style={{width:400}}/></label><br/>
        <label>Amount (tokens)<br/><input value={amount} onChange={e=>setAmount(e.target.value)} style={{width:400}}/></label><br/>
        <button onClick={createEscrow} style={{marginTop:8}}>Create Escrow</button>
      </div>
    </div>
  )
}
