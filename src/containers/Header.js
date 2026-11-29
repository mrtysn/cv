import React, { useEffect, useRef } from "react";
import { Header } from "semantic-ui-react";
import headerData from "../data/header.json";

/**
 * Hides a separator dot that the wrap left at the end of a line.
 *
 * The contact row wraps wherever the width runs out, so a dot can end one line with
 * its next item starting the line below. Each dot is checked against the item after
 * it: if that item starts lower, the dot ends a line and is hidden. Dots are shown
 * again first, one at a time, so hiding one never pulls the next item up beside it
 * with no dot between them. Runs in an effect only: the prerender has no layout.
 */
function hideDotsAtLineEnds(row) {
  const dots = [...row.querySelectorAll(".contactSeparator")];
  dots.forEach((dot) => (dot.style.display = ""));
  dots.forEach((dot) => {
    const next = dot.nextElementSibling;
    if (!next || next.offsetTop <= dot.offsetTop) return;
    dot.style.display = "none";
    const prev = dot.previousElementSibling;
    if (prev && next.offsetTop === prev.offsetTop) dot.style.display = "";
  });
}

function Separator() {
  return <span className="contactSeparator">&nbsp;&nbsp;•&nbsp;&nbsp;</span>;
}

export default function MyHeader() {
  const contactRow = useRef(null);

  useEffect(() => {
    document.title = headerData.documentTitle;
  });

  useEffect(() => {
    const row = contactRow.current;
    if (!row) return undefined;
    const update = () => hideDotsAtLineEnds(row);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    if (document.fonts) document.fonts.ready.then(update);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <Header
        as="h1"
        className="fontHeader"
        style={headerData.contact.website ? { marginBottom: 0 } : undefined}
      >
        {headerData.name}
      </Header>
      {headerData.contact.website && (
        <div
          style={{ textAlign: "center", marginBottom: "14px" }}
          className="px10"
        >
          <a
            href={headerData.contact.website.url}
            target="_blank"
            rel="noopener noreferrer"
            className={"colorHighlight"}
          >
            {headerData.contact.website.label}
          </a>
        </div>
      )}
      <div style={{ textAlign: "center" }} className="px14">
        {headerData.title}
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          letterSpacing: "0.33px",
          flexWrap: "wrap",
        }}
        className={"px12"}
        ref={contactRow}
      >
        <span>{headerData.contact.phone}</span>
        <Separator />
        <a
          href={`mailto:${headerData.contact.email}`}
          target="_blank"
          rel="noopener noreferrer"
          className={"colorHighlight"}
        >
          {headerData.contact.email}
        </a>
        <Separator />
        <a
          href={headerData.contact.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className={"colorHighlight"}
        >
          {headerData.contact.github.label}
        </a>
        <Separator />
        <a
          href={headerData.contact.linkedin.url}
          target="_blank"
          rel="noopener noreferrer"
          className={"colorHighlight"}
        >
          {headerData.contact.linkedin.label}
        </a>
      </div>
    </div>
  );
}
