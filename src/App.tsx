import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import type { Lang } from "./content/types";
import { LangProvider } from "./lib/i18n";
import About from "./pages/About";
import CaseStudies from "./pages/CaseStudies";
import CaseStudy from "./pages/CaseStudy";
import Contact from "./pages/Contact";
import Experience from "./pages/Experience";
import Expertise from "./pages/Expertise";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Projects from "./pages/Projects";

function localeRoutes(lang: Lang, base: string) {
  return (
    <Route
      path={base}
      element={
        <LangProvider lang={lang}>
          <Layout />
        </LangProvider>
      }
    >
      <Route index element={<Home />} />
      <Route path="projects" element={<Projects />} />
      <Route path="experience" element={<Experience />} />
      <Route path="expertise" element={<Expertise />} />
      <Route path="about" element={<About />} />
      <Route path="case-studies" element={<CaseStudies />} />
      <Route path="case-studies/:slug" element={<CaseStudy />} />
      <Route path="contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  );
}

export default function App() {
  return (
    <Routes>
      {localeRoutes("es", "/es")}
      {localeRoutes("en", "/")}
    </Routes>
  );
}
