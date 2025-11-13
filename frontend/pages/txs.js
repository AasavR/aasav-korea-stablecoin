import { useState } from 'react';
import axios from 'axios';
export default function Txs(){
  const [events, setEvents] = useState([]);
  async function load(){ 
    const r = await axios.get('/api/events/created');
    setEvents(r.data);
  }
  return (
    <div className='container'>
      <h2 className="text-xl font-bold mb-4">Transaction History</h2>
      <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={load}>Load Events</button>
      <div className="mt-4">
        {events.map(ev=> (
          <div key={ev.txHash} className="bg-white p-3 rounded shadow mb-2">
            <div>Escrow ID: {ev.id}</div>
            <div>Amount: {ev.amount}</div>
            <div>Payee: {ev.payee}</div>
            <div>Tx: <a target="_blank" rel="noreferrer" href={ev.etherscan}>{ev.txHash}</a></div>
          </div>
        ))}
      </div>
    </div>
  )
}
