import type { Project } from './types';

export const perpguard = {
  slug: 'perpguard',
  name: 'PerpGuard',
  subtitle: 'Liquidation analytics and risk infrastructure for Perpl on Monad',
  status: 'Archived analytics',
  role: 'Founder & Developer',
  date: 'Sep – Dec 2026',
  repo: 'https://github.com/0xMigzy/PerpGuard',
  live: 'https://perpguard.app/',
  demo: 'https://youtu.be/X9tJaqs48_Q',
  metric: '113M+ on-chain events indexed',
  stack: ['TypeScript', 'Envio HyperIndex', 'PostgreSQL', 'viem', 'Next.js', 'React', 'Tailwind CSS', 'Recharts', 'Vercel'],
  problem: 'Perpl could liquidate a position while the trader had enough spare cash to keep it open.',
  built: 'I indexed Perpl’s trading history to measure how often that happened and model exposure to price shocks.',
  overview: 'I built PerpGuard for the Monad Metropolis hackathon. Perpl kept each position’s collateral separate from the rest of the account. To find out whether a trader could have topped up a position, I needed two numbers at the instant it closed: the position’s margin shortfall and the account’s available balance.',
  flow: [
    { title: 'Monad mainnet', detail: 'Exchange logs from deployment block 54,773,010' },
    { title: 'Envio HyperIndex', detail: 'Replay fills, funding and collateral changes' },
    { title: 'PostgreSQL', detail: 'Store positions, forced exits and daily totals' },
    { title: 'Snapshot export', detail: 'Join analytics with same-block contract reads' },
    { title: 'Next.js archive', detail: 'Serve static charts and 5,769 account profiles' },
  ],
  architecture: 'I used the same index for two different questions. For past liquidations I reconstructed the account just before each exit. For stress tests I repriced open positions at a single block. When Perpl ended trading on 17 December 2026, I published a static snapshot so market charts, trader P&L and liquidation histories would remain available without a running database or Perpl’s API.',
  decisions: [
    {
      title: 'Keep funding visible alongside PnL',
      detail: 'A profitable trade can still lose money after funding and fees. I built market funding-rate heatmaps and individual trader profiles that show the difference between realised trading PnL and the net result.',
    },
    {
      title: 'Use the mark at the moment of exit',
      detail: 'At the mark price when each exit occurred, I calculated the top-up needed to reach maintenance margin. I counted a case only if the shortfall was positive and the account’s free AUSD covered it. I counted events rather than adding up balances, since the same cash could appear in several exits.',
    },
    {
      title: 'Separate exposure from execution',
      detail: 'I moved the mark from −50% to +50% in half-percentage-point steps, keeping falls and rises separate. Each step shows which positions would breach maintenance. It cannot predict the price path, slippage or how much the order book could absorb.',
    },
  ],
  security: 'I tested an earlier Telegram margin bot on Monad mainnet with my own funds. Perpl sometimes reported a failed top-up even when the collateral arrived. I compared the position’s margin before and after each request rather than retrying on a failure message and risking a duplicate transfer. The archive cannot trade.',
  validation: 'In October I compared indexed records with raw Monad logs across 14 samples of 1,000 blocks each. Every record compared matched. I also tested the margin calculation against a real mainnet liquidation and checked that equivalent price moves affected longs and shorts in opposite directions.',
  outcome: 'Across 113,881,776 indexed events through 17 December 2026, I found enough free AUSD to cover the shortfall in 3,196 of 5,130 forced exits (62.3%). The archive’s liquidation total includes 4,983 liquidations, 134 unwinds and 13 deleveraging events. A timely top-up could have kept a position open at that mark. It would not have reversed the loss or guaranteed survival at the next price.',
  evidence: [
    { label: 'Data & methodology', url: 'https://perpguard.app/status' },
    { label: 'Final index snapshot', url: 'https://perpguard.app/data/meta.json' },
    { label: 'All-time figures', url: 'https://perpguard.app/data/all/metrics.json' },
    { label: 'Forced exit records', url: 'https://perpguard.app/data/all/liquidations.json' },
    { label: 'Chain log comparison', url: 'https://github.com/0xMigzy/PerpGuard/blob/main/docs/verification/logs-2026-10-03.json' },
  ],
} satisfies Project;
