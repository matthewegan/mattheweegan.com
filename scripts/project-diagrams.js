import { writeFile } from "node:fs/promises";
import { render } from "pele";

const diagrams = {
  "sso-mcp": `
    connect["AI assistant"] --> sso["SSO Nextgen<br/>sign-in"]
    sso -->|Staff roles| mcp["MCP checks<br/>tool access"]
    mcp -->|All staff| guides["Reporting<br/>guides"]
    mcp -->|Live access| tools["Redshift and<br/>HubSpot tools"]
    class mcp focus`,
  "review-workspace": `
    commit["Pull request<br/>commit"] --> workspace["Review<br/>workspace"]
    workspace --> app["Running app"] --> inbox["Test inbox"]
    workspace --> review["Code review"] --> report["Findings for<br/>this commit"]
    class workspace focus`,
  "relay-sessions": `
    main["Session on<br/>main"] --> project["Project in<br/>Raycast"]
    feature["Session on a<br/>feature branch"] --> project
    project --> resume["Resume<br/>session"]
    project --> review["Review<br/>branch"]
    class project focus`,
  "block-search": `
    block["Select a block"] --> schema["Management<br/>SDK"] --> types["Allowed<br/>page types"]
    block --> entries["Delivery<br/>SDK"] --> pages["Published<br/>matches"]
    class block focus`,
  "component-architecture": `
    page["Page<br/>settings"] --> core["WidgetCore"]
    data["LeagueApps<br/>programs"] --> core
    core --> controls["Search, sort<br/>& filters"]
    core --> view["Table or<br/>cards"]
    class core focus`,
  "data-pipeline": `
    sites["LeagueApps<br/>sites"] --> clean["Remove<br/>duplicates"]
    clean --> group["Group<br/>sessions"]
    group --> filter["Filter"] & search["Search"] & sort["Sort"]
    filter & search & sort --> result["Page of<br/>results"]
    class group focus`,
  "filter-architecture": `
    all["All sports"] --> page["Soccer page"]
    page --> options["Available ages<br/>and seasons"]
    options --> selection["Age 8, spring"]
    selection --> results["Matching<br/>soccer sessions"]
    results -->|Reset| page
    class page focus`,
};

const theme = `
  .pele {
    --pele-fg: #173c45;
    --pele-line: #a43122;
    --pele-border: #173c45;
    --pele-surface: #fffdf6;
    --pele-bg: #e6ece6;
    --pele-radius: 2px;
  }
  .pele-label { font-weight: 500; }
`;

for (const [name, chart] of Object.entries(diagrams)) {
  const source = `---
config:
  flowchart:
    nodeSpacing: 12
    rankSpacing: 30
    padding: 10
---
flowchart LR
    classDef focus fill:#e9b94f,color:#173c45,stroke:#173c45,stroke-width:2px
${chart}`;

  for (const [suffix, maxWidth] of [
    ["", 760],
    ["-mobile", 270],
  ]) {
    const { svg } = render(source, {
      maxWidth,
      fontFamily: "Arial, sans-serif",
      fontSize: 17,
      padding: 5,
    });
    const file = new URL(
      `../public/images/work/${name}${suffix}.svg`,
      import.meta.url,
    );
    await writeFile(
      file,
      svg.replace("</svg>", `<style>${theme}</style></svg>\n`),
    );
  }
}
