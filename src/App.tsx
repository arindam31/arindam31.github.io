import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TestingProjectPage from "./pages/TestingProjectsPage"
import WorkExperiencePage from "./pages/WorkExperiencePage";
import CertificationsPage from "./pages/CertificationsPage";
import ContactPage from "./pages/ContactPage";
import BlogsPage from "./pages/BlogsPage";
import BlogPostPage from "./pages/BlogPostPage";
import SkillsPage from "./pages/SkillsPage";
import NotFoundPage from "./pages/NotFoundPage";
import Footer from "./components/Footer";

export default function App() {
  return (
    // Pages fill the space above the footer, so short pages keep the
    // footer at the bottom of the screen.
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/testing-demos" element={<TestingProjectPage />} />
          <Route path="/work" element={<WorkExperiencePage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
