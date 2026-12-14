/* Shared Plotly theming for TrainingJournal.
 *
 * Colours mirror the CSS variables in style.css (guidebook topo theme).
 * Grip identity has a FIXED color; hand is encoded by line dash, never a 5th hue.
 */

const TJ = {
    surface: "#19130a",
    ink:     "#d8c19c",
    bright:  "#f1e5cc",
    muted:   "#94795a",
    grid:    "#2c2312",
    line:    "#3b2f1a",

    moss:  "#95b545",
    amber: "#d6a84a",
    coral: "#e2775a",
    lake:  "#45a6a0",
    plum:  "#b9739c",

    hero:  "#95b545",   // single-series force traces

    kindColor: {
        hangboard: "#95b545",
        climbing:  "#45a6a0",
        workout:   "#d6a84a",
        note:      "#b9739c",
    },

    gripColor: {
        half_crimp: "#95b545",
        full_crimp: "#d6a84a",
        open_hand:  "#45a6a0",
        pinch:      "#b9739c",
    },
    gripLabel: {
        half_crimp: "Half Crimp",
        full_crimp: "Full Crimp",
        open_hand:  "Open Hand",
        pinch:      "Pinch",
    },
    handDash: { right: "solid", left: "dash", both: "dot" },

    font: "Avenir Next, Avenir, -apple-system, system-ui, sans-serif",

    layout(overrides = {}) {
        return Object.assign({
            paper_bgcolor: "rgba(0,0,0,0)",
            plot_bgcolor:  "rgba(0,0,0,0)",
            font: { family: TJ.font, size: 12, color: TJ.ink },
            margin: { l: 50, r: 16, t: 16, b: 40 },
            xaxis: TJ.axis(),
            yaxis: TJ.axis(),
            hovermode: "closest",
            hoverlabel: {
                bgcolor: "#2a200f", bordercolor: TJ.line,
                font: { family: TJ.font, color: TJ.bright },
            },
            legend: { orientation: "h", y: -0.2, font: { color: TJ.muted } },
            bargap: 0.45,
        }, overrides);
    },

    axis(overrides = {}) {
        return Object.assign({
            gridcolor: TJ.grid,
            griddash: "dot",
            zeroline: false,
            showline: true,
            linecolor: TJ.line,
            ticks: "",
            tickfont: { color: TJ.muted, size: 11 },
            title: { font: { color: TJ.muted, size: 11 } },
        }, overrides, overrides.title && typeof overrides.title === "string"
            ? { title: { text: overrides.title, font: { color: TJ.muted, size: 11 } } }
            : {});
    },

    config: { displayModeBar: false, responsive: true },

    empty(el, message) {
        el.innerHTML = `<div class="empty"><span>${message}</span></div>`;
    },

    // Tiny inline line chart for stat columns. values: numbers, oldest first.
    spark(el, values, color, width = 120, height = 22) {
        if (!el || values.length < 2) return;
        const min = Math.min(...values), max = Math.max(...values);
        const span = max - min || 1;
        const pts = values.map((v, i) => {
            const x = (i / (values.length - 1)) * (width - 4) + 2;
            const y = height - 3 - ((v - min) / span) * (height - 6);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(" ");
        el.innerHTML =
            `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" aria-hidden="true">` +
            `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" ` +
            `stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    },

    // Defer chart work until the element scrolls near the viewport.
    whenVisible(el, fn) {
        new IntersectionObserver((entries, obs) => {
            if (entries[0].isIntersecting) {
                obs.disconnect();
                fn();
            }
        }, { rootMargin: "200px" }).observe(el);
    },
};
