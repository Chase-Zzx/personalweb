"use client";

import { ExternalLink, Github } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      title: "LecNotes.ai",
      role: t.projects.role_label,
      date: "2025",
      description: t.projects.lecnotes.description,
      links: [
        { name: t.projects.lecnotes.link, url: "https://lecnotesai.com", icon: ExternalLink },
      ],
    },
    {
      title: "Product Ad Video Generator",
      role: t.projects.role_creator,
      date: "2026",
      description: t.projects.ad_generator.description,
      links: [
        { name: t.projects.ad_generator.link, url: "https://github.com/Chase-Zzx/product-ad-video-generator", icon: Github },
      ],
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 tracking-tight font-heading">{t.projects.title}</h2>
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
              {/* Date/Role Column */}
              <div className="md:w-1/4 pt-1">
                 <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider">{project.date}</span>
                 <span className="block text-base font-medium text-gray-700 mt-1">{project.role}</span>
              </div>

              {/* Content Column */}
              <div className="md:w-3/4 space-y-3">
                <h3 className="text-xl font-bold text-gray-900 font-heading">
                  {project.title}
                </h3>
                <p className="text-gray-800 text-[17px] leading-[1.6] font-serif">
                  {project.description}
                </p>
                <div className="flex gap-4 pt-2">
                  {project.links.map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
                    >
                      <link.icon size={16} className="mr-1.5" />
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
