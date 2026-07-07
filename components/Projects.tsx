const projects = [
  {
    title: "AgriLog Website & Mobile App",
    description:
      "A full-stack agriculture logistics system with a website frontend, mobile application, and REST API integration.",
    tech: ["Laravel", "Android Studio", "Java", "REST API"],
    links: [
      {
        label: "Mobile App",
        href: "https://github.com/achfauzal/Mobile_AgriLog.git",
      },
      {
        label: "API",
        href: "https://github.com/Aroneru/API_agrilog.git",
      },
      {
        label: "Frontend",
        href: "https://github.com/ArioNino/frontend_agrilog.git",
      },
    ],
  },
  {
    title: "Puncak Tennis Club",
    description:
      "A tennis court and coach booking platform built with Laravel, featuring reservation flows, transactions, and customer management.",
    tech: ["Laravel", "MySQL", "PHP", "REST API"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tgrsnts/puncak-tennis-club.git",
      },
    ],
  },
  {
    title: "Sigril - Grill & Camping Equipment Rental",
    description:
      "A rental website built with Next.js and REST API integration for grill and camping equipment booking.",
    tech: ["Next.js", "REST API", "Tailwind CSS"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/DurrrA/sigril.git",
      },
    ],
  },
  {
    title: "RupiScan",
    description:
      "A web-based computer vision application that detects and calculates currency amounts from images using machine learning.",
    tech: ["Python", "Machine Learning", "Computer Vision"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/AchmadFauzal/RupiScan.git",
      },
    ],
  },
  {
    title: "Murnisaji",
    description:
      "An e-commerce website for food ordering with product management, online transactions, and customer order tracking.",
    tech: ["Laravel", "PHP", "MySQL"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tgrsnts/murnisaji.git",
      },
    ],
  },
  {
    title: "Junior Data Analyst Project",
    description:
      "An end-to-end data analysis project covering data collection, cleaning, exploratory analysis, visualization, and insight generation.",
    tech: ["Python", "Pandas", "Matplotlib", "Google Colab"],
    links: [
      {
        label: "Colab",
        href: "https://colab.research.google.com/drive/1H4wumtagkyhYiLmk4j24sQaCm9W4GCJO?usp=sharing",
      },
    ],
  },
  {
    title: "Augmented Reality Learning App",
    description:
      "An educational AR project using Unity and Vuforia to demonstrate 3D and augmented reality concepts.",
    tech: ["Unity", "Vuforia", "C#", "3D Modeling"],
    links: [],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-slate-900 text-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-4">
          Featured Projects
        </h2>

        <p className="text-gray-400 text-center mb-16">
          Selected projects, research work, and applied learning experiences.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl overflow-hidden hover:-translate-y-2 duration-300 shadow-lg border border-slate-700"
            >
              <div className="min-h-52 bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center px-6 py-10 text-center">

                <h3 className="w-full text-3xl font-bold text-white leading-tight text-center">
                  {project.title}
                </h3>

              </div>

              <div className="p-6 flex flex-col gap-5">

                <p className="text-gray-300 leading-7">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                {project.links.length > 0 && (
                  <div className="flex flex-wrap gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-blue-500 px-4 py-2 text-sm text-blue-300 hover:bg-blue-500 hover:text-white duration-300"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}