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
  ],
};

type Choice = { label: string; inactive: string[]; result?: string };

export const flowChoices: Record<string, Choice[]> = {
  "sso-mcp": [
    { label: "Guides only", inactive: ["tools"] },
    { label: "Guides + live data", inactive: [] },
  ],
  "review-workspace": [
    {
      label: "Test the app",
      inactive: ["review", "report"],
      result:
        "Request a password reset and open the link in the workspace inbox.",
    },
    {
      label: "Review code",
      inactive: ["app", "inbox"],
      result:
        "Open the review report to see findings and skipped checks for this commit.",
    },
  ],
  "relay-sessions": [
    {
      label: "Resume",
      inactive: ["review"],
      result:
        "Raycast opens the original Codex conversation with the next prompt ready.",
    },
    {
      label: "Review branch",
      inactive: ["resume"],
      result:
        "A separate read-only session reviews the branch and stays linked to the task.",
    },
  ],
  "block-search": [
    {
      label: "Page types",
      inactive: ["entries", "pages"],
      result:
        "The Management SDK lists every page type where an editor can add the block.",
    },
    {
      label: "Published pages",
      inactive: ["schema", "types"],
      result:
        "The Delivery SDK finds each published use of the block, including its language and field path.",
    },
  ],
};

export function updateChart(
  root: HTMLElement,
  inactive: string[],
  labels: Record<string, string[]>,
) {
  for (const group of root.querySelectorAll<SVGGElement>("g[data-id]")) {
    const id = group.dataset.id!;
    const tokens = id.split("_");
    const endpoints = tokens[0] === "L" ? tokens.slice(1, 3) : [id];
    group.classList.toggle(
      "inactive",
      endpoints.some((node) => inactive.includes(node)),
    );
    const label = labels[id];
    if (!label) continue;
    const lines = group.querySelectorAll("tspan");
    const targets = lines.length ? lines : group.querySelectorAll("text");
    targets.forEach((el, i) => {
      el.textContent = label[i] ?? "";
    });
  }
}

export function animateFlow(
  svg: SVGSVGElement,
  name: string,
  action: "full" | "reset" | "change",
) {
  let steps = stages[name] ?? [];
  if (action === "reset") steps = [["results"], ...steps.slice(1)];
  else if (
    action === "change" &&
    (name === "filter-architecture" || name === "data-pipeline")
  )
    steps = steps.slice(-2);
  const interval = 680;
  steps.forEach((nodes, index) => {
    for (const id of nodes) {
      const box = svg.querySelector(`[data-id="${id}"]:not(.inactive) rect`);
      if (!box) continue;
      const delay = 180 + index * interval + (id === "tools" ? 500 : 0);
      box.animate(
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
        const edge = `[data-id="L_${from}_${id}_0"]:not(.inactive)`;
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
