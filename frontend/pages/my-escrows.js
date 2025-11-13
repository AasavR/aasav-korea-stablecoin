import { useEffect, useState } from 'react';
import { ethers } from 'ethers';

export default function MyEscrows(){
  const [provider, setProvider] = useState(null);
  const [escrows, setEscrows] = useState([]);
  const [escrowAddr, setEscrowAddr] = useState('');

  async function connect(){ if(!window.ethereum) return alert('MetaMask not found'); const p=new ethers.BrowserProvider(window.ethereum); await p.send('eth_requestAccounts',[]); setProvider(p); }

  async function fetchEvents(){
    if(!provider || !escrowAddr) return alert('connect and set escrow address');
    const abi = [ 'event EscrowCreated(uint indexed id, address indexed payer, address indexed payee, address token, uint256 amount, uint256 timestamp)' ];
    const contract = new ethers.Contract(escrowAddr, abi, provider);
    const filter = contract.filters.EscrowCreated();
    const events = await contract.queryFilter(filter);
    setEscrows(events.map(e=>({id: e.args.id.toString(), payer:e.args.payer, payee:e.args.payee, token:e.args.token, amount:e.args.amount.toString()})));
  }

  return (
    <div className='container'>
      <h2>My Escrows</h2>
      <button onClick={connect}>Connect</button><br/>
      <label>Escrow Contract Address<br/><input value={escrowAddr} onChange={e=>setEscrowAddr(e.target.value)} style={{width:400}}/></label>
      <div style={{marginTop:12}}>
        <button onClick={fetchEvents}>Fetch EscrowCreated Events</button>
      </div>
      <pre>{JSON.stringify(escrows, null, 2)}</pre>
    </div>
  )
}
