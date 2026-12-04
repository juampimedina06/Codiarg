import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Project, REAL_PROJECTS } from '../data/projectsData';
import { AppleCardItem, AppleCardsCarousel } from './ui/AppleCardsCarousel';
import { SafariMockup } from './ui/SafariMockup';

interface AgencyProjectsShowcaseProps {
  onOpenCaseStudy: (project: Project) => void;
  onConsult: (type: string) => void;
}

const ProjectModalContent: React.FC<{
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
  onConsult: (type: string) => void;
}> = ({ project, onOpenCaseStudy, onConsult }) => {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const currentImg = project.gallery[activeImgIdx] || {
    url: project.coverImage,
    title: project.title,
    caption: project.subtitle,
  };

  return (
    <div className="space-y-7">
      <p className="text-base sm:text-lg text-[#E0F2FE]/85 leading-relaxed">
        {project.shortDescription}
      </p>

      {/* Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {project.metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border border-white/15 bg-[#041428]/90 p-4"
          >
            <div className="font-display text-2xl font-bold text-[#58CC02]">
              {metric.value}
            </div>
            <div className="mt-1 text-xs text-[#BAE6FD]/80">{metric.label}</div>
          </div>
        ))}
      </div>

      {/* Safari Preview + Gallery Switcher */}
      <div className="space-y-3">
        <SafariMockup
          url={`${project.id}.com`}
          imageSrc={currentImg.url}
          alt={currentImg.title}
        />

        {project.gallery.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {project.gallery.slice(0, 6).map((item, idx) => (
              <button
                key={item.url}
                type="button"
                onClick={() => setActiveImgIdx(idx)}
                className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-xl border transition-all ${
                  idx === activeImgIdx
                    ? 'border-[#58CC02] ring-2 ring-[#58CC02]/40'
                    : 'border-white/15 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-full w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Key Features */}
      <div className="rounded-2xl border border-white/15 bg-[#041428]/70 p-5 sm:p-6 space-y-3">
        <div className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#BAE6FD]">
          Qué resolvimos
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {project.keyFeatures.slice(0, 4).map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm text-white/90"
            >
              <CheckCircle2 className="h-4 w-4 text-[#58CC02] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] hover:bg-white/15 px-5 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
        >
          <span>Ver caso de estudio completo</span>
          <ArrowUpRight className="h-4 w-4 text-[#BAE6FD]" />
        </button>

        <button
          type="button"
          onClick={() => onConsult(project.consultType)}
          className="inline-flex items-center gap-2 rounded-full bg-[#58CC02] hover:bg-[#6ae014] px-6 py-3 text-xs sm:text-sm font-bold text-[#061B33] transition-colors shadow-[0_0_25px_rgba(88,204,2,0.4)]"
        >
          <Sparkles className="h-4 w-4" />
          <span>Quiero algo así para mi negocio</span>
        </button>
      </div>
    </div>
  );
};

export const AgencyProjectsShowcase: React.FC<AgencyProjectsShowcaseProps> = ({
  onOpenCaseStudy,
  onConsult,
}) => {
  const carouselItems: AppleCardItem[] = REAL_PROJECTS.map((proj) => ({
    id: proj.id,
    category: `/${proj.number} • ${proj.category}`,
    title: proj.title,
    subtitle: proj.subtitle,
    src: proj.coverImage,
    badge: proj.year,
    content: (
      <ProjectModalContent
        project={proj}
        onOpenCaseStudy={onOpenCaseStudy}
        onConsult={onConsult}
      />
    ),
  }));

  return <AppleCardsCarousel items={carouselItems} />;
};
