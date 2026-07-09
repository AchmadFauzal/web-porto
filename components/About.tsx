export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center bg-slate-900 py-24"
    >
      <div className="max-w-7xl mx-auto px-8 w-full">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold">
            About <span className="text-blue-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-4">
            A short introduction to my background and strengths
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div className="relative">
            <img
              src="/images/profile.png"
              alt="Profile"
              className="rounded-3xl shadow-2xl w-full max-w-xl mx-auto border border-slate-700"
            />
          </div>

          <div className="space-y-6 lg:pl-8">
            <h3 className="text-3xl font-bold">
              Software Engineering Technology Student
            </h3>

            <p className="text-gray-400 leading-8">
              I am a 6th-semester student in the Software Engineering Technology
              (D4) program at IPB University. I have studied website and mobile
              application development, data processing, computer architecture,
              and operating systems.
            </p>

            <p className="text-gray-400 leading-8 mt-5">
              I am described as friendly, sociable, and hardworking, with strong
              communication, negotiation, organization, and team management skills.
              I am also highly motivated to learn and comfortable working both
              independently and collaboratively.
            </p>

            <div className="grid sm:grid-cols-2 gap-5 pt-4">

              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                <h4 className="text-blue-400 text-3xl font-bold">3.68</h4>
                <p className="text-gray-300 mt-2">Cumulative GPA</p>
              </div>

              <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
                <h4 className="text-blue-400 text-3xl font-bold">4.00</h4>
                <p className="text-gray-300 mt-2">Last Semester GPA</p>
              </div>

            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-center">
              <a
                href="https://www.linkedin.com/in/achmad-fauzal-khobir-1466b8348"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-blue-500 px-5 py-3 text-blue-300 hover:bg-blue-500 hover:text-white duration-300"
              >
                LinkedIn Profile
              </a>

              <a
                href="https://github.com/AchmadFauzal"
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-blue-500 px-5 py-3 text-blue-300 hover:bg-blue-500 hover:text-white duration-300"
              >
                GitHub Profile
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
