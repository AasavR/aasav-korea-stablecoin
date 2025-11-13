import { useState } from 'react';
export default function ConnectSolana(){
  const [pubkey, setPubkey] = useState(null);
  async function connect(){
    try{
      const resp = await window.solana.connect();
      setPubkey(resp.publicKey.toString());
    }catch(e){ alert('Phantom not available or connection denied'); }
  }
  return (
    <div className='container'>
      <h2 className='text-xl font-bold mb-4'>Connect Phantom (Solana)</h2>
      <p>This is a frontend scaffold for Phantom wallet connection.</p>
      <button className='bg-indigo-600 text-white px-3 py-1 rounded' onClick={connect}>Connect Phantom</button>
      {pubkey && <div className='mt-4'>Connected: {pubkey}</div>}
    </div>
  )
}
