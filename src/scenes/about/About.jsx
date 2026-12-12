import {
  Briefcase,
  Code2,
  GraduationCap,
  HeartHandshake,
  Languages,
  MapPin,
  Target,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

const HIGHLIGHTS = [
  {
    icon: MapPin,
    label: "Location",
    value: "Phnom Penh, Cambodia",
  },
  {
    icon: GraduationCap,
    label: "Education",
    value: "CS @ Western SMC",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "Khmer & English",
  },
  {
    icon: Target,
    label: "Goal",
    value: "Full-Stack Developer",
  },
];

function About() {
  return (
    <section id="about" className="container mx-auto max-w-5xl px-4 py-20">
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center text-center">
        <h2 className="font-heading text-4xl font-bold text-gray-900 dark:text-white">
          About Me
        </h2>
        <div className="mt-3 h-1 w-20 bg-yellow-500"></div>
        <p className="mt-4 max-w-2xl text-sm text-gray-600 md:text-base dark:text-gray-400">
          My journey from mathematics and hard-working customer roles to
          pursuing Computer Science and building modern web applications.
        </p>
      </div>

      {/* Quick Info Strip */}
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {HIGHLIGHTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-500/15 text-yellow-600 dark:text-yellow-400">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {item.label}
                </p>
                <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                  {item.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Two-Column Story Cards */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Card 1: Personal Story & Goal */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-yellow-500/60 hover:shadow-md md:p-8 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-yellow-500/50">
          <div>
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500 text-black">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
                  Who I Am
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Background & Motivation
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
              <p>
                After graduating from high school in 2018, I began studying
                Mathematics at the{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  Royal University of Phnom Penh (RUPP)
                </span>
                . When COVID-19 hit in 2019, financial challenges required me to
                pause my studies and step into the workforce to support myself
                and my family.
              </p>
              <p>
                In November 2024, I returned to university to study{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  Computer Science
                </span>
                . My goal is to become a skilled web developer and build modern
                websites that help my family business grow and reach more
                customers.
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-gray-100 pt-4 text-sm font-medium text-yellow-700 dark:border-gray-800 dark:text-yellow-400">
            <HeartHandshake className="h-4 w-4 text-yellow-500" />
            <span>Driven by family, discipline, and continuous learning</span>
          </div>
        </div>

        {/* Card 2: Work Journey & Resilience */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-yellow-500/60 hover:shadow-md md:p-8 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-yellow-500/50">
          <div>
            <div className="flex items-center gap-3 border-b border-gray-100 pb-4 dark:border-gray-800">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-900 text-yellow-400 dark:bg-gray-800">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-gray-900 dark:text-white">
                  My Journey
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  From Customer Service to Coding
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-700 dark:text-gray-300">
              <p>
                My work journey began in 2018 as a cashier, followed by teaching
                English to kindergarten students in 2019. From 2020 to 2022, I
                worked as a chef at{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  The Pizza Company
                </span>{" "}
                in Phnom Penh, building strong teamwork, responsibility, and
                discipline.
              </p>
              <p>
                From 2022 to 2024 at{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  Asia Master
                </span>
                , I sharpened my English communication and grew into a Shift
                Lead while saving to pay off my loan. Fulfilling my
                mother&apos;s wish, I returned to school at{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  Western SMC
                </span>{" "}
                and completed full-stack training at{" "}
                <span className="font-medium text-gray-900 dark:text-white">
                  SalaIT
                </span>
                .
              </p>
            </div>
          </div>

          {/* Quick Navigation Links to Full Timeline Pages */}
          <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
            <Link
              to="/experience"
              className="inline-flex items-center gap-1.5 rounded-xl bg-yellow-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-yellow-400"
            >
              <Briefcase className="h-3.5 w-3.5" />
              Full Experience
            </Link>
            <Link
              to="/study"
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <Code2 className="h-3.5 w-3.5" />
              Study Timeline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
