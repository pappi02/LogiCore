import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/site';
import { Photo } from './Photo';
import b from '../../styles/blocks.module.css';

export const ProjectCard: React.FC<{ project: Project; detailed?: boolean }> = ({ project, detailed = false }) => (
  <article className={b.projectCard}>
    <div className={b.projectMedia}>
      <Photo photo={project.photo} width={640} ratio="16 / 10" sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px" />
      <span className={b.status}>{project.status}</span>
    </div>
    <div className={b.projectBody}>
      <span className={b.projectSector}>{project.sector}</span>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      {detailed && (
        <ul className={b.checklist} style={{ gap: 8, fontSize: '0.9375rem' }}>
          {project.built.map((item) => (
            <li key={item}>
              <span aria-hidden="true" style={{ color: 'var(--brand-500)' }}>—</span>
              {item}
            </li>
          ))}
        </ul>
      )}
      <div className={b.chips}>
        {project.stack.map((tech) => (
          <span key={tech} className={b.chip}>
            {tech}
          </span>
        ))}
      </div>
      <a className={b.projectLink} href={project.url} target="_blank" rel="noopener noreferrer">
        Visit live site <ArrowUpRight size={16} />
      </a>
    </div>
  </article>
);
