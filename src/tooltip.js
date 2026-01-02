let tooltipEl = null;

export function initTooltip() {
    if (tooltipEl) return tooltipEl;

    tooltipEl = document.createElement("div");
    tooltipEl.className = "pnL-tooltip";
    document.body.appendChild(tooltipEl);

    return tooltipEl;
}

export function showTooltip({ x, y, content }) {
    if (!tooltipEl) return;

    tooltipEl.innerHTML = content;
    tooltipEl.style.display = "block";

    const padding = 8;
    const rect = tooltipEl.getBoundingClientRect();

    let left = x + 10;
    let top = y + 10;

    if (left + rect.width > window.innerWidth) {
        left = x - rect.width - padding;
    }

    if (top + rect.height > window.innerHeight) {
        top = y - rect.height - padding;
    }

    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
}

export function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.style.display = "none";
}
