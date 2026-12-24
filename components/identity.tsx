import Image from 'next/image';
import { icons } from '@/content/skills';

export function Mark() {
  return (
    <svg width="43" height="30" viewBox="0 0 49 30" aria-hidden="true" fill="currentColor">
      <path d="M0 28 9 2h7l3 14L31 2h7l-9 26h-7l5.1-14.6-11 12.2-3.4-12.2L7 28Zm33 0 9-26h7l-9 26Z" />
    </svg>
  );
}

export function Brand({ name, size = 18 }: { name: string; size?: number }) {
  return <span aria-hidden="true" className="brand" style={{ width: size, height: size, maskImage: `url(/icons/${name}.svg)` }} />;
}

export function CompanyLogo({ size }: { size: number }) {
  return <Image alt="Decentral Hub logo" src="/logos/decentral-hub.png" width={size} height={size} loading="eager" unoptimized className="company-logo" />;
}

export function Tools({ tools }: { tools: string[] }) {
  return (
    <ul className="tools flex flex-wrap items-center">
      {tools.map(tool => <li key={tool} className="inline-flex items-center gap-2">
        {icons[tool] && <Image src={`/icons/${icons[tool]}.svg`} alt="" width={17} height={17} loading="lazy" fetchPriority="low" className={`tech ${icons[tool]}`} />}
        {tool}
      </li>)}
    </ul>
  );
}
