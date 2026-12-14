import { useLayoutEffect, useRef, useState } from "react";
import type { TextareaHTMLAttributes } from "react";

/** Keeps the native textarea (selection, dictation, undo) while making answers readable. */
export function AutoGrowTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [limited, setLimited] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0, width = 0;
    const resize = () => {
      if (!el.clientWidth) return;
      width = el.clientWidth;
      const cap = Math.max(120, Math.min(320, (window.visualViewport?.height ?? innerHeight) * .45));
      el.style.height = "0px";
      const full = el.scrollHeight + 2;
      el.style.height = Math.max(80, expanded ? full : Math.min(full, cap)) + "px";
      el.style.overflowY = !expanded && full > cap ? "auto" : "hidden";
      setLimited(full > cap);
    };
    const queue = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(resize); };
    const observer = new ResizeObserver(() => { if (el.clientWidth !== width) queue(); });
    observer.observe(el);
    window.addEventListener("resize", queue);
    window.visualViewport?.addEventListener("resize", queue);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", queue);
      window.visualViewport?.removeEventListener("resize", queue);
    };
  }, [props.value, expanded]);
  return <div className="auto-answer">
    <textarea {...props} ref={ref} />
    {(limited || expanded) && <button type="button" className="sec answer-expand"
      aria-expanded={expanded} aria-controls={props.id}
      onClick={() => setExpanded(value => !value)}>
      {expanded ? "Réduire le champ" : "Afficher toute la réponse"}
    </button>}
  </div>;
}
