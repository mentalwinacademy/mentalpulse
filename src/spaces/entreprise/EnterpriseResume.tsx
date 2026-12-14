import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ResumeState {
  title: string;
  company: string;
  paused: boolean;
  elapsed: number;
  at: number;
  resume: () => void;
  pause: () => void;
}
export function EnterpriseResume() {
  const [session, setSession] = useState<ResumeState | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [now, setNow] = useState(Date.now);
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const update = (e: Event) => {
      setSession((e as CustomEvent<ResumeState | null>).detail);
      setHost(document.getElementById("enterprise-resume-enterprise") || document.getElementById("enterprise-resume-practitioner"));
    };
    const resize = () => setKeyboard(!!window.visualViewport && window.visualViewport.height < innerHeight * .75 && /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || ""));
    window.addEventListener("adn:enterprise-resume", update);
    window.visualViewport?.addEventListener("resize", resize);
    document.addEventListener("focusin", resize);
    document.addEventListener("focusout", resize);
    window.dispatchEvent(new Event("adn:enterprise-resume-request"));
    return () => {
      window.removeEventListener("adn:enterprise-resume", update);
      window.visualViewport?.removeEventListener("resize", resize);
      document.removeEventListener("focusin", resize);
      document.removeEventListener("focusout", resize);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("has-enterprise-resume", !!session);
    return () => document.body.classList.remove("has-enterprise-resume");
  }, [session]);
  useEffect(() => {
    if (!session || session.paused) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [session]);
  if (!session || keyboard || !host) return null;
  const seconds = Math.max(0, Math.floor(session.elapsed + (session.paused ? 0 : (Math.max(now, session.at) - session.at) / 1000)));
  const time = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  return createPortal(<aside className="enterprise-resume no-print" aria-label="Atelier à reprendre">
    <div><b>{session.paused ? "Atelier en pause" : "Atelier en cours"} · <time>{time}</time></b><span title={session.company + " · " + session.title}>{session.company} · {session.title}</span></div>
    <div className="enterprise-resume-actions"><button type="button" onClick={session.resume}>Revenir à l’atelier</button>{!session.paused && <button type="button" onClick={session.pause}>Pause</button>}</div>
  </aside>, host);
}
