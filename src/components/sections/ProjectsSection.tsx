import React, { useState } from "react";
import { AnimatePresence, m, type Transition } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronDown, ExternalLink, FolderKanban } from "lucide-react";

import { projects } from "../../constants";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { styles } from "../../constants/styles";
import type { TProject } from "../../types";
import { GithubIcon } from "../atoms/Icons";
import ProjectModal from "../modals/ProjectModal";

/** Top projects shown by default (entries stay ordered flagship → compact builds). */
const INITIAL_VISIBLE_COUNT = 6;

const expandTransition: Transition = {
  height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  opacity: { duration: 0.25, ease: "easeOut" },
};

const ProjectCard: React.FC<{
  project: TProject;
  onOpen: () => void;
}> = ({ project, onOpen }) => {
  const { name, description, tags, image, websiteLink, githubLink } = project;

  return (
    <div
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden transition-all duration-300 hover:border-amber-400/30 hover:shadow-gold-glow cursor-pointer"
      onClick={onOpen}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${name}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <div>
        {/* Compact image container */}
        <div className="relative h-[140px] sm:h-[150px] w-full overflow-hidden bg-slate-950">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent" />

          {/* Quick action links on hover */}
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} source code`}
                onClick={(e) => e.stopPropagation()}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-slate-400 hover:text-white transition-all"
              >
                <GithubIcon size={12} />
              </a>
            )}
            {websiteLink && (
              <a
                href={websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} live demo`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 rounded-md bg-amber-500 hover:bg-amber-400 px-2.5 py-1 text-[11px] font-semibold text-slate-950 transition-all"
              >
                <span>Live</span>
                <ExternalLink size={10} />
              </a>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="p-4">
          <h3 className="text-sm sm:text-[15px] font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
            {name}
          </h3>
          <p className="text-slate-300/75 mt-1.5 text-xs leading-relaxed font-light line-clamp-2">
            {description}
          </p>
        </div>
      </div>

      {/* Tags footer */}
      <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {tags.slice(0, 2).map((tag) => (
            <span key={tag.name} className={`text-[10px] font-mono ${tag.color}`}>
              #{tag.name}
            </span>
          ))}
          {tags.length > 2 && (
            <span className="text-[10px] font-mono text-slate-500">+{tags.length - 2}</span>
          )}
        </div>
        <span className="text-[10px] font-mono text-slate-500 group-hover:text-amber-400/70 transition-colors">
          Details →
        </span>
      </div>
    </div>
  );
};

const FEATURED_BADGE_STYLES = {
  rose: {
    pill: "border-rose-400/40 text-rose-300",
    dot: "bg-rose-400",
  },
  cyan: {
    pill: "border-cyan-400/40 text-cyan-300",
    dot: "bg-cyan-400",
  },
  amber: {
    pill: "border-amber-400/40 text-amber-300",
    dot: "bg-amber-400",
  },
  emerald: {
    pill: "border-emerald-400/40 text-emerald-300",
    dot: "bg-emerald-400",
  },
  blue: {
    pill: "border-blue-400/40 text-blue-300",
    dot: "bg-blue-400",
  },
} as const;

