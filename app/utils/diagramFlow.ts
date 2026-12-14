const stages: Record<string, string[][]> = {
  "sso-mcp": [["connect"], ["sso"], ["mcp"], ["guides", "tools"]],
  "review-workspace": [
    ["commit"],
    ["workspace"],
    ["app", "review"],
    ["inbox", "report"],
  ],
  "relay-sessions": [["main", "feature"], ["project"], ["resume", "review"]],
  "block-search": [["block"], ["schema", "entries"], ["types", "pages"]],
  "component-architecture": [["page", "data"], ["core"], ["controls", "view"]],
  "data-pipeline": [
    ["sites"],
    ["clean"],
    ["group"],
    ["filter", "search", "sort"],
    ["result"],
  ],
  "filter-architecture": [
    ["all"],
    ["page"],
    ["options"],
    ["selection"],
    ["results"],
    ["page"],
  ],
};

export function animateFlow(svg: SVGSVGElement, name: string, live: boolean) {
  const steps = stages[name];
  const interval = 680;
  steps.forEach((nodes, index) => {
    for (const id of nodes) {
      if (id === "tools" && !live) continue;
      const delay = 180 + index * interval + (id === "tools" ? 500 : 0);
      const box = svg.querySelector(`[data-id="${id}"] rect`);
      box?.animate(
        [
          {},
          {
            fill: "#f8d480",
            stroke: "#a43122",
            strokeWidth: 2.5,
            offset: 0.32,
          },
          {},
        ],
        { delay, duration: 930, easing: "ease-in-out" },
      );

      // A reset returns to the page node via a different incoming edge.
      for (const from of steps[index - 1] ?? []) {
        const edge = `[data-id="L_${from}_${id}_0"]`;
        const path = svg.querySelector<SVGPathElement>(
          `${edge} path:first-child`,
        );
        if (!path) continue;
        const travel = { delay: delay - 440, duration: 480 };
        const length = path.getTotalLength();
        const dot = path.cloneNode() as SVGPathElement;
        dot.setAttribute("stroke-width", "6");
        dot.setAttribute("stroke-dasharray", `0 ${length + 8}`);
        dot.setAttribute("opacity", "0");
        path.after(dot);
        const trace = dot.animate(
          { strokeDashoffset: [0, -length], opacity: [0, 1, 1, 0] },
          travel,
        );
        trace.onfinish = trace.oncancel = () => dot.remove();
        svg
          .querySelector(`${edge} rect`)
          ?.animate([{}, { fill: "#f8d480" }, {}], travel);
      }
    }
  });
}
