import { ArrowUpRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Project } from '../data/portfolio';
import { Button } from './Button';

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.18 }}
      className="group overflow-hidden rounded-[28px] border border-border bg-card shadow-glow backdrop-blur-xl"
    >
      <div className="border-b border-border p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full border border-pink-soft bg-pink-soft px-3 py-1 text-xs font-medium text-pink-deep">{project.category}</span>
          <span className="text-sm text-ink-muted">{project.year}</span>
        </div>
        <h3 className="mt-5 text-2xl font-semibold tracking-tight text-ink">{project.title}</h3>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">{project.summary}</p>
      </div>

      <div className="grid gap-5 p-6 sm:p-7">
        {/* <div className="grid gap-3 sm:grid-cols-3">
          {project.screenshots.slice(0, featured ? 3 : 2).map((shot) => (
            <div key={shot} className="rounded-2xl border border-border bg-paper-alt p-4 text-sm text-ink-soft">
              <div className="mb-6 h-20 rounded-xl border border-dashed border-border bg-paper/70" />
              <p>{shot}</p>
            </div>
          ))}
        </div> */}

        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, featured ? 4 : 3).map((tech) => (
            <span key={tech} className="rounded-full border border-border bg-paper-alt px-3 py-1 text-xs text-ink-soft">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <Button href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary" className="shadow-[0_10px_30px_rgba(232,160,196,0.2)]">
            Live Demo
            <ArrowUpRight className="h-4 w-4" />
          </Button>
          {/* <Button href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary">
            GitHub Repo
            <Github className="h-4 w-4" />
          </Button> */}
        </div>
      </div>
    </motion.article>
  );
}
