import type { Project } from './types';

export const autostack = {
  slug: 'autostack',
  name: 'AutoStack',
  subtitle: 'Recurring crypto buys from a Tangem wallet',
  status: 'Open source',
  date: '2026',
  repo: 'https://github.com/0xMigzy/autostackbot',
  live: 'https://0xmigzy.github.io/autostackbot/',
  demo: 'https://youtube.com/shorts/AcDrbXn_oiw',
  metric: '82 automated tests',
  stack: ['Node.js', 'Tangem MCP', 'Telegram Bot API', 'CoinGecko', 'JavaScript', 'grammY', 'React', 'TypeScript', 'GitHub Actions'],
  problem: 'I wanted to buy crypto regularly without giving a bot permission to spend from my wallet.',
  built: 'I built a Telegram bot that prepares scheduled swaps for me to sign with my Tangem card.',
  overview: 'In the video, I set up a plan to spend 10 USDC on HYPE every day. I wanted to enter those details once, then review each swap before any money moved. I used Tangem MCP to connect my self-hosted Node.js bot to my wallet and kept signing in the Tangem app.',
  flow: [
    { title: 'Connect the wallet', detail: 'Scan the login QR code in the Tangem app' },
    { title: 'Set a Telegram plan', detail: 'Use CoinGecko prices to plan recurring buys' },
    { title: 'Prepare the swap', detail: 'Compare Tangem MCP quotes when the buy is due' },
    { title: 'Sign in Tangem', detail: 'Open the Telegram link and tap the card' },
    { title: 'Track the result', detail: 'Update history and streaks on confirmation' },
  ],
  architecture: 'In Telegram, the wallet owner chooses a coin, USDC amount, schedule and goal. The first buy can be immediate or scheduled. I run the scheduler alongside the bot, so plans only run while the process is online. When a buy is due, the bot asks Tangem to prepare the swap, sends an approval link in Telegram and polls Tangem for the result. A pending buy blocks the next request for that plan.',
  decisions: [
    {
      title: 'Separate market prices from swap quotes',
      detail: 'I batch and cache CoinGecko prices for market views and goal estimates. For a real buy, I compare the amounts Tangem providers quote for the chosen pair and select the route offering the most of the target coin.',
    },
    {
      title: 'Count an immediate buy towards the schedule',
      detail: 'Starting a daily plan at 08:55 with “Buy now” should not trigger another request at 09:00. I record the period covered by the first request and resume scheduling in the next one.',
    },
    {
      title: 'Make the plan easy to try without a wallet',
      detail: 'I built a separate React and TypeScript Mini App for Telegram and the browser. It can fetch CoinGecko prices, but the wallet and purchases are simulated. Plans stay in browser storage and never reach the bot.',
    },
  ],
  security: 'I restrict bot controls to the configured Telegram user ID and use the connected wallet’s own receiving address. The bot never holds signing keys. If a request fails during creation, I pause the plan rather than retrying a swap that might already be waiting in Tangem.',
  validation: 'I wrote 82 automated tests covering cases such as daylight saving changes, late approvals, duplicate buys, invalid approval links and CoinGecko rate limits. GitHub Actions runs the bot tests on Node.js 22 and 24. A separate workflow lints, type-checks and builds the Mini App before publishing it to GitHub Pages.',
  outcome: 'I recorded a real swap from start to finish. I authorised 10 USDC with my card, received 0.1482 HYPE in Tangem and saw the first day of my streak in Telegram. I released the bot and Mini App under the MIT licence.',
  evidence: [
    { label: 'Tangem swap receipt', url: 'https://github.com/0xMigzy/autostackbot/blob/main/docs/media/06-swapped.png' },
    { label: 'Telegram confirmation', url: 'https://github.com/0xMigzy/autostackbot/blob/main/docs/media/07-done.png' },
    { label: 'Bot test suite', url: 'https://github.com/0xMigzy/autostackbot/tree/main/test' },
    { label: 'GitHub Actions', url: 'https://github.com/0xMigzy/autostackbot/actions/workflows/ci.yml' },
  ],
} satisfies Project;
