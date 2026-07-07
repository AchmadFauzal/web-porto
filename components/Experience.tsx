const experiences = [
  {
    year: "2020 - 2023",
    title: "SMKN 1 Pogalan - Multimedia Department",
    desc: "Built a foundation in multimedia, creative work, and applied technology. Served in the Student Council, including Division 8 (Literature and Culture), Division 6 (Creativity, Skills, and Entrepreneurship), and as coordinator of the school magazine extracurricular.",
  },
  {
    year: "Mar 2022 - Aug 2022",
    title: "Internship - Military District Command 0806 Trenggalek",
    desc: "Assisted with preparing and publishing official information, event documentation, and social media reports in the Public Relations division.",
  },
  {
    year: "2023 - Present",
    title: "D4 Software Engineering Technology, IPB University",
    desc: "Currently studying website and application development, data processing, computer architecture, operating systems, big data, and business intelligence. Active in HIMAVO MICRO IT, IKAMATETA, MNB, and IPB SSRS.",
  },
  {
    year: "Oct 2025 - Nov 2025",
    title: "Student Exchange - Guangdong Construction Polytechnic",
    desc: "Participated in an international student exchange program to broaden academic and cross-cultural experience.",
  },
  {
    year: "Jan 2026 - May 2026",
    title: "Front Office Staff - The Alana Hotel Sentul City",
    desc: "Provided front desk services, handled guest inquiries and complaints, coordinated with other departments, and maintained accurate administrative records.",
  },
  {
    year: "Jul 2026 - Present",
    title: "Internship - Ministry of Public Works and Housing, Republic of Indonesia",
    desc: "Undertaking an internship in the Data and Disaster Management Team at PUSDATIN, Ministry of Public Works, with a focus on data management, IT development, system needs analysis, application development, database management, documentation, and team collaboration in a government environment.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen flex items-center bg-slate-900"
    >
      <div className="max-w-6xl mx-auto px-8 w-full">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            Education & <span className="text-blue-400">Experience</span>
          </h2>

          <p className="text-gray-400 mt-4">
            A timeline of my education, organization involvement, and work experience
          </p>
        </div>

        <div className="relative border-l-2 border-blue-500 ml-6">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="mb-12 ml-8"
            >

              <div className="absolute w-5 h-5 bg-blue-500 rounded-full -left-[11px]"></div>

              <span className="text-blue-400 font-semibold">
                {exp.year}
              </span>

              <h3 className="text-2xl font-bold mt-2">
                {exp.title}
              </h3>

              <p className="text-gray-400 mt-3 leading-7">
                {exp.desc}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}