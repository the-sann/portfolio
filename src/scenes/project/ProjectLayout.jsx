import { ArrowLeft, FolderKanban } from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

const ProjectLayout = () => {
  return (
    <div className="mx-auto max-w-6xl py-10 lg:py-14">
      <Link
        to="/#project"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Projects
      </Link>
      {/* Main Content (Left) + Project Switcher Sidebar (Right) */}
      <div className="mt-6 flex flex-col gap-8 xl:flex-row xl:items-start">
        {/* Left: Project Detail Content via Outlet */}
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ProjectLayout;
