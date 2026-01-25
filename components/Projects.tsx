import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Personal Portfolio Website",
    role: "Full-Stack Developer",
    date: "2025",
    description: "A modern, minimalist personal website built with Next.js and Tailwind CSS. Features smooth scrolling, responsive design, and clean typography inspired by academic aesthetics.",
    links: [
      { name: "Live Site", url: "https://chase-zzx.github.io/personalweb", icon: ExternalLink },
      { name: "Code", url: "https://github.com/Chase-Zzx/personalweb", icon: Github },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 tracking-tight font-heading">Selected Projects</h2>
        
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
