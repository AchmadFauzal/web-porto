export default function Footer() {
  return (
    <footer className="bg-slate-900 py-8 text-center">

      <h2 className="text-2xl font-bold text-blue-400">
        Achmad Fauzal
      </h2>

      <div className="flex justify-center gap-6 my-6">

        <a
          href="https://github.com/AchmadFauzal"
          target="_blank"
          rel="noreferrer"
          className="text-gray-300 hover:text-blue-400 duration-300"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/achmad-fauzal-khobir-1466b8348"
          target="_blank"
          rel="noreferrer"
          className="text-gray-300 hover:text-blue-400 duration-300"
        >
          LinkedIn
        </a>

        <a
          href="https://www.instagram.com/acfauzal"
          target="_blank"
          rel="noreferrer"
          className="text-gray-300 hover:text-blue-400 duration-300"
        >
          Instagram
        </a>

      </div>

      <p className="text-gray-400">
        © 2026 Achmad Fauzal. All Rights Reserved.
      </p>

    </footer>
  );
}