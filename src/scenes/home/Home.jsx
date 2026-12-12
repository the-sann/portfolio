import Contact from "../contact/Contact";

import Skill from "../skill/Index";
import LandingPage from "./LandingPage";

import Navbar from "../global/Navbar";
import Project from "../project";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);
  return (
    <>
      <div className="mt-4 px-2 md:px-20" id="home">
        <LandingPage />
        <Project />
        <Contact />
      </div>
    </>
  );
};
export default Home;
