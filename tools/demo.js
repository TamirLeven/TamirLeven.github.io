/* Portfolio demo: open any tool with ?demo to run it on made-up data. The tools themselves are unchanged. */
(function () {
  "use strict";
  const page = location.pathname.split("/").pop();
  const demo = new URLSearchParams(location.search).has("demo");

  const bar = document.createElement("div");
  bar.dir = "ltr";
  bar.style.cssText = "background:#e5f100;color:#14161a;padding:10px 16px;font:600 14px/1.5 system-ui,sans-serif;text-align:center";
  const text = {
    "activity-order-fixer.html": "Sorts a shuffled activity list into its correct order.",
    "f62-project-checker.html": "Checks names against naming rules and suggests fixes.",
    "mcs-link-namer.html": "Gives unnamed model links their names from a report."
  }[page] || "";
  bar.append(demo ? "DEMO with made-up data. " + text + " " : text + " ");
  const link = document.createElement("a");
  link.href = demo ? "../" : (location.search ? location.search + "&demo" : "?demo");
  link.textContent = demo ? "← Back to portfolio" : "▶ Try it with sample data";
  link.style.color = "#14161a";
  bar.append(link);
  document.body.prepend(bar);
  const css = document.createElement("style");
  css.textContent = "#tableWrap{overflow-x:auto}.card,main>*{min-width:0;max-width:100%}.row,.tools,.chips{flex-wrap:wrap}";
  document.head.append(css);
  if (!demo) return;

  function load(inputId, files) {
    const dt = new DataTransfer();
    files.forEach(f => dt.items.add(new File([f[1]], f[0])));
    const input = document.getElementById(inputId);
    input.files = dt.files;
    input.dispatchEvent(new Event("change"));
  }

  if (page === "f62-project-checker.html") {
    document.querySelector('.tab[data-tab="paste"]').click();
    document.getElementById("sample").click();
    document.getElementById("go").click();
  }

  if (page === "activity-order-fixer.html") {
    ["settingsCard", "ignoreCard", "npCard"].forEach(id => document.getElementById(id).style.display = "none");
    const acts = [
      ["Ductwork - 201", "201 - Demo Ventilation"],
      ["Pipework - 153", "153 - Demo Sprinklers"],
      ["Support - 101", "101 - Demo Cooling"],
      ["Concrete Walls - Pour", "Concrete Walls"],
      ["Pipework - 101", "101 - Demo Cooling"],
      ["Conduits - 201", "201 - Demo Ventilation"],
      ["Support - 153", "153 - Demo Sprinklers"],
      ["Ductwork - 101", "101 - Demo Cooling"]
    ].map(a => ({ name: a[0], activity_group: a[1] }));
    load("file", [["ActivitiesDefinitions.json", JSON.stringify({ activities: acts })]]);
  }

  if (page === "mcs-link-namer.html") {
    const links = [["90000001", "Demo Tower - Architecture"], ["90000002", "Demo Tower - Ventilation"],
                   ["90000003", "Demo Tower - Sprinklers"], ["90000004", "Demo Tower - Electrical"]];
    const cls = { group_definitions: { property_values: links.map((l, i) =>
      ({ group_name: i ? l[0] : l[1], match: [l[0]], group_index: i + 1 })) } };
    const rows = links.map((l, i) =>
      "<tr><td>" + (i ? "➕" : "") + "</td><td>" + l[0] + "</td><td>" + l[1] + "</td></tr>").join("");
    const report = "<table><tr><td>Project Name:</td><td>Demo Tower</td></tr><tr><td>Construction Unit:</td><td>CU1</td></tr></table>" +
      "<table><tr><th>Status</th><th>Document ID:</th><th>Link Name:</th></tr>" + rows + "</table>";
    load("pick", [["classification.json", JSON.stringify(cls)], ["MCS_demo.html", report]]);
  }
})();
