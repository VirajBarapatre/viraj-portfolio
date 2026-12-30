import { ResumeChooser } from "../components/ResumeChooser";
import { demoQuery } from "../lib/use-demo";
import { useLocation, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { projects } from "../lib/project-data";
import { Projects } from "../components/Projects";
import { ThemeSwitch } from "../components/ThemeSwitch";
import { metadata, slugs } from "../lib/portfolio";
export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const index = slugs.findIndex((slug) => slug === params.slug);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const p = projects[loaderData.index];
    return metadata(
      "/projects/" + slugs[loaderData.index],
      p.title + " | Viraj Barapatre",
      p.intro,
      "CreativeWork",
    );
  },
  component: ProjectPage,
});
function ProjectPage() {
  const { index } = Route.useLoaderData();
  const query = demoQuery(useLocation().searchStr);
  const back = "/?project=" + slugs[index] + (query ? "&" + query.slice(1) : "") + "#projects";
  return (
    <>
      <a className="skip-content" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap bar">
          <a className="brand" href="/">
            <img width="40" height="40" src="/favicon.svg" alt="" />
            Viraj Barapatre
          </a>
          <div className="utilities">
            <ThemeSwitch />
            <ResumeChooser />
          </div>
        </div>
      </header>
      <main className="wrap" id="main" tabIndex={-1}>
        <a className="return-link" href={back}>
          <ArrowLeft /> All projects
        </a>
        <Projects standalone index={index} />
      </main>
      <footer className="wrap">
        <a href={back}>
          <ArrowLeft />
          Portfolio
        </a>
        <a href="/#contact">Get in touch</a>
      </footer>
    </>
  );
}
