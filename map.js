// Estados do Brasil — posição em grade (linha, coluna), região e capital.
// A grade aproxima a geografia real do país (8 colunas x 9 linhas).
const STATES = [
  { uf: "RR", name: "Roraima",            capital: "Boa Vista",       region: "norte",         row: 0, col: 3 },
  { uf: "AP", name: "Amapá",              capital: "Macapá",          region: "norte",         row: 0, col: 4 },
  { uf: "AM", name: "Amazonas",           capital: "Manaus",          region: "norte",         row: 1, col: 2 },
  { uf: "PA", name: "Pará",               capital: "Belém",           region: "norte",         row: 1, col: 3 },
  { uf: "MA", name: "Maranhão",           capital: "São Luís",        region: "nordeste",      row: 1, col: 4 },
  { uf: "CE", name: "Ceará",              capital: "Fortaleza",       region: "nordeste",      row: 1, col: 5 },
  { uf: "RN", name: "Rio Grande do Norte",capital: "Natal",           region: "nordeste",      row: 1, col: 6 },
  { uf: "AC", name: "Acre",               capital: "Rio Branco",      region: "norte",         row: 2, col: 1 },
  { uf: "RO", name: "Rondônia",           capital: "Porto Velho",     region: "norte",         row: 2, col: 2 },
  { uf: "TO", name: "Tocantins",          capital: "Palmas",          region: "norte",         row: 2, col: 3 },
  { uf: "PI", name: "Piauí",              capital: "Teresina",        region: "nordeste",      row: 2, col: 4 },
  { uf: "PB", name: "Paraíba",            capital: "João Pessoa",     region: "nordeste",      row: 2, col: 6 },
  { uf: "MT", name: "Mato Grosso",        capital: "Cuiabá",          region: "centro-oeste",  row: 3, col: 2 },
  { uf: "BA", name: "Bahia",              capital: "Salvador",        region: "nordeste",      row: 3, col: 4 },
  { uf: "PE", name: "Pernambuco",         capital: "Recife",          region: "nordeste",      row: 3, col: 6 },
  { uf: "AL", name: "Alagoas",            capital: "Maceió",          region: "nordeste",      row: 3, col: 7 },
  { uf: "MS", name: "Mato Grosso do Sul", capital: "Campo Grande",    region: "centro-oeste",  row: 4, col: 2 },
  { uf: "GO", name: "Goiás",              capital: "Goiânia",         region: "centro-oeste",  row: 4, col: 3 },
  { uf: "DF", name: "Distrito Federal",   capital: "Brasília",        region: "centro-oeste",  row: 4, col: 4 },
  { uf: "SE", name: "Sergipe",            capital: "Aracaju",         region: "nordeste",      row: 4, col: 6 },
  { uf: "MG", name: "Minas Gerais",       capital: "Belo Horizonte",  region: "sudeste",       row: 5, col: 4 },
  { uf: "ES", name: "Espírito Santo",     capital: "Vitória",         region: "sudeste",       row: 5, col: 5 },
  { uf: "SP", name: "São Paulo",          capital: "São Paulo",       region: "sudeste",       row: 6, col: 3 },
  { uf: "RJ", name: "Rio de Janeiro",     capital: "Rio de Janeiro",  region: "sudeste",       row: 6, col: 4 },
  { uf: "PR", name: "Paraná",             capital: "Curitiba",        region: "sul",           row: 7, col: 3 },
  { uf: "SC", name: "Santa Catarina",     capital: "Florianópolis",   region: "sul",           row: 8, col: 3 },
  { uf: "RS", name: "Rio Grande do Sul",  capital: "Porto Alegre",    region: "sul",           row: 8, col: 2 },
];

const REGIONS = {
  "norte":        { label: "Norte",        color: "#2e9e6b" },
  "nordeste":     { label: "Nordeste",     color: "#e8852b" },
  "centro-oeste": { label: "Centro-Oeste", color: "#d8b42c" },
  "sudeste":      { label: "Sudeste",      color: "#2f7bd6" },
  "sul":          { label: "Sul",          color: "#8a4fd1" },
};

const map = document.getElementById("map");
const legend = document.getElementById("legend");
let activeBtn = null;

// Render dos estados como botões posicionados na grade.
for (const s of STATES) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `state region-${s.region}`;
  btn.style.gridRow = s.row + 1;
  btn.style.gridColumn = s.col + 1;
  btn.setAttribute("aria-label", `${s.name} (${s.uf})`);
  btn.innerHTML = `${s.uf}<span class="tip">${s.name}</span>`;
  btn.addEventListener("click", () => select(s, btn));
  map.appendChild(btn);
}

// Render da legenda.
for (const [key, r] of Object.entries(REGIONS)) {
  const item = document.createElement("div");
  item.className = "legend-item";
  item.innerHTML = `<span class="legend-swatch" style="background:${r.color}"></span>${r.label}`;
  legend.appendChild(item);
}

function select(state, btn) {
  if (activeBtn) activeBtn.classList.remove("active");
  btn.classList.add("active");
  activeBtn = btn;

  const region = REGIONS[state.region];
  document.getElementById("panelEmpty").hidden = true;
  document.getElementById("panelContent").hidden = false;
  document.getElementById("panelUf").textContent = state.uf;
  document.getElementById("panelName").textContent = state.name;
  document.getElementById("panelCapital").textContent = state.capital;
  document.getElementById("panelRegionFull").textContent = region.label;
  document.getElementById("panelUf2").textContent = state.uf;

  const tag = document.getElementById("panelRegion");
  tag.textContent = region.label;
  tag.style.background = region.color;
}
