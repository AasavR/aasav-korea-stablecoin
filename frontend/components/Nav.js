import Link from 'next/link';
export default function Nav(){ 
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : null;
  const loggedIn = typeof window !== 'undefined' ? !!localStorage.getItem('token') : false;
  return (
    <nav className="bg-white shadow p-4 mb-6">
      <div className="container flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href='/'><a className="font-bold">Lasavo</a></Link>
          <Link href='/create'><a className="text-sm">Create</a></Link>
          <Link href='/my-escrows'><a className="text-sm">My Escrows</a></Link>
          <Link href='/txs'><a className="text-sm">Tx History</a></Link>
          <Link href='/connect-solana'><a className="text-sm">Solana</a></Link>
        </div>
        <div className="flex items-center space-x-4">
          { loggedIn ? (
            <>
              { role === 'admin' && <Link href='/admin'><a className="text-sm">Admin</a></Link> }
              <button className="text-sm" onClick={()=>{ localStorage.removeItem('token'); localStorage.removeItem('role'); window.location.href='/'; }}>Logout</button>
            </>
          ) : <Link href='/login'><a className="text-sm">Login</a></Link> }
        </div>
      </div>
    </nav>
  )
}
