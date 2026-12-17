import type { Project } from './types';

export const fundflow = {
  slug: 'fundflow',
  name: 'FundFlow',
  subtitle: 'Atomic delta-neutral hedging on Solana',
  status: 'Hackathon project',
  date: 'December 2026',
  repo: 'https://github.com/0xMigzy/FundFlow',
  live: 'https://fundflow-sol.vercel.app',
  demo: 'https://youtu.be/PFnNg9HQ238',
  metric: '2 legs, 1 transaction',
  stack: ['TypeScript', '@solana/kit', 'Jupiter', 'Phoenix', 'React', 'Next.js', 'Tailwind CSS', 'CoinGecko API', 'Turso'],
  problem: 'If a spot purchase succeeds but the short fails, the trader is left exposed to price moves.',
  built: 'I combined a Jupiter spot purchase and a Phoenix perpetual short in one wallet-signed transaction.',
  overview: 'I built FundFlow in about a week for Long Tail, the CoinGecko API hackathon on Solana. When funding is positive, traders holding a perpetual short get paid. Buying the same asset offsets most of the short’s price exposure. I wanted traders to see whether funding could cover the cost of both trades, then open them together.',
  flow: [
    { title: 'Scan funding', detail: 'Normalise venue rates to an hourly rate' },
    { title: 'Size the hedge', detail: 'Match a Jupiter quote to whole Phoenix lots' },
    { title: 'Build one v0 message', detail: 'Spot buy → margin top-up if needed → short' },
    { title: 'Simulate and sign', detail: 'Rebuild and recheck before wallet approval' },
    { title: 'Track both legs', detail: 'Reconcile spot, fills, fees and funding' },
  ],
  architecture: 'Scan combines rates from four Solana venues with CoinGecko data for 30 others. Cross-venue perpetual spreads are view-only. For cash and carry, Earn takes swap instructions from Jupiter’s /build endpoint and margin and order instructions from the Phoenix Rise SDK (@ellipsis-labs/rise). I used @solana/kit to compile them into one transaction. Portfolio reverses the order on exit: buy back the short reduce-only, withdraw margin, then sell the spot tokens.',
  decisions: [
    {
      title: 'Rank by capital committed',
      detail: 'Funding APR applies only to the short. I show a seven-day example that subtracts round-trip costs and divides the remainder by the cost of the spot tokens plus USDC margin.',
    },
    {
      title: 'Size the short first',
      detail: 'Phoenix trades in whole lots. I round down at the mark price, quote the matching spot purchase and reject quotes more than 2% off the short quantity. The short must fill in full within 1% of the mark.',
    },
    {
      title: 'Leave room for wallet checks',
      detail: 'I put shared Phoenix accounts in an address lookup table and used Jupiter’s route tables alongside it. If the transaction exceeds 1,100 bytes, I request routes with fewer accounts rather than split the hedge across signatures.',
    },
  ],
  security: 'The wallet is the only signer. I simulate the preview, then rebuild and simulate again before opening the wallet. A failed check stops the prompt. If either leg fails on-chain, both roll back, though the network fee can still apply. Funding can reverse and the short can still be liquidated.',
  validation: 'I used recorded Jupiter, Phoenix and Solana responses in Vitest to check transaction size, signer count and partial-fill failures. I also tested slow signatures and uncertain submissions: the app checks the original signature on-chain before allowing a retry.',
  outcome: 'On 14 December 2026, I bought 0.1702 SOL on Jupiter and shorted 0.17 SOL on Phoenix in one Solana mainnet transaction. I closed both legs in a second transaction. Each needed one signature.',
  evidence: [
    { label: 'Mainnet open', url: 'https://explorer.solana.com/tx/4i69BC4H2ZY42MMW19MeKDXCfiEELsonefC7sEmXY1m8z9tEdiMKoQKWPaxHYBz64s8DiYFGo23raVc3qHWQh5WL' },
    { label: 'Mainnet close', url: 'https://explorer.solana.com/tx/61cmZjgymdT5WvGFtvaTEduKfp5DMpAzMh3gaQGFnpRxusfP3MpHc2bsphfqNGFgwtqvQGCxhksH1Bo7TJF4pqHY' },
    { label: 'Data and methodology', url: 'https://fundflow-sol.vercel.app/methodology' },
    { label: 'Long Tail hackathon', url: 'https://superteam.fun/earn/hackathon/long-tail' },
  ],
} satisfies Project;
