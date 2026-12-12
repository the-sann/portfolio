import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "../../components/ScrollToTop";
import { useScrollToTop } from "../../hooks/useScrollToTop";

const MainLayout = () => {
  const showScrollToTop = useScrollToTop();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1 px-4 pt-6 pb-24 md:px-16 md:pt-20 md:pb-10">
        <Outlet />
      </main>

      <ScrollToTop showScrollTop={showScrollToTop} />
      <Footer />
    </div>
  );
};

export default MainLayout;
