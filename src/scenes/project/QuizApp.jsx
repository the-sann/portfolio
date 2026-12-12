import { data } from "../../const/data";
import ProjectCard from "../../components/ProjectCard";

function QuizApp() {
  return (
    <>
      {data.quizApp.map((project) => (
        <ProjectCard
          key={project.id}
          img={project.img}
          title={project.title}
          description={project.description}
          demo={project.demo}
          src_code={project.src_code}
        />
      ))}
    </>
  );
}

export default QuizApp;
