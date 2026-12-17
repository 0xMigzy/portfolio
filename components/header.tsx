import Link from 'next/link';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { contact, profile } from '@/content/profile';
import { Brand, Mark } from './identity';

const sections = ['Home', 'Experience', 'Projects', 'About', 'Contact'];

export function Header({ current }: { current?: 'Home' | 'Projects' }) {
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link prefetch={false} href="/#home" aria-label={`${profile.name} home`}><Mark /></Link>
        <div className="header-actions flex items-center">
          <a href={contact.github} className="github-link inline-flex items-center gap-2" aria-label="GitHub profile">
            <Brand name="github" size={19} /><span className="hidden sm:inline">GitHub</span><ArrowUpRight size={14} className="hidden sm:block" />
          </a>
          <span className="separator" />
          <button id="theme" className="icon-button" aria-label="Toggle colour theme" title="Switch colour theme">
            <Sun className="dark-only" /><Moon className="light-only" />
          </button>
          <button className="menu-button icon-button" aria-label="Open navigation" aria-controls="nav" aria-expanded="false">
            <Menu /><X />
          </button>
        </div>
        <nav id="nav" aria-label="Primary">
          {sections.map(label => (
            <Link key={label} prefetch={false} href={`/#${label.toLowerCase()}`} aria-current={current === label ? 'location' : undefined}>{label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
