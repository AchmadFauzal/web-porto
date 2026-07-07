import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="home" className="bg-slate-950 text-white">
        {/* Hero */}
        <section className="min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-10 items-center">

            {/* Kiri */}
            <div>
              <p className="text-blue-400 font-semibold mb-3">
                Hello, I'm
              </p>

              <h1 className="text-6xl font-extrabold leading-tight">
                Achmad Fauzal Khobir
              </h1>

              <h2 className="text-2xl text-gray-300 mt-4">
                Software Engineer
              </h2>

              <p className="text-gray-400 mt-6 leading-8">
                I am a Software Engineering Technology student at IPB University
                with strong interest in website development, mobile applications,
                UI/UX design, backend development, and data-driven problem solving.
              </p>

              <div className="flex gap-5 mt-10">
                <a
                  href="/cv-achmadfauzal.pdf"
                  download
                  className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold duration-300"
                >
                  Download CV
                </a>

                <a
                  href="#contact"
                  className="border border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white px-6 py-3 rounded-xl duration-300"
                >
                  Contact Me
                </a>
              </div>
            </div>

            {/* Kanan */}
            <div className="flex justify-center">
              <div className="w-96 h-96 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 p-2">
                <img
                  src="/images/profile.png"
                  alt="Profile"
                  className="rounded-full object-cover w-full h-full"
                />
              </div>
            </div>

          </div>
        </section>

        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </>
  );
}