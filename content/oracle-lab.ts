import type { Project } from './types';

export const oraclelab = {
  slug: 'oracle-lab',
  name: 'Oracle Lab',
  subtitle: 'An end-to-end off-chain price oracle',
  status: 'Sepolia testnet',
  repo: 'https://github.com/0xMigzy/oracle-lab',
  live: 'https://oracle-lab-demo.vercel.app',
  metric: '57 tests · 100% OracleConsumer coverage',
  stack: ['Go', 'Redis Streams', 'Solidity', 'Foundry', 'React', 'Next.js', 'TypeScript', 'Docker'],
  problem: 'How can you tell whether a price request reached Ethereum or simply hit a cache?',
  built: 'I built a Go oracle and dashboard that trace simulated prices from a Redis queue to Sepolia receipts.',
  overview: 'I wanted to show what happens between an HTTP request and an on-chain price update. I used fixed ETH/USD and BTC/USD prices so I could focus on delivery, recovery and transaction evidence. The prices are simulated, but the worker signs and broadcasts real testnet transactions.',
  flow: [
    { title: 'Go API', detail: 'Authenticate the request and validate the pair' },
    { title: 'Redis Streams', detail: 'Store the job and queue it in one operation' },
    { title: 'Go worker', detail: 'Check Redis and sign only on a cache miss' },
    { title: 'Sepolia', detail: 'Record the price and emit PriceSubmitted' },
    { title: 'Next.js dashboard', detail: 'Show the job timeline and transaction receipt' },
  ],
  architecture: 'I return HTTP 202 only after Redis accepts the job. On a cache hit, the worker marks it as cached and skips the chain write. On a miss, it submits the price to OracleConsumer and waits for a successful receipt before caching the value for ten seconds. In the dashboard, confirmed means mined successfully, not finalised.',
  decisions: [
    { title: 'Share one Redis instance', detail: 'I replaced Kafka with Redis Streams to reduce idle hosting costs. The same instance holds queued requests, recent job histories and the short-lived price cache.' },
    { title: 'Save the transaction before broadcast', detail: 'I persist the signed transaction so an interrupted job can resume with the same hash. A single worker keeps signer nonces in order, at the cost of blocking later requests if a transaction stalls.' },
    { title: 'Keep history separate from worker status', detail: 'If the Go API is unreachable, I disable submissions and query Sepolia for the latest 30 PriceSubmitted events. If the RPC rejects the query, the dashboard reports that history is unavailable.' },
  ],
  security: 'I kept the signing key in the Go service and the API token out of the browser. Public visitors can read prices, but submissions require a password session. OracleConsumer accepts only authorised submitters, rejects empty pairs and non-positive prices, and lets the owner pause writes without blocking reads.',
  validation: 'All 57 Foundry tests passed in GitHub Actions: 55 for OracleConsumer and two for Counter. OracleConsumer.sol reached 100% coverage across lines, statements, branches and functions. Including scripts, overall line coverage was 83.87%. CI also ran Go vet and tests with Redis, type-checked and built the dashboard, and built the worker image.',
  outcome: 'I published a simulated BTC/USD price of $60,000 in Sepolia block 11,955,549. The transaction log records the price, timestamp and submitter, so anyone can check the update independently of the dashboard.',
  evidence: [
    { label: 'BTC/USD transaction', url: 'https://eth-sepolia.blockscout.com/tx/0x158164ac7a02ce4ea288ab756485c9aa20fe08a780b33770176545631c3d2895' },
    { label: 'Sepolia contract', url: 'https://sepolia.etherscan.io/address/0x5178A4Ed5A008feE6153c85815445C1d7d76c4d7' },
    { label: 'Foundry tests and coverage', url: 'https://github.com/0xMigzy/oracle-lab/actions/runs/49447058571/job/152210837443' },
    { label: 'Full CI run', url: 'https://github.com/0xMigzy/oracle-lab/actions/runs/49447058571' },
  ],
} satisfies Project;
