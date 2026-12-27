"use client";

import { useState, type ReactNode } from "react";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { resume } from "./data";

export function ResumeLink({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      href={resume}
      aria-controls="resume-viewer"
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const viewer = document.querySelector<HTMLDialogElement>("#resume-viewer");
        if (!viewer?.showModal) return;
        viewer.showModal();
        event.preventDefault();
        viewer.querySelector(".resume-paper")?.scrollTo(0, 0);
      }}
    >
      {children}Resume
    </a>
  );
}

export function ResumePreview() {
  const [zoom, setZoom] = useState(false);
  return (
    <dialog
      className="resume-viewer"
      id="resume-viewer"
      aria-label="Sahil Kumar’s resume"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={() => setZoom(false)}
    >
      <div className="resume-toolbar">
        <a href={resume} target="_blank" rel="noopener noreferrer">Open PDF</a>
        <a className="save-pdf" href={resume} download="Sahil_Kumar_Resume.pdf">
          <Download size={16} aria-hidden />Download PDF
        </a>
        <button
          className="round"
          onClick={() => setZoom(!zoom)}
          aria-label={zoom ? "Fit resume to width" : "Zoom in"}
          aria-pressed={zoom}
        >
          {zoom ? <ZoomOut size={19} /> : <ZoomIn size={19} />}
        </button>
        <button
          className="round"
          aria-label="Close resume"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          <X size={19} />
        </button>
      </div>
      <div className="resume-paper" tabIndex={0}>
        <img
          src="/resume-preview.png"
          alt="Sahil Kumar, full-stack developer. Choose Open PDF for the text version with clickable project links."
          width={1485}
          height={2100}
          loading="lazy"
          className={zoom ? "magnified" : ""}
        />
      </div>
    </dialog>
  );
}
