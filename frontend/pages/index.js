import Link from 'next/link';
export default function Home(){
  return (
    <div className='container'>
      <h1>Lasavo Stablecoin Hackathon Demo</h1>
      <p>Demo app: create escrow with an ERC20 stablecoin and release it.</p>
      <ul>
        <li><Link href='/create'>Create Escrow</Link></li>
        <li><Link href='/my-escrows'>My Escrows</Link></li>
        <li><Link href='/admin'>Admin</Link></li>
      </ul>
    </div>
  )
}
