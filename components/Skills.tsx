const skills = [
  {
    name: "Laravel",
    percent: 90,
  },
  {
    name: "Next.js",
    percent: 85,
  },
  {
    name: "PHP",
    percent: 90,
  },
  {
    name: "Java",
    percent: 80,
  },
  {
    name: "MySQL",
    percent: 85,
  },
  {
    name: "Python",
    percent: 75,
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 w-full">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            My <span className="text-blue-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Teknologi yang sering saya gunakan
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 p-6 rounded-2xl"
            >
              <div className="flex justify-between mb-3">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>

              <div className="w-full h-3 bg-slate-700 rounded-full">
                <div
                  className="h-3 bg-blue-500 rounded-full"
                  style={{
                    width: `${skill.percent}%`,
                  }}
                ></div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}