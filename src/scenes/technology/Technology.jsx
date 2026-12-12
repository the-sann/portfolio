import { useState } from "react";
import { ArrowLeft, Code2, Database, Layers, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { technologyData } from "../../const/technologyData";

const CATEGORY_ICONS = {
  Frontend: Code2,
  "Backend & Auth": Server,
  "Database & Tools": Database,
};

const Technology = () => {
  const [activeTab, setActiveTab] = useState("All");

  const tabs = ["All", ...technologyData.map((group) => group.category)];

  const visibleGroups =
    activeTab === "All"
      ? technologyData
      : technologyData.filter((group) => group.category === activeTab);

  return (
    <section className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
      {/* Page Header matching Experience & Project */}
      <div className="mt-6 flex flex-col items-center justify-center text-center">
        <h1 className="font-heading text-4xl font-bold">Technology</h1>
        <div className="mt-3 h-1 w-20 bg-yellow-500"></div>
        <p className="mt-4 max-w-xl text-sm text-gray-600 md:text-base">
          The languages, frameworks, and tools I use to design, build, and
          deploy full-stack web applications.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-yellow-500 text-black shadow-sm"
                  : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Categorized Tech Sections */}
      <div className="mt-10 space-y-10">
        {visibleGroups.map((group) => {
          const Icon = CATEGORY_ICONS[group.category] ?? Layers;

          return (
            <div
              key={group.category}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8"
            >
              {/* Category Title */}
              <div className="flex items-start gap-3 border-b border-gray-100 pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-600">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-gray-900">
                    {group.category}
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {group.description}
                  </p>
                </div>
              </div>

              {/* Tech Item Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="group rounded-xl border border-gray-100 bg-gray-50/70 p-4 transition hover:border-yellow-500/60 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading font-semibold text-gray-900">
                        {tech.name}
                      </h3>
                      <span className="rounded-full bg-yellow-500/15 px-2.5 py-0.5 text-xs font-medium text-yellow-700">
                        {tech.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                      {tech.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Technology;
