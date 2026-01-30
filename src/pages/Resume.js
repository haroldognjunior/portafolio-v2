import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import pdfFile from "../Assets/CV-Portafolio.pdf";
import "./Resume.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function Resume() {
  const [width, setWidth] = useState(1200);
  const [numPages, setNumPages] = useState(null);

  useEffect(() => {
    const updateWidth = () => setWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const scale = width > 786 ? 1.5 : 0.6;

  return (
    <section className="resume section">
      <h2 className="section-title">Resume</h2>
      <p className="section-subtitle">Download or view below</p>
      <div className="resume__actions">
        <a
          href={pdfFile}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          Download CV
        </a>
      </div>
      <div className="resume__viewer">
        <Document
          file={pdfFile}
          onLoadSuccess={({ numPages }) => setNumPages(numPages)}
          loading={<div className="resume__loading">Loading PDF…</div>}
          className="resume__doc"
        >
          {numPages &&
            Array.from({ length: numPages }, (_, i) => (
              <Page
                key={`page-${i + 1}`}
                pageNumber={i + 1}
                scale={scale}
                className="resume__page"
              />
            ))}
        </Document>
      </div>
      <div className="resume__actions">
        <a
          href={pdfFile}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--outline"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}

export default Resume;
