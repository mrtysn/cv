import React from "react";
import { PDF_URL } from "../constants";

// A plain link to the PDF that CI renders and attaches to the cv-latest release under a fixed name
// (.github/workflows/build-and-publish.yml). GitHub serves release assets as attachments, so the click
// downloads it. No API call, so no rate limit can turn the download into a text-free fallback.
// Positioning and the scroll fade belong to ControlStrip; this is only the button.
const PdfDownloadButton = () => (
  <a
    href={PDF_URL}
    className="stripButton pdf-download-button"
    title="Download the CV as a PDF"
  >
    <span className="stripFull">Download as PDF</span>
    <span className="stripShort">PDF</span>
  </a>
);

export default PdfDownloadButton;
