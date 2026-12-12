import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { data } from "../../const/data";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = data[slug]?.[0];

  if (!project) {
    return (
      <div className="rounded-2xl border border-gray-200 p-10 text-center">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link
          to="/"
          className="mt-4 inline-block text-yellow-600 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-4xl font-bold">{project.title}</h1>

      <img
        src={project.img}
        alt={project.title}
        className="mt-6 w-full rounded-2xl border border-gray-200 object-cover shadow-md"
      />

      <p className="mt-6 text-lg leading-relaxed text-gray-700">
        {project.description}
      </p>

      {/* Tech Stack */}
      <div className="mt-6">
        <h2 className="text-sm font-semibold tracking-wider text-gray-500 uppercase">
          Technologies
        </h2>
        <div className="mt-2 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="mt-8 flex flex-wrap gap-4">
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-yellow-500 px-5 py-2.5 font-medium text-black transition hover:bg-yellow-400"
        >
          <ExternalLink className="h-4 w-4" />
          Live Demo
        </a>

        <a
          href={project.src_code}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-2.5 font-medium transition hover:bg-gray-100"
        >
          <Github className="h-4 w-4" />
          Source Code
        </a>
      </div>
    </div>
  );
};

export default ProjectDetail;
