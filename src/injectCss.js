let injected = false;

export function injectCSS(cssText) {
    if (injected || !cssText) return;

    injected = true;

    const style = document.createElement("style");
    style.setAttribute("data-pnl-heatmap", "true");
    style.textContent = cssText;

    document.head.appendChild(style);
}
