require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { ethers } = require('ethers');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PROVIDER_URL = process.env.PROVIDER_URL || 'http://127.0.0.1:8545';
const ESCROW_ADDRESS = process.env.ESCROW_ADDRESS || '';
const provider = new ethers.JsonRpcProvider(PROVIDER_URL);

app.get('/api/ping', (req, res) => res.json({message: 'pong from backend'}));

// fetch EscrowCreated events (simple)
app.get('/api/events/created', async (req, res) => {
  if(!ESCROW_ADDRESS) return res.status(400).json({error:'no escrow configured'});
  const abi = ['event EscrowCreated(uint indexed id, address indexed payer, address indexed payee, address token, uint256 amount, uint256 timestamp)'];
  const contract = new ethers.Contract(ESCROW_ADDRESS, abi, provider);
  const events = await contract.queryFilter(contract.filters.EscrowCreated());
  res.json(events.map(e=>({id: e.args.id.toString(), payer:e.args.payer, payee:e.args.payee, token:e.args.token, amount:e.args.amount.toString(), txHash:e.transactionHash})));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('Backend listening on', PORT));

// --- Simple JWT auth (mock) ---
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

// Mock users database
const users = [
  { email: 'admin@lasavo.org', password: 'password', role: 'admin' },
  { email: 'user@lasavo.org', password: 'password', role: 'user' }
];

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  const u = users.find(x => x.email === email && x.password === password);
  if(!u) return res.status(401).json({ error: 'invalid credentials' });
  const token = jwt.sign({ email: u.email, role: u.role }, JWT_SECRET, { expiresIn: '6h' });
  res.json({ token, role: u.role });
});

// Middleware to protect routes
function requireAuth(role) {
  return (req, res, next) => {
    const auth = req.headers.authorization || '';
    const m = auth.match(/^Bearer\s+(.+)/);
    if(!m) return res.status(401).json({error:'missing token'});
    const token = m[1];
    try{
      const data = jwt.verify(token, JWT_SECRET);
      if(role && data.role !== role) return res.status(403).json({error:'forbidden'});
      req.user = data;
      next();
    }catch(e){ return res.status(401).json({error:'invalid token'}); }
  }
}

// Admin release proxy: uses backend PRIVATE_KEY to send transaction (if configured)
app.post('/api/admin/release', requireAuth('admin'), async (req, res) => {
  const { id, escrowAddr } = req.body || {};
  if(!process.env.PRIVATE_KEY) return res.status(500).json({ error: 'server not configured with PRIVATE_KEY for relayer' });
  if(!id || !escrowAddr) return res.status(400).json({ error: 'id and escrowAddr required' });
  try{
    const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
    const contract = new ethers.Contract(escrowAddr, ['function release(uint256) external'], wallet);
    const tx = await contract.release(id);
    const rc = await tx.wait();
    res.json({ status: 'released', txHash: tx.hash, confirmations: rc.confirmations || 0 });
  }catch(err){ res.status(500).json({ error: err.message }); }
});

// Enhanced events endpoint: include etherscan link detection
app.get('/api/events/created', async (req, res) => {
  if(!ESCROW_ADDRESS) return res.status(400).json({error:'no escrow configured'});
  const abi = ['event EscrowCreated(uint indexed id, address indexed payer, address indexed payee, address token, uint256 amount, uint256 timestamp)'];
  const contract = new ethers.Contract(ESCROW_ADDRESS, abi, provider);
  const events = await contract.queryFilter(contract.filters.EscrowCreated());
  // try to determine network explorer base
  let chainId = null;
  try{ chainId = (await provider.getNetwork()).chainId; }catch(e){}
  let explorerBase = '';
  if(chainId === 1) explorerBase = 'https://etherscan.io/tx/';
  else if(chainId === 5) explorerBase = 'https://goerli.etherscan.io/tx/';
  else if(chainId === 80001) explorerBase = 'https://mumbai.polygonscan.com/tx/';
  else explorerBase = ''; // unknown
  res.json(events.map(e=>({id: e.args.id.toString(), payer:e.args.payer, payee:e.args.payee, token:e.args.token, amount:e.args.amount.toString(), txHash:e.transactionHash, etherscan: explorerBase ? (explorerBase + e.transactionHash) : '' })));
});
