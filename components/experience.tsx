import { ChevronDown } from 'lucide-react';
import { experience as job } from '@/content/profile';
import { Penguin, Tools } from './identity';

export function Experience() {
  return (
    <section id="experience" className="wrap section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">Experience</h2>
      <article className="job">
        <Penguin size={54} />
        <div className="job-title">
          <h3>{job.company} <span>·</span> {job.product}</h3>
          <p>{job.role} <span>·</span> {job.arrangement}</p>
        </div>
        <div className="dates"><time dateTime="2026-10">{job.start}</time> <span>—</span> <span className="present">Present</span></div>
        <div className="job-body">
          <p>{job.summary}</p>
          <div className="job-bottom flex flex-wrap items-center justify-between gap-4">
            <Tools tools={job.tools} />
            <details className="job-details">
              <summary><span className="closed">View details</span><span className="opened">Hide details</span><ChevronDown size={16} /></summary>
              <ul>{job.contributions.map(line => <li key={line}>{line}</li>)}</ul>
            </details>
          </div>
        </div>
      </article>
    </section>
  );
}
