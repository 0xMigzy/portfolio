import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const config = { runtime: 'nodejs', unstable_runtimeJS: false };

export default function NotFound() {
  return (
    <div className="wrap not-found">
      <span className="index">404</span>
      <h1>Page not found<span>.</span></h1>
      <Link href="/" className="button primary"><ArrowLeft size={17} />Back home</Link>
    </div>
  );
}
