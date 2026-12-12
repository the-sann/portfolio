import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "./scenes/global/MainLayout";
import Home from "./scenes/home/Home";
import Technology from "./scenes/technology/Technology";
import Experience from "./scenes/experience/Experience";
import ProjectLayout from "./scenes/project/ProjectLayout";
import ProjectDetail from "./scenes/project/ProjectDetail";
import Study from "./scenes/study/Study";
import About from "./scenes/about/About";
import ScrollReset from "./components/ScrollReset";
import Navbar from "./scenes/global/Navbar";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <>
      <ScrollReset />
      <ThemeProvider>
        <div className="min-h-screen bg-white text-gray-900 transition-colors duration-200 dark:bg-gray-950 dark:text-gray-100">
          <Navbar />
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/about" element={<About />} />
              <Route path="/study" element={<Study />} />
              <Route path="/projects" element={<ProjectLayout />}>
                <Route
                  index
                  element={<Navigate to="/projects/weather" replace />}
                />
                <Route path=":slug" element={<ProjectDetail />} />
              </Route>
            </Route>
          </Routes>
        </div>
      </ThemeProvider>
    </>
  );
}

export default App;
