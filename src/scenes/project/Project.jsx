import { MoveRight } from "lucide-react";
import { Link } from "react-router-dom";
import { data } from "../../const/data";

const Project = () => {
  const projects = Object.entries(data).map(([key, items]) => ({
    slug: key,
    ...items[0],
  }));

  return (
    <div id="project">
      <div className="flex flex-col items-center justify-center pt-20">
        <p className="font-heading text-4xl text-gray-900 dark:text-gray-100">
          Project
        </p>
        <div className="mt-3 h-1 w-20 bg-yellow-500"></div>
      </div>

      <div className="mt-8 flex flex-col gap-4 px-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="group container mx-auto flex max-w-6xl items-center justify-between gap-5 rounded-xl border border-gray-200 bg-gray-100 p-8 transition hover:border-yellow-500/50 hover:bg-gray-200/80 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-yellow-500/50 dark:hover:bg-gray-800/80"
          >
            <h1 className="text-xl font-medium text-gray-900 dark:text-gray-100">
              {project.title}
            </h1>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition-all group-hover:translate-x-1 group-hover:bg-yellow-500 group-hover:text-black dark:bg-gray-800 dark:text-gray-100 dark:group-hover:bg-yellow-500 dark:group-hover:text-black">
              <MoveRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Project;
