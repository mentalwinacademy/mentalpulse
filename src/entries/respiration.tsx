import { createRenderer } from "../ui/roots";
import { Breathing } from "../coaching-tools/respiration/ui/Breathing";
import type { ComponentProps } from "react";
const renderer = createRenderer();
export const release = renderer.release;
export function breathing(
  host: Element,
  props: ComponentProps<typeof Breathing>,
) {
  renderer.mount(host, <Breathing {...props} />);
}
