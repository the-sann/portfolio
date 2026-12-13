import profile from "../../assets/6332449981536605368.jpg";

const LandingPage = () => {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center gap-20 px-6 pt-24 md:flex-row">
      {/* Profile Image */}
      <div className="flex justify-end md:order-2 md:w-1/2">
        <img
          src={profile}
          alt="Kimsann Mao"
          className="h-64 w-64 max-w-md rounded-full object-cover shadow-lg"
        />
      </div>

      {/* Text Section */}
      <div className="flex flex-col gap-4 md:w-1/2">
        <p className="font-semibold text-blue-500">Full-Stack Developer</p>

        <h1 className="font-heading text-4xl font-bold md:text-5xl">
          Hello, I'm Kimsann Mao
        </h1>

        <p className="text-lg leading-relaxed text-gray-600">
          I am a junior full-stack developer passionate about building modern
          web applications. I started learning programming because I see the
          growing need for digital solutions in Cambodia. My goal is to help
          local businesses grow by creating professional websites and systems.
        </p>

        <div className="mt-4 grid grid-cols-1 items-center gap-4 text-center md:grid-cols-3">
          <a
            href="https://flowcv.com/resume/cgslkhqtuuc1"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-500 px-6 py-2 text-white transition hover:bg-blue-600"
          >
            View CV
          </a>

          <a
            href="https://github.com/the-sann?tab=repositories"
            target="_blank"
            className="rounded-lg bg-black px-6 py-2 text-white transition hover:bg-gray-800 dark:bg-gray-600"
          >
            GitHub
          </a>
          <a
            href="#about"
            className="rounded-lg bg-red-500 px-6 py-2 text-white transition hover:bg-red-400"
          >
            About Me
          </a>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
