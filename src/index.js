import "./calendar.css";
import { createCalendar } from "./calendar.js";

export function render(container, config) {
  const el =
    typeof container === "string"
      ? document.querySelector(container)
      : container;

  if (!el) {
    console.error("PnLHeatMap: container not found");
    return;
  }

  createCalendar(el, config);
}

// Named export for UMD
export const PnLHeatMap = { render };
export default PnLHeatMap;
