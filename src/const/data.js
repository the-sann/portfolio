import img_travel_log from "../../src/assets/project_image/nuxt_travel_log.png";
import img_weather from "../../src/assets/project_image/weather_app.png";
import img_school_laravel from "../../src/assets/project_image/school_laravel_project.png";
import img_pos from "../../src/assets/project_image/pos.png";
import img_kimsannquiz from "../../src/assets/project_image/kimsannquiz.png";
import img_todo from "../../src/assets/project_image/todo_screenshot.png";

export const data = {
  nuxtTravelLog: [
    {
      id: 1,
      img: img_travel_log,
      title: "Nuxt Travel Log",
      description:
        "A full-stack travel journal application to track adventures, pin locations on an interactive map, and save travel notes with GitHub authentication.",
      demo: "https://nuxt-travel-log-eight-sigma.vercel.app/",
      src_code: "https://github.com/the-sann/nuxt-travel-log",
      tech: [
        "Nuxt",
        "Vue 3",
        "TypeScript",
        "Tailwind CSS",
        "Pinia",
        "MapLibre GL",
        "Better Auth",
        "Drizzle ORM",
        "Turso (libSQL)",
        "VeeValidate",
        "Zod",
      ],
    },
  ],
  weather: [
    {
      id: 1,
      img: img_weather,
      title: "Weather App",
      description: "A weather application built with React.",
      demo: "https://frontend-mentor-kimsann.netlify.app/",
      src_code: "https://github.com/the-sann/frontendMentor-weather-app",
      tech: ["Javascript", "CSS", "HTML", "Frontend Mentor"],
    },
  ],
  adminDashboard: [
    {
      id: 1,
      img: img_school_laravel,
      title: "Admin Dashboard",
      description:
        "This is a school project from the Laravel term. It has been deployed with Digital Ocean. Note: DNS configuration is pending.",
      demo: "http://206.189.88.223",
      src_code: "https://github.com/the-sann/laravel-school-project",
      tech: ["PHP", "LARAVEL FRAMEWORK", "Blade"],
    },
  ],
  express: [
    {
      id: 1,
      img: img_pos,
      title: "POS System",
      description:
        "A full-stack application using Sequelize, Express, ShadcnUI, integrated with Aba Payway, React TypeScript, TanstackForm, Axios, and Zod for validation.",
      demo: "https://sala-it-express-learning-frontend.vercel.app/",
      src_code: "https://github.com/SANN-py/salaIt_express_learning_frontend",
      tech: [
        "TypesScript",
        "Node.js",
        "Express",
        "Sequelize ORM",
        "Postgres",
        "React",
        "Shadcn ui",
      ],
    },
  ],
  quizApp: [
    {
      id: 1,
      img: img_kimsannquiz,
      title: "Quiz App",
      description:
        "A basic quiz application built using React state and TailwindCSS.",
      demo: "https://kimsannquiz.netlify.app/",
      src_code: "https://github.com/SANN-py/quiz_app",
      tech: ["React"],
    },
  ],
  todoApp: [
    {
      id: 1,
      img: img_todo,
      title: "Todo App",
      description: "A simple todo application built with React.",
      demo: "https://sann-py.github.io/todo/",
      src_code: "https://github.com/SANN-py/todo",
      tech: ["React"],
    },
  ],
};
