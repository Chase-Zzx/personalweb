import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Personal Assistant",
    role: "Lead Developer",
    date: "2024",
    description: "A smart assistant that helps manage daily tasks using Large Language Models. Built with Next.js, Python, and OpenAI API.",
    links: [
      { name: "Demo", url: "#", icon: ExternalLink },
      { name: "Code", url: "#", icon: Github },
    ],
  },
  {
    title: "E-commerce Analytics Dashboard",
    role: "Product Designer",
    date: "2023",
    description: "Designed and implemented a real-time analytics dashboard for e-commerce merchants to track sales and user behavior.",
    links: [
      { name: "Case Study", url: "#", icon: ExternalLink },
    ],
  },
  {
    title: "Smart Home Automation System",
    role: "Contributor",
    date: "2022",
    description: "An open-source project focused on interoperability between different smart home devices using IoT protocols.",
    links: [
      { name: "Code", url: "#", icon: Github },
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
              {/* Date/Role Column - Optional, kept simple for now */}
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

