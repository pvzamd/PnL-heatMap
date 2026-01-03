import { injectCSS } from "./injectCss.js";
import cssText from "./calendarCss.js";
import { initTooltip, showTooltip, hideTooltip } from "./tooltip.js";

export function createCalendar(container, config = {}) {
    if (config.autoInjectCSS !== false) {
        injectCSS(cssText);
    }

    initTooltip();

    const year = config.year || new Date().getFullYear();
    const data = config.data || [];

    const wrapper = document.createElement("div");
    wrapper.className = "pnL-wrapper";

    /* LEFT: Day names */
    const daysCol = document.createElement("div");
    daysCol.className = "pnL-days";

    ["Days", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach(d => {
        const div = document.createElement("div");
        div.innerText = d;
        daysCol.appendChild(div);
    });

    /* RIGHT: Months */
    const monthsCol = document.createElement("div");
    monthsCol.className = "pnL-months";

    for (let month = 0; month < 12; month++) {
        const monthDiv = document.createElement("div");
        monthDiv.className = "pnL-month";

        const monthName = document.createElement("div");
        monthName.className = "pnL-month-name";
        monthName.innerText = new Date(year, month).toLocaleString("default", { month: "short" });

        const grid = document.createElement("div");
        grid.className = "pnL-month-grid";

        const daysInMonth = new Date(year, month + 1, 0).getDate();
        let firstDay = new Date(year, month, 1).getDay(); // 0 = Sun
        firstDay = firstDay === 0 ? 6 : firstDay - 1; // convert to Mon=0

        for (let i = 0; i < firstDay; i++) {
            grid.appendChild(document.createElement("div"));
        }

        /* Actual days */
        for (let day = 1; day <= daysInMonth; day++) {
            const cell = document.createElement("div");
            cell.className = "pnL-cell";

            const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const dayData = data.find(d => d.date === dateStr);

            if (dayData) {
                if (dayData.profit > 0) cell.classList.add("profit");
                else if (dayData.profit < 0) cell.classList.add("loss");
                else cell.classList.add("no-change");
            }

            cell.addEventListener("mouseenter", (e) => {
                showTooltip({
                    x: e.clientX,
                    y: e.clientY,
                    content: dayData
                        ? `
                        <div><strong>${dateStr}</strong></div>
                        <div>
                        ${dayData.profit > 0
                            ? `Profit: ${dayData.profit}`
                            : dayData.profit < 0
                                ? `Loss: ${Math.abs(dayData.profit)}`
                                : `No Change`
                        }
                        </div>
                    `
                        : `
                        <div><strong>${dateStr}</strong></div>
                        <div>No record</div>
                    `
                });
            });

            // cell.addEventListener("mousemove", (e) => {
            //     showTooltip({
            //         x: e.clientX,
            //         y: e.clientY,
            //         content: tooltipEl?.innerHTML
            //     });
            // });

            cell.addEventListener("mouseleave", hideTooltip);

            grid.appendChild(cell);
        }

        monthDiv.appendChild(monthName);
        monthDiv.appendChild(grid);
        monthsCol.appendChild(monthDiv);
    }

    wrapper.appendChild(daysCol);
    wrapper.appendChild(monthsCol);
    container.appendChild(wrapper);
}
