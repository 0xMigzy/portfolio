import { perpguard } from './perpguard';
import { fundflow } from './fundflow';
import { oraclelab } from './oracle-lab';
import { autostack } from './autostack';
import type { Project, Screenshot } from './types';

export const projects: (Project & { images: Screenshot[] })[] = [
  {
    ...perpguard,
    images: [
      { src: 'perpguard', caption: 'Overview · All-time volume, open interest and exchange balance on Monad.' },
      { src: 'liquidations', caption: 'Liquidations · The full archive, filtered to all 5,130 forced exits.' },
      { src: 'risk', caption: 'Risk · No open positions remained at the final indexed block.' },
    ],
  },
  {
    ...fundflow,
    images: [
      { src: 'earn', caption: 'Earn · Sizing a SOL hedge against the funding history.' },
      { src: 'scan', caption: 'Scan · Comparing funding, net return and break-even time.' },
      { src: 'fundflow', caption: 'Overview · Cash and carry on Jupiter and Phoenix.' },
    ],
  },
  {
    ...oraclelab,
    images: [
      { src: 'oracle-lab', caption: 'Dashboard · The five-stage pipeline with the worker unavailable.' },
      { src: 'receipt', caption: 'Blockscout · A successful submitPrice transaction on Ethereum Sepolia.' },
    ],
  },
  {
    ...autostack,
    images: [
      { src: 'autostack', caption: 'Telegram plan, Mini App demo and Tangem swap review. The Mini App uses simulated balances.' },
      { src: 'confirmation', caption: 'Tangem receipt and Telegram confirmation after signing the swap.' },
    ],
  },
];
