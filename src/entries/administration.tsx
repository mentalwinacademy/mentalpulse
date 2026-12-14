import { createRenderer } from "../ui/roots";
import { AdminPortal } from "../portals/administration/AdminPortal";

export function start(host: Element) {
  createRenderer().mount(host, <AdminPortal />);
}
