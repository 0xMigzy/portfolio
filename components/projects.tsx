import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChartNoAxesColumn, GitFork, Globe, Play } from 'lucide-react';
import { contact, otherWork } from '@/content/profile';
import { projects } from '@/content/projects';
import type { Project } from '@/content/types';
import { Brand } from './identity';

export function ProjectLinks({ project, detail = false }: { project: Project; detail?: boolean }) {
  return (
    <div className="project-links flex flex-wrap items-center">
      {!detail && <Link prefetch={false} className="study-link" aria-label={`${project.name} case study`} href={`/projects/${project.slug}`}>Case study <ArrowRight /></Link>}
      {project.live && <a href={project.live}><Globe />{project.slug === 'autostack' ? 'Mini App' : 'Live site'}<ArrowUpRight /></a>}
      <a href={project.repo}><Brand name="github" size={16} />GitHub<ArrowUpRight /></a>
      {detail && project.demo && <a href={project.demo}><Play />Watch demo<ArrowUpRight /></a>}
    </div>
  );
}

export function Stack({ tools }: { tools: string[] }) {
  return <ul className="stack flex flex-wrap gap-1.5">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>;
}

export function Projects() {
  return (
    <section className="section wrap" id="projects" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">Selected projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <article className="project flex flex-col" key={project.slug}>
            <Link prefetch={false} className="project-image" href={`/projects/${project.slug}`} aria-label={`Explore ${project.name}`}>
              <Image src={`/work/${project.images[0].src}.webp`} alt={project.images[0].caption}
                width={1800} height={1125} loading="lazy" fetchPriority="low"
                sizes="(min-width: 1259px) 546px, (min-width: 768px) calc(44.5vw - 14px), calc(89vw - 2px)" />
            </Link>
            <div className="project-body flex flex-1 flex-col">
              <div className="project-name flex items-center gap-3">
                <span className="index">0{index + 1}</span><h3>{project.name}</h3>
                <span className="status ml-auto">{project.status}</span>
              </div>
              <p>{project.problem} {project.built}</p>
              <strong className="metric flex items-center gap-2"><ChartNoAxesColumn size={19} />{project.metric}</strong>
              <Stack tools={project.stack.slice(0, 4)} />
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
      <h3 className="other-heading">Other work</h3>
      {otherWork.map(repo => (
        <a className="repository" href={`${contact.github}/${repo.name}`} key={repo.name}>
          <GitFork size={18} /><strong>{repo.name}</strong><span>{repo.description}</span><ArrowUpRight size={17} />
        </a>
      ))}
    </section>
  );
}
