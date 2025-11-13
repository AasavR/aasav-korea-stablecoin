import { useState } from 'react';
import axios from 'axios';
export default function Login(){
  const [email, setEmail] = useState('admin@lasavo.org');
  const [password, setPassword] = useState('password');
  async function submit(e){ e.preventDefault();
    try{
      const r = await axios.post('/api/auth/login', {email, password});
      localStorage.setItem('token', r.data.token);
      localStorage.setItem('role', r.data.role);
      alert('Logged in as ' + r.data.role);
      window.location.href = '/';
    }catch(err){ alert('Login failed: ' + (err.response?.data?.error || err.message)); }
  }
  return (
    <div className="container bg-white rounded p-6 shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <form onSubmit={submit}>
        <label className="block">Email<input value={email} onChange={e=>setEmail(e.target.value)} className="border p-2 w-full" /></label>
        <label className="block mt-2">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="border p-2 w-full" /></label>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  )
}
