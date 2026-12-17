export const skills = [
  {
    name: 'Frontend engineering',
    tools: ['React', 'TypeScript', 'Redux', 'Tailwind CSS', 'Next.js'],
    summary: 'Reusable components, application state and API integration for responsive, accessible trading interfaces.',
  },
  {
    name: 'Blockchain engineering',
    tools: ['viem', 'wagmi', 'Solidity', 'Foundry', 'EVM', 'Solana', '@solana/kit'],
    summary: 'Contract reads and writes, wallet connections, transaction construction, simulation and signing, and on-chain indexing.',
  },
  {
    name: 'DeFi protocols',
    tools: ['Aave', 'Uniswap', 'Jupiter', 'Phoenix'],
    summary: 'Mainnet fork practice with Aave flash loans and Uniswap liquidity positions. Jupiter swaps and Phoenix perpetuals in FundFlow for delta-neutral hedging.',
    detail: 'Lending and borrowing, automated market makers, decentralised exchanges, funding rates and liquidations.',
  },
  {
    name: 'Backend and data',
    tools: ['Node.js', 'Go', 'Fastify', 'PostgreSQL', 'Redis', 'Envio HyperIndex', 'REST APIs'],
    summary: 'Indexing exchange events, processing data in background workers, managing job queues and building database-backed APIs.',
  },
  {
    name: 'Testing and infrastructure',
    tools: ['Foundry', 'Docker', 'Git', 'GitHub Actions', 'Vercel'],
    summary: 'Contract tests, fork tests, containerised workers, continuous integration and frontend deployments.',
  },
];

export const icons: Record<string, string> = {
  React: 'react', TypeScript: 'typescript', Redux: 'redux', 'Tailwind CSS': 'tailwindcss', 'Next.js': 'nextdotjs', Vitest: 'vitest',
  Solidity: 'solidity', EVM: 'ethereum', Solana: 'solana', Aave: 'aave', Uniswap: 'uni',
  'Node.js': 'nodedotjs', Go: 'go', Fastify: 'fastify', PostgreSQL: 'postgresql', Redis: 'redis',
  Docker: 'docker', Git: 'git', 'GitHub Actions': 'githubactions', Vercel: 'vercel',
};
