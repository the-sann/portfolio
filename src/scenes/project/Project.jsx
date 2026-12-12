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
        <p className="font-heading text-4xl">Project</p>
        <div className="mt-3 h-1 w-20 bg-yellow-500"></div>
      </div>

      <div className="mt-8 flex flex-col gap-4 px-4">
        {projects.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            className="group container mx-auto flex max-w-6xl items-center justify-between gap-5 rounded-xl bg-gray-400 p-8 transition hover:bg-gray-300"
          >
            <h1 className="text-xl font-medium">{project.title}</h1>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white transition-transform group-hover:translate-x-1">
              <MoveRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Project;
