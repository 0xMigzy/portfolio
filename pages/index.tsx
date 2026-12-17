import { ArrowUpRight, Download, Mail } from 'lucide-react';
import { Hero } from '@/components/hero';
import { Experience } from '@/components/experience';
import { Projects } from '@/components/projects';
import { Brand, Tools } from '@/components/identity';
import { profile, contact } from '@/content/profile';
import { skills } from '@/content/skills';

export const config = { runtime: 'nodejs', unstable_runtimeJS: false };

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Projects />
      <section id="expertise" className="wrap section" aria-labelledby="skills-title">
        <h2 id="skills-title" className="section-title">Technical expertise</h2>
        {skills.map(group => (
          <div key={group.name} className="skill-row">
            <h3>{group.name}</h3>
            <div>
              <Tools tools={group.tools} />
              <p>{group.summary} {group.detail}</p>
            </div>
          </div>
        ))}
      </section>
      <section id="about" className="wrap section about" aria-labelledby="about-title">
        <h2 id="about-title" className="section-title">About me</h2>
        <div>{profile.about.map(text => <p key={text}>{text}</p>)}</div>
      </section>
      <section id="contact" className="wrap section contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let’s build something<span>.</span></h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          {contact.email && <a className="button primary" href={`mailto:${contact.email}`}><Mail size={17} />{contact.email}</a>}
          {contact.linkedin && <a href={contact.linkedin}><Brand name="linkedin" />LinkedIn <ArrowUpRight /></a>}
          <a href={contact.github}><Brand name="github" />GitHub <ArrowUpRight /></a>
          {contact.x && <a href={contact.x}><Brand name="x" size={15} />X <ArrowUpRight /></a>}
          {contact.cv && <a href={contact.cv} download><Download />Download CV</a>}
        </div>
      </section>
    </>
  );
}
