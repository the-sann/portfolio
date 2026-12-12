import { experienceData } from "../../const/ExperienceData";

const Experience = () => {
  return (
    <section className="container mx-auto max-w-4xl py-20">
      {/* Page Header */}
      <div className="flex flex-col items-center justify-center">
        <h1 className="font-heading text-4xl font-bold text-gray-900 dark:text-white">
          Experience
        </h1>
        <div className="mt-3 h-1 w-20 bg-yellow-500"></div>
      </div>

      {/* Timeline */}
      <div className="mt-12 pl-2">
        <ol className="relative space-y-10 before:absolute before:-ms-px before:h-full before:w-0.5 before:rounded-full before:bg-gray-200 dark:before:bg-gray-800">
          {experienceData.map((item) => (
            <li
              key={item.id}
              className="group relative -ms-1.5 flex items-start gap-5"
            >
              {/* Timeline Dot */}
              <span className="size-3 shrink-0 rounded-full bg-yellow-500 ring-4 ring-white transition-transform group-hover:scale-125 dark:ring-gray-950" />

              {/* Content Card */}
              <div className="-mt-1.5 flex-1 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:border-gray-200 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <time className="text-xs font-semibold tracking-wide text-yellow-600 uppercase dark:text-yellow-400">
                    {item.date}
                  </time>
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                    {item.company} • {item.location}
                  </span>
                </div>

                <h2 className="font-heading mt-1.5 text-lg font-bold text-gray-900 dark:text-white">
                  {item.role}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  {item.description}
                </p>

                {item.tech?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
