import { useState } from 'react';
import axios from 'axios';
export default function Admin(){
  const [id,setId]=useState('');
  const [escrowAddr,setEscrowAddr]=useState('');
  async function release(){
    const token = localStorage.getItem('token');
    if(!token) return alert('login as admin');
    const r = await axios.post('/api/admin/release', {id, escrowAddr}, { headers: { Authorization: 'Bearer '+token } });
    alert('Release result: ' + JSON.stringify(r.data));
  }
  return (
    <div className='container bg-white rounded p-6 shadow'>
      <h2 className='text-xl font-bold mb-4'>Admin Release (role-protected)</h2>
      <label>Escrow Contract Address<br/><input value={escrowAddr} onChange={e=>setEscrowAddr(e.target.value)} className='border p-2 w-full' /></label>
      <label className='mt-2'>Escrow ID<br/><input value={id} onChange={e=>setId(e.target.value)} className='border p-2 w-48' /></label>
      <div className='mt-4'>
        <button className='bg-red-600 text-white px-4 py-2 rounded' onClick={release}>Release</button>
      </div>
    </div>
  )
}
