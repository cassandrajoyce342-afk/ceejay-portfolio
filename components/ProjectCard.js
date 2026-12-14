export default function ProjectCard({ project }) {
  return (
    <div className="flex flex-col justify-between p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {project.category}
        </span>
        <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
          {project.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex gap-4 text-sm font-medium">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-700 dark:text-slate-300 hover:text-blue-600"
        >
          GitHub →
        </a>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          Live Demo →
        </a>
      </div>
    </div>
  );
}