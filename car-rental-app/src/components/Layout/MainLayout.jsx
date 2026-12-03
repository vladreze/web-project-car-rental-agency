import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import Footer from "./Footer";
import CarsPage from "../../pages/CarsPage";
import GalleryPage from "../../pages/GalleryPage";
import ContactsPage from "../../pages/ContactsPage";
import styles from "../../styles/MainLayout.module.css";

export default function MainLayout() {
  const [activeSection, setActiveSection] = useState("cars");
  const [scrollRequest, setScrollRequest] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isDetailsPage = location.pathname.startsWith("/cars/");

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setScrollRequest({ section, key: Date.now() });
    if (isDetailsPage) {
      navigate("/");
    }
  };

  useEffect(() => {
    if (!scrollRequest || isDetailsPage) return undefined;
    const sectionId = scrollRequest.section === "cars" ? "catalog" : scrollRequest.section;
    const frame = requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setScrollRequest(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [isDetailsPage, location.pathname, scrollRequest]);

  return (
    <div className={styles.layout}>
      <Header
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      <HeroSection onExploreCars={() => handleSectionChange("cars")} />
      <main className={styles.content}>
        {isDetailsPage ? (
          <Outlet />
        ) : activeSection === "gallery" ? (
          <GalleryPage />
        ) : activeSection === "contacts" ? (
          <ContactsPage />
        ) : (
          <CarsPage />
        )}
        <Footer />
      </main>
    </div>
  );
}
