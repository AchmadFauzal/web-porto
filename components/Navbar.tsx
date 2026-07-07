export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-lg z-50 border-b border-slate-800">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-blue-400">
          Fauzal
        </h1>

        <ul className="hidden md:flex gap-10 text-gray-300 font-medium">

          <li>
            <a href="#home" className="hover:text-blue-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-blue-400 duration-300">
              Skills
            </a>
          </li>

          <li>
            <a href="#experience" className="hover:text-blue-400 duration-300">
              Experience
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-blue-400 duration-300">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-400 duration-300">
              Contact
            </a>
          </li>

        </ul>
      </div>

    </nav>
  );
}