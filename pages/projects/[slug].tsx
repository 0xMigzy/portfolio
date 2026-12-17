import type { GetStaticProps, InferGetStaticPropsType } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChartNoAxesColumn } from 'lucide-react';
import { Gallery } from '@/components/gallery';
import { ProjectLinks, Stack } from '@/components/projects';
import { projects } from '@/content/projects';

export const config = { runtime: 'nodejs', unstable_runtimeJS: false };

export function getStaticPaths() {
  return {
    paths: projects.map(({ slug }) => ({ params: { slug } })),
    fallback: false,
  };
}

export const getStaticProps = (async ({ params }) => {
  const index = projects.findIndex(project => project.slug === params?.slug);
  if (index === -1) return { notFound: true };
  return { props: { index } };
}) satisfies GetStaticProps<{ index: number }>;

export default function CaseStudy({ index }: InferGetStaticPropsType<typeof getStaticProps>) {
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="wrap case">
      <Link prefetch={false} className="back-link" href="/#projects"><ArrowLeft size={16} />Selected projects</Link>
      <header className="case-heading">
        <div className="case-meta flex flex-wrap gap-x-5 gap-y-2">
          <span className="index">0{index + 1} / 04</span><span>{project.status}</span>
          {project.role && <span>{project.role}</span>}{project.date && <span>{project.date}</span>}
        </div>
        <h1>{project.name}</h1>
        <p className="headline">{project.subtitle}.</p>
        <ProjectLinks project={project} detail />
      </header>
      <Gallery images={project.images} />
      <div className="case-body">
        <section><h2>The problem</h2><p>{project.problem}</p><p>{project.overview}</p></section>
        <section>
          <h2>Architecture</h2>
          <p>{project.architecture}</p>
          <ol className="flow" aria-label="System flow">
            {project.flow.map((step, i) => (
              <li key={step.title}>
                <span className="index">0{i + 1}</span><strong>{step.title}</strong><span>{step.detail}</span>
                {i !== project.flow.length - 1 && <ArrowRight size={17} />}
              </li>
            ))}
          </ol>
          <Stack tools={project.stack} />
        </section>
        <section><h2>Engineering decisions</h2>
          {project.decisions.map(decision => <div key={decision.title}><h3>{decision.title}</h3><p>{decision.detail}</p></div>)}
        </section>
        <section><h2>Security and failure modes</h2><p>{project.security}</p></section>
        <section><h2>Testing and validation</h2><p>{project.validation}</p></section>
        <section>
          <h2>Results</h2><strong className="metric flex items-center gap-2"><ChartNoAxesColumn />{project.metric}</strong>
          <p>{project.outcome}</p>
          <div className="evidence flex flex-wrap gap-x-6 gap-y-3">
            {project.evidence?.map(link => <a key={link.url} href={link.url}>{link.label}<ArrowUpRight size={15} /></a>)}
          </div>
        </section>
      </div>
      <Link prefetch={false} className="next-case flex items-center justify-between" href={`/projects/${next.slug}`}>Next project <span className="inline-flex items-center gap-3">{next.name} <ArrowRight /></span></Link>
    </article>
  );
}
