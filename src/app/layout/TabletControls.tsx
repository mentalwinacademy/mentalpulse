import { useEffect } from "react";
export function TabletControls() {
  useEffect(() => {
    const viewport=window.visualViewport;if (!viewport) return;let frame=0;
    const update=()=>{const field=document.activeElement;const typing=field instanceof HTMLElement && field.matches("textarea,input:not([type=button]):not([type=checkbox]):not([type=radio]),[contenteditable=true]");const open=!!typing&&viewport.scale<1.1&&innerHeight-viewport.height>150;document.body.classList.toggle("keyboard-open",open);document.documentElement.style.setProperty("--keyboard-inset",open?Math.max(0,innerHeight-viewport.height-viewport.offsetTop)+"px":"0px");};
    const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);};
    viewport.addEventListener("resize",queue);viewport.addEventListener("scroll",queue);document.addEventListener("focusin",queue);document.addEventListener("focusout",queue);
    return ()=>{cancelAnimationFrame(frame);viewport.removeEventListener("resize",queue);viewport.removeEventListener("scroll",queue);document.removeEventListener("focusin",queue);document.removeEventListener("focusout",queue);document.body.classList.remove("keyboard-open");document.documentElement.style.removeProperty("--keyboard-inset");};
  }, []);
  return null;
}