const FeaturedProjectCard: React.FC<{
  project: TProject;
  onOpen: () => void;
}> = ({ project, onOpen }) => {
  const { name, description, tags, image, eyebrow, badges, featuredLabel, highlights, githubLink, websiteLink } = project;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`View details for ${name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative mt-8 grid cursor-pointer grid-cols-1 overflow-hidden rounded-2xl border border-amber-400/25 bg-slate-900/70 transition-all duration-300 hover:border-amber-400/50 hover:shadow-gold-glow lg:grid-cols-[1.08fr_1fr]"
    >
      {/* Cover art */}
      <div className="relative min-h-[220px] overflow-hidden bg-slate-950 sm:min-h-[280px] lg:min-h-[380px]">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-slate-950/30 lg:bg-gradient-to-r lg:from-slate-950/10 lg:via-transparent lg:to-slate-900/95" />

        {badges && badges.length > 0 && (
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            {badges.map((badge) => {
              const tone = FEATURED_BADGE_STYLES[badge.color];
              return (
                <span
                  key={badge.label}
                  className={`inline-flex items-center gap-1.5 rounded-full border bg-slate-950/75 px-2.5 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider backdrop-blur-md ${tone.pill}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} /> {badge.label}
                </span>
              );
            })}
          </div>
        )}

        <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-slate-950/75 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> {featuredLabel || "Flagship Case Study"}
        </span>

        {/* Quick action links (only when links exist) */}
        {(githubLink || websiteLink) && (
          <div className="absolute bottom-4 right-4 flex items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {githubLink && (
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} source code`}
                onClick={(e) => e.stopPropagation()}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700 bg-slate-900/90 text-slate-300 transition-all hover:border-slate-400 hover:text-white"
              >
                <GithubIcon size={13} />
              </a>
            )}
            {websiteLink && (
              <a
                href={websiteLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} live demo`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 rounded-md bg-amber-500 px-2.5 py-1 text-[11px] font-semibold text-slate-950 transition-all hover:bg-amber-400"
              >
                <span>Live</span>
                <ExternalLink size={10} />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Briefing */}
      <div className="flex flex-col justify-between p-6 sm:p-7 lg:p-8">
        <div>
          {eyebrow && (
            <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-amber-400">
              {eyebrow}
            </p>
          )}
          <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-amber-300 sm:text-2xl">
            {name}
          </h3>
          <p className="mt-3 text-sm font-light leading-relaxed text-slate-300/85">{description}</p>

          {highlights && highlights.length > 0 && (
            <ul className="mt-4 space-y-2">
              {highlights.slice(0, 3).map((highlight, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs font-light leading-relaxed text-slate-300/85"
                >
                  <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0 text-amber-400" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          <div className="flex flex-wrap gap-x-2.5 gap-y-1">
            {tags.map((tag) => (
              <span key={tag.name} className={`text-[11px] font-mono ${tag.color}`}>
                #{tag.name}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-amber-300 transition-colors group-hover:text-amber-200">
            Open mission briefing
            <ArrowRight
              size={13}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState<TProject | null>(null);
  const [showAll, setShowAll] = useState(false);

  const totalCount = projects.length;
  const primaryProjects = projects.slice(0, INITIAL_VISIBLE_COUNT);
  const extraProjects = projects.slice(INITIAL_VISIBLE_COUNT);
  const primaryCount = primaryProjects.length;
  const hasExtraProjects = extraProjects.length > 0;
  const isExpanded = showAll && hasExtraProjects;

  const primaryFeaturedProjects = primaryProjects.filter((project) => project.featured);
  const primaryRegularProjects = primaryProjects.filter((project) => !project.featured);
  const extraFeaturedProjects = extraProjects.filter((project) => project.featured);
  const extraRegularProjects = extraProjects.filter((project) => !project.featured);

  const countDetail = !hasExtraProjects
    ? `all ${totalCount} shown`
    : isExpanded
      ? `showing all ${totalCount}`
      : `top ${primaryCount} shown`;

  return (
    <>
      <section id="work" className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}>
        <span className="hash-span">&nbsp;</span>

        <Header useMotion={false} {...config.sections.works} />
        <p className="text-slate-300/80 mt-2 max-w-2xl text-sm leading-relaxed font-light">
          {config.sections.works.content}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-mono text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/60 px-2.5 py-1">
            <FolderKanban size={12} className="text-amber-400" />
            {totalCount} projects
            <span className="text-slate-600" aria-hidden="true">
              &middot;
            </span>
            <span
              className={isExpanded || !hasExtraProjects ? "text-emerald-300" : "text-amber-300/90"}
            >
              {countDetail}
            </span>
          </span>
          <span className="text-slate-500">
            Flagship briefings first &middot; click any project for details &amp; links
          </span>
        </div>

        <div id="projects-grid">
          {/* Flagship case studies */}
          {primaryFeaturedProjects.map((project) => (
            <FeaturedProjectCard
              key={project.name}
              project={project}
              onOpen={() => setSelectedProject(project)}
            />
          ))}

          {/* Compact responsive grid */}
          {primaryRegularProjects.length > 0 && (
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {primaryRegularProjects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  onOpen={() => setSelectedProject(project)}
                />
              ))}
            </div>
          )}

          <AnimatePresence initial={false}>
            {isExpanded && hasExtraProjects && (
              <m.div
                key="extra-projects"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={expandTransition}
                className="overflow-hidden"
              >
                {extraFeaturedProjects.map((project) => (
                  <FeaturedProjectCard
                    key={project.name}
                    project={project}
                    onOpen={() => setSelectedProject(project)}
                  />
                ))}
                {extraRegularProjects.length > 0 && (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 ${
                      extraFeaturedProjects.length > 0 ? "mt-5" : "pt-4 sm:pt-5"
                    }`}
                  >
                    {extraRegularProjects.map((project) => (
                      <ProjectCard
                        key={project.name}
                        project={project}
                        onOpen={() => setSelectedProject(project)}
                      />
                    ))}
                  </div>
                )}
              </m.div>
            )}
          </AnimatePresence>
        </div>

        {hasExtraProjects && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-controls="projects-grid"
              className="group inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-slate-900/70 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-300 transition-all duration-300 hover:border-amber-400/60 hover:bg-slate-900 hover:text-amber-200 hover:shadow-gold-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={`flex-shrink-0 transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : "group-hover:translate-y-0.5"
                }`}
              />
              {isExpanded ? `Show top ${primaryCount} only` : "Show all"}
            </button>
          </div>
        )}
      </section>

      {/* Modal portal with proper AnimatePresence exit animations */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            key={selectedProject.name}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSection;
