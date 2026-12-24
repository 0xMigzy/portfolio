export const profile = {
  name: 'Maxwell Igbokwe',
  title: 'Blockchain Engineer',
  location: 'London, United Kingdom',
  headline: 'Blockchain engineer for trading and DeFi products.',
  introduction: 'I build the screen, the transaction and the data behind it.',
  about: [
    'I’m a blockchain engineer based in London, currently working on a crypto trading platform at Decentral Hub. I build trading interfaces, blockchain integrations and the backend systems that support them.',
    'In my own projects, I’ve explored how to open both sides of a hedge together, trace a price through a job queue and measure liquidation risk from on-chain events.',
    'I’m interested in frontend and full-stack engineering roles across trading, DeFi, exchanges and fintech.',
  ],
};

export const contact: {
  github: string;
  x?: string;
  linkedin?: string;
  email?: string;
  cv?: string;
} = {
  github: 'https://github.com/0xMigzy',
  linkedin: 'https://www.linkedin.com/in/maxwell-igbokwe/',
  email: 'Maxwell.igbokwe@live.com',
};

export const experience = {
  company: 'Decentral Hub',
  role: profile.title,
  arrangement: 'Contract',
  start: 'October 2026',
  summary: 'I build trading interfaces for spot and perpetual futures on a crypto trading platform (unreleased, under NDA), from order tickets and live risk previews to position management, PnL and trade history.',
  contributions: [
    'Built React and TypeScript order tickets that update risk as traders change size and leverage. I managed state from the initial inputs through order review and the final result.',
    'Integrated trading APIs with spot and perpetual futures screens, including position controls and a per-token history of entries, exits and PnL.',
    'I own each ticket from investigation through peer review. I document technical decisions, agree the plan asynchronously, write tests first in Vitest and share screenshots of the finished UI.',
  ],
  tools: ['React', 'TypeScript', 'Vitest'],
};

export const otherWork = [
  { name: 'aave-flash-loan', description: 'Aave V3 flash loan and repayment on an Ethereum mainnet fork.' },
  { name: 'v3-fork-test', description: 'Minting concentrated liquidity in Uniswap V3’s USDC/WETH pool with Foundry.' },
];
