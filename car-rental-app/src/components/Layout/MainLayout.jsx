import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import Footer from "./Footer";
import styles from "../../styles/MainLayout.module.css";

const SECTION_PATHS = {
  cars: "/cars",
  gallery: "/gallery",
  contacts: "/contacts",
};

export default function MainLayout() {
  const [scrollRequest, setScrollRequest] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = location.pathname === "/gallery"
    ? "gallery"
    : location.pathname === "/contacts"
      ? "contacts"
      : "cars";

  const handleSectionChange = (section) => {
    const path = SECTION_PATHS[section];
    if (!path) return;
    setScrollRequest({ section, path, key: Date.now() });
    navigate(path);
  };

  useEffect(() => {
    if (!scrollRequest || location.pathname !== scrollRequest.path)
      return undefined;
    const sectionId = scrollRequest.section === "cars" ? "catalog" : scrollRequest.section;
    const frame = requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setScrollRequest(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, scrollRequest]);

  return (
    <div className={styles.layout}>
      <Header
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      <HeroSection onExploreCars={() => handleSectionChange("cars")} />
      <main className={styles.content}>
        <Outlet />
        <Footer />
      </main>
    </div>
  );
}
