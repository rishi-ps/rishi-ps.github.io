import React from "react";
import { createRoot } from "react-dom/client";
import Hero from "./components/Hero.jsx";
import { Footer, Nav, SideRails } from "./components/Layout.jsx";
import { Contact, Projects, Research, Skills } from "./components/Sections.jsx";
import "./styles.css";

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <SideRails />
      <main id="main">
        <Hero />
        <Skills />
        <Projects />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
