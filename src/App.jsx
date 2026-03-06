const projects = [
  {
    title: 'E-Commerce Dashboard',
    description:
      'Built a sales analytics dashboard with real-time order tracking, chart visualizations, and user management.',
    tech: ['React', 'Tailwind CSS', 'Firebase'],
    link: '#'
  },
  {
    title: 'Task Management App',
    description:
      'Created a collaborative kanban app with drag-and-drop tasks, progress stats, and team activity feed.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: '#'
  },
  {
    title: 'Travel Booking Landing Page',
    description:
      'Designed and developed a responsive landing page optimized for conversion with animated sections.',
    tech: ['Vite', 'Tailwind CSS', 'Framer Motion'],
    link: '#'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-slate-950/70 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-wide text-indigo-400">Alex Developer</h1>
          <a
            href="/Portfolio_Website/resume.pdf"
            download
            className="rounded-full border border-indigo-400 px-4 py-2 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-500 hover:text-white"
          >
            Download Resume
          </a>
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 py-12 md:py-16">
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-5">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-300">Front-End Developer</p>
            <h2 className="text-4xl font-black leading-tight md:text-5xl">
              Crafting beautiful, fast, and accessible web experiences.
            </h2>
            <p className="max-w-xl text-slate-300">
              I am a React developer focused on creating intuitive and modern digital experiences. I love building
              responsive UI, smooth interactions, and scalable front-end architecture.
            </p>
            <a
              href="#projects"
              className="inline-flex rounded-full bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400 hover:shadow-glow"
            >
              View Projects
            </a>
          </div>
          <div className="rounded-3xl border border-indigo-500/30 bg-slate-900/70 p-8 shadow-glow">
            <p className="text-sm uppercase tracking-widest text-indigo-300">About Me</p>
            <p className="mt-4 text-slate-300">
              I specialize in React, Tailwind, and component-driven development. My work emphasizes clean design,
              maintainable code, and thoughtful user interactions.
            </p>
          </div>
        </section>

        <section id="projects" className="space-y-8">
          <h3 className="text-3xl font-bold">Featured Projects</h3>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition duration-300 hover:-translate-y-2 hover:border-indigo-400 hover:shadow-glow"
              >
                <h4 className="text-xl font-semibold text-white">{project.title}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-indigo-400/40 px-3 py-1 text-xs font-medium text-indigo-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.link}
                  className="mt-6 inline-block text-sm font-semibold text-indigo-300 transition group-hover:text-indigo-200"
                >
                  View case study →
                </a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
