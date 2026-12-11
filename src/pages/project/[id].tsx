import BackLink from "@/components/BackLink";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProjectMediaCarousel from "@/components/ProjectMediaCarousel";
import { getProjectById, getProjects } from "@/lib/projects";
import { assetBasePath } from "@/lib/paths";

type ProjectPageProps = { id: string };

export default async function ProjectPage({ id }: ProjectPageProps) {
  const project = getProjectById(id);
  if (!project) {
    throw new Error(`Project not found: ${id}`);
  }

  const date = new Date(project.date).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const basePath = assetBasePath();
  const hasCarousel =
    (project.images?.length ?? 0) > 0 ||
    (project.videos?.length ?? 0) > 0 ||
    Boolean(project.video);

  return (
    <div className="page-wrapper">
      <Header />
      <main className="main-content project-detail fade-in">
        <BackLink />

        <div className="project-detail-content">
        <h1>{project.title}</h1>

        <div className="project-detail-meta">
          <span>{date}</span>
          <span>{project.tags.join(" / ")}</span>
        </div>

        {!hasCarousel && project.image && (
          <div className="project-detail-image">
            <img
              src={`${basePath}${project.image}`}
              alt={project.title}
              width={720}
              height={400}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        )}

        <p className="project-detail-description">{project.description}</p>

        <div className="project-detail-links">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Visit site
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link project-link--source"
            >
              Source code
            </a>
          )}
        </div>

        {hasCarousel && (
          <ProjectMediaCarousel
            basePath={basePath}
            title={project.title}
            images={project.images}
            video={project.video}
            videos={project.videos}
            mediaZoom={project.mediaZoom}
          />
        )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export const getConfig = async () =>
  ({
    render: "static",
    staticPaths: getProjects().map((project) => project.id),
  }) as const;
