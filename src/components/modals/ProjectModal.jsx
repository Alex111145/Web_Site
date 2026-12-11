import { useState } from "react";
import Modal from "../ui/Modal";
import Lightbox from "./Lightbox";
import { IconGithub } from "../ui/icons";

const ProjectModal = ({ isOpen, onClose, project }) => {
  const [zoom, setZoom] = useState(null);
  if (!project) return null;
  const gallery = project.gallery ?? [];
  const close = () => {
    setZoom(null);
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={close} size="lg" kicker="Project" title={project.title}>
      {gallery.length === 0 && (
        <button
          type="button"
          onClick={() => setZoom({ src: project.image, caption: project.title })}
          className="block w-full cursor-zoom-in overflow-hidden rounded-[14px] border border-line bg-paper"
          aria-label={`Open ${project.title} image full size`}
        >
          <img src={project.image} alt={project.title} className="w-full aspect-[16/10] object-cover" />
        </button>
      )}
      {gallery.length > 0 && (
        <div className={`grid grid-cols-2 gap-3 ${gallery.length >= 3 ? "sm:grid-cols-3" : ""}`}>
          {gallery.map((item) => (
            <figure key={item.src} className="m-0">
              <button
                type="button"
                onClick={() => setZoom(item)}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-[10px] border border-line bg-paper"
                aria-label={`Open full size: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
              </button>
              <figcaption className="mt-1.5 text-xs leading-snug text-muted">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <div className="mt-5 flex items-center gap-3">
        <span
          className="w-2.5 h-2.5 rounded-full shrink-0"
          style={{ backgroundColor: project.borderColor }}
          aria-hidden="true"
        />
        <span className="tag">{project.soon ? "Soon..." : project.anno}</span>
      </div>
      <p className="lead mt-4">{project.fullDescription}</p>
      <div className="mt-7">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary w-full sm:w-auto"
          >
            <IconGithub /> Source Code
          </a>
        ) : (
          <span className="tag tag-soon !h-11 !px-5 !text-[13px]">Soon...</span>
        )}
      </div>
      {zoom && <Lightbox src={zoom.src} alt={zoom.caption} onClose={() => setZoom(null)} />}
    </Modal>
  );
};

export default ProjectModal;
