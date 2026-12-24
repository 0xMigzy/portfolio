import Image from 'next/image';
import { ArrowDown, Download, Mail, MapPin } from 'lucide-react';
import { profile, contact, experience } from '@/content/profile';
import { Brand, CompanyLogo } from './identity';

export function Hero() {
  return (
    <section id="home" className="hero wrap" aria-labelledby="name">
      <div className="hero-copy">
        <h1 id="name">{profile.name}<span>.</span></h1>
        <p className="headline">{profile.headline}</p>
        <p className="intro">{profile.introduction}</p>
        <div className="hero-meta flex flex-wrap items-center">
          <span className="inline-flex items-center gap-2"><CompanyLogo size={23} /><span>Currently at <strong>{experience.company}</strong></span></span>
          <span className="separator" />
          <span className="inline-flex items-center gap-1.5"><MapPin size={16} />{profile.location}</span>
        </div>
        <div className="hero-actions flex flex-wrap items-center gap-3">
          <a className="button primary" href="#projects">View my work <ArrowDown size={17} /></a>
          <a className="button" href="#contact"><Mail size={17} /> Contact</a>
          <span className="separator" />
          <a href={contact.github} className="icon-button" aria-label="GitHub" title="GitHub"><Brand name="github" size={21} /></a>
          {contact.linkedin && <a href={contact.linkedin} className="icon-button" aria-label="LinkedIn" title="LinkedIn"><Brand name="linkedin" size={19} /></a>}
          {contact.cv && <a href={contact.cv} download className="icon-button" aria-label="Download CV" title="Download CV"><Download /></a>}
        </div>
      </div>
      <div className="sculpture" aria-hidden="true">
        <i /><i /><i /><i />
        <picture>
          <source media="(max-width: 799px)" srcSet="/filament-small.avif" />
          <Image src="/filament-large.avif" alt="" fill unoptimized loading="eager" fetchPriority="high" className="object-contain" />
        </picture>
      </div>
    </section>
  );
}
