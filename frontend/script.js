const pcosResponses = [
  { label: "No", count: 4376, className: "no" },
  { label: "Yes", count: 425, className: "yes" },
  { label: "Don't know", count: 39, className: "unknown" },
  { label: "Refused", count: 14, className: "unknown" },
  { label: "Missing", count: 1, className: "missing" },
];

const pcosRecodeRules = [
  { raw: "1.0", meaning: "Yes", clean: "1", status: "Kept" },
  { raw: "5.0", meaning: "No", clean: "0", status: "Kept" },
  { raw: "8.0", meaning: "Don't know", clean: "Missing", status: "Excluded from outcome analysis" },
  { raw: "9.0", meaning: "Refused", clean: "Missing", status: "Excluded from outcome analysis" },
  { raw: "NaN", meaning: "Missing/not recorded", clean: "Missing", status: "Excluded from outcome analysis" },
];

const columns = [
  {
    name: "CaseID",
    category: "identity",
    role: "Identifier",
    why: "Checks respondent uniqueness and keeps records traceable during validation.",
  },
  {
    name: "AGER",
    category: "identity",
    role: "Inclusion and predictor",
    why: "Filters the analytic sample to women ages 20-49 and supports age-adjusted comparisons.",
  },
  {
    name: "PCOS",
    category: "health",
    role: "Outcome",
    why: "Captures reported prior diagnosis of polycystic ovarian syndrome.",
  },
  {
    name: "HISPRACE2",
    category: "identity",
    role: "Demographics",
    why: "Enables comparisons across race and Hispanic-origin groups.",
  },
  {
    name: "HIEDUC",
    category: "identity",
    role: "Socioeconomic",
    why: "Represents educational attainment as a socioeconomic factor.",
  },
  {
    name: "POVERTY",
    category: "identity",
    role: "Socioeconomic",
    why: "Measures family income relative to the federal poverty threshold.",
  },
  {
    name: "CURR_INS",
    category: "access",
    role: "Healthcare access",
    why: "Identifies whether current insurance coverage is associated with reported PCOS diagnosis.",
  },
  {
    name: "MED_COST",
    category: "access",
    role: "Healthcare access",
    why: "Captures whether cost prevented a doctor visit in the last 12 months.",
  },
  {
    name: "BMIcat",
    category: "health",
    role: "Metabolic health",
    why: "Adds body mass index category, a key metabolic health characteristic.",
  },
  {
    name: "DIABETES",
    category: "health",
    role: "Metabolic health",
    why: "Tracks lifetime diabetes diagnosis as a related metabolic condition.",
  },
  {
    name: "GESTDIAB",
    category: "health",
    role: "Metabolic health",
    why: "Separates diabetes timing around pregnancy for more precise interpretation.",
  },
  {
    name: "OVUPROB",
    category: "reproductive",
    role: "Reproductive history",
    why: "Represents ovulation or menstrual problems, which are clinically relevant to PCOS patterns.",
  },
  {
    name: "MENSREG",
    category: "reproductive",
    role: "Menstrual history",
    why: "Captures time after menarche until periods became regular.",
  },
  {
    name: "MENARCHE",
    category: "reproductive",
    role: "Menstrual history",
    why: "Adds age at first menstrual period as a reproductive timing variable.",
  },
  {
    name: "INFERT",
    category: "reproductive",
    role: "Reproductive outcome",
    why: "Shows whether infertility status differs by reported prior PCOS diagnosis.",
  },
  {
    name: "FECUND",
    category: "reproductive",
    role: "Reproductive outcome",
    why: "Adds fecundity status for reproductive health context.",
  },
  {
    name: "HLPPRG",
    category: "access",
    role: "Care outcome",
    why: "Identifies medical help received to get pregnant, connecting diagnosis patterns to care use.",
  },
  {
    name: "PARITY",
    category: "reproductive",
    role: "Reproductive history",
    why: "Counts live births as a core reproductive history variable.",
  },
  {
    name: "WGT2022_2023",
    category: "design",
    role: "Survey design",
    why: "Provides final survey weights for population-representative estimates.",
  },
  {
    name: "VEST",
    category: "design",
    role: "Survey design",
    why: "Identifies variance estimation strata for correct standard errors.",
  },
  {
    name: "VECL",
    category: "design",
    role: "Survey design",
    why: "Identifies variance estimation clusters for correct standard errors.",
  },
];

function renderChart() {
  const chart = document.querySelector("#pcos-chart");
  const max = Math.max(...pcosResponses.map((item) => item.count));

  chart.innerHTML = pcosResponses
    .map((item) => {
      const width = Math.max((item.count / max) * 100, 1);
      return `
        <div class="bar-row">
          <span class="bar-label">${item.label}</span>
          <span class="bar-track" aria-hidden="true">
            <span class="bar-fill ${item.className}" style="width: ${width}%"></span>
          </span>
          <span class="bar-value">${item.count.toLocaleString()}</span>
        </div>
      `;
    })
    .join("");
}

function renderRecodeRules() {
  const list = document.querySelector("#recode-list");

  list.innerHTML = pcosRecodeRules
    .map((rule) => `
      <div class="recode-row">
        <span class="raw-code">${rule.raw}</span>
        <span>${rule.meaning}</span>
        <span class="clean-code">${rule.clean}</span>
        <span class="status">${rule.status}</span>
      </div>
    `)
    .join("");
}

function renderColumns(filter = "all") {
  const grid = document.querySelector("#column-grid");
  const visibleColumns = filter === "all"
    ? columns
    : columns.filter((column) => column.category === filter);

  grid.innerHTML = visibleColumns
    .map((column) => `
      <article class="column-card">
        <div class="column-meta">
          <span class="column-name">${column.name}</span>
          <span class="tag ${column.category}">${column.role}</span>
        </div>
        <p>${column.why}</p>
      </article>
    `)
    .join("");
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderColumns(button.dataset.filter);
  });
});

renderChart();
renderRecodeRules();
renderColumns();
