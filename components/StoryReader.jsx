
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function StoryReader({ content }) {
  const pageRef = useRef(null);
  const sourceRef = useRef(null);
  const measureRef = useRef(null);

  const [pages, setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [ready, setReady] = useState(false);

  const paginate = useCallback(() => {
    const page = pageRef.current;
    const source = sourceRef.current;
    const measure = measureRef.current;

    if (!page || !source || !measure) return;

    const pageStyle = window.getComputedStyle(page);

    const paddingTop = parseFloat(pageStyle.paddingTop) || 0;
    const paddingBottom = parseFloat(pageStyle.paddingBottom) || 0;
    const paddingLeft = parseFloat(pageStyle.paddingLeft) || 0;
    const paddingRight = parseFloat(pageStyle.paddingRight) || 0;

    const availableWidth = page.clientWidth - paddingLeft - paddingRight;
    const availableHeight = page.clientHeight - paddingTop - paddingBottom;

    if (availableWidth <= 0 || availableHeight <= 0) return;

    measure.style.width = `${availableWidth}px`;
    measure.style.height = "auto";

    const walker = document.createTreeWalker(
      source,
      NodeFilter.SHOW_TEXT
    );

    const words = [];
    let node;
    let forceBreak = false;

    while ((node = walker.nextNode())) {
      const paragraph = node.parentElement?.closest("p");

      // Detect a manually inserted page break.
      if (paragraph?.textContent.trim() === "[[PAGEBREAK]]") {
        forceBreak = true;
        continue;
      }

      const regex = /\S+\s*/g;
      let match;

      while ((match = regex.exec(node.textContent)) !== null) {
        words.push({
          node,
          start: match.index,
          end: match.index + match[0].length,
          forceBreak,
        });

        forceBreak = false;
      }
    }

    if (words.length === 0) {
      setPages([content]);
      setCurrentPage(0);
      setReady(true);
      return;
    }

    const result = [];
    let start = 0;

    function testRange(first, last) {
      const range = document.createRange();

      range.setStart(words[first].node, words[first].start);
      range.setEnd(words[last - 1].node, words[last - 1].end);

      measure.replaceChildren(range.cloneContents());

      return measure.scrollHeight <= availableHeight + 1;
    }

    while (start < words.length) {
      let low = start + 1;
      let high = words.length;
      let best = start;

      // Find the next manual page break.
      const nextManualBreak = words.findIndex(
        (word, index) => index > start && word.forceBreak
      );

      // Never allow automatic pagination to cross a manual break.
      if (nextManualBreak !== -1) {
        high = nextManualBreak;
      }

      // Find the maximum content that fits on this page.
      while (low <= high) {
        const middle = Math.floor((low + high) / 2);

        if (testRange(start, middle)) {
          best = middle;
          low = middle + 1;
        } else {
          high = middle - 1;
        }
      }

      // Always advance, even if a single word is taller than the page.
      if (best === start) {
        best = start + 1;
      }

      const range = document.createRange();

      range.setStart(words[start].node, words[start].start);
      range.setEnd(words[best - 1].node, words[best - 1].end);

      const holder = document.createElement("div");
      holder.appendChild(range.cloneContents());

      result.push(holder.innerHTML);

      start = best;
    }

    measure.replaceChildren();

    setPages(result);
    setCurrentPage((current) =>
      Math.min(current, result.length - 1)
    );
    setReady(true);
  }, [content]);

  useEffect(() => {
    setReady(false);

    const page = pageRef.current;
    if (!page) return;

    let frame;

    const runPagination = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paginate);
    };

    const observer = new ResizeObserver(runPagination);
    observer.observe(page);

    document.fonts.ready.then(runPagination);
    runPagination();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [paginate]);

  function previousPage() {
    setCurrentPage((page) => Math.max(0, page - 1));
  }

  function nextPage() {
    setCurrentPage((page) => Math.min(pages.length - 1, page + 1));
  }

  return (
    <section className="story-reader">
      <div className="story-page" ref={pageRef}>
        {ready && (
          <div
            className="prose story-page-content"
            dangerouslySetInnerHTML={{
              __html: pages[currentPage] || "",
            }}
          />
        )}
      </div>

      <div
        ref={sourceRef}
        className="prose story-hidden-source"
        dangerouslySetInnerHTML={{ __html: content }}
        aria-hidden="true"
      />

      <div
        ref={measureRef}
        className="prose story-hidden-measure"
        aria-hidden="true"
      />

      {ready && (
        <>
          <div className="story-pagination">
            <button
              onClick={previousPage}
              disabled={currentPage === 0}
            >
              ← Previous
            </button>

            <span>
              Page {currentPage + 1} of {pages.length}
            </span>

            <button
              onClick={nextPage}
              disabled={currentPage >= pages.length - 1}
            >
              Next →
            </button>
          </div>

          <div className="story-progress">
            <div
              style={{
                width: `${((currentPage + 1) / pages.length) * 100}%`,
              }}
            />
          </div>
        </>
      )}
    </section>
  );
}
