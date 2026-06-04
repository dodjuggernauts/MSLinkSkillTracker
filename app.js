const STORAGE_KEY = "maplestory-link-skill-roster-v1";

const linkSkills = [
  { id: "explorer-warrior", name: "Invincible Belief", family: "Explorer Warrior", maxLevel: 9, shared: true, source: "Hero, Paladin, Dark Knight" },
  { id: "explorer-magician", name: "Empirical Knowledge", family: "Explorer Magician", maxLevel: 9, shared: true, source: "Arch Mage (Fire, Poison), Arch Mage (Ice, Lightning), Bishop" },
  { id: "explorer-bowman", name: "Adventurer's Curiosity", family: "Explorer Bowman", maxLevel: 9, shared: true, source: "Bow Master, Marksman, Pathfinder" },
  { id: "explorer-thief", name: "Thief's Cunning", family: "Explorer Thief", maxLevel: 9, shared: true, source: "Night Lord, Shadower, Dual Blade" },
  { id: "explorer-pirate", name: "Pirate Blessing", family: "Explorer Pirate", maxLevel: 9, shared: true, source: "Buccaneer, Corsair, Cannoneer" },
  { id: "cygnus", name: "Cygnus Blessing", family: "Cygnus Knights", maxLevel: 15, shared: true, source: "Dawn Warrior, Blaze Wizard, Wind Archer, Night Walker, Thunder Breaker" },
  { id: "resistance", name: "Spirit of Freedom", family: "Resistance", maxLevel: 12, shared: true, source: "Battle Mage, Wild Hunter, Mechanic, Blaster" },
  { id: "mihile", name: "Knight's Watch", family: "Cygnus Knights", maxLevel: 3 },
  { id: "aran", name: "Combo Kill Blessing", family: "Heroes", maxLevel: 3 },
  { id: "evan", name: "Rune Persistence", family: "Heroes", maxLevel: 3 },
  { id: "luminous", name: "Light Wash", family: "Heroes", maxLevel: 3 },
  { id: "mercedes", name: "Elven Blessing", family: "Heroes", maxLevel: 3 },
  { id: "phantom", name: "Phantom Instinct", family: "Heroes", maxLevel: 3 },
  { id: "shade", name: "Close Call", family: "Heroes", maxLevel: 3 },
  { id: "xenon", name: "Hybrid Logic", family: "Resistance", maxLevel: 3 },
  { id: "demon-slayer", name: "Fury Unleashed", family: "Resistance", maxLevel: 3 },
  { id: "demon-avenger", name: "Wild Rage", family: "Resistance", maxLevel: 3 },
  { id: "kaiser", name: "Iron Will", family: "Nova", maxLevel: 3 },
  { id: "kain", name: "Time to Prepare", family: "Nova", maxLevel: 3 },
  { id: "cadena", name: "Unfair Advantage", family: "Nova", maxLevel: 3 },
  { id: "angelic-buster", name: "Terms and Conditions", family: "Nova", maxLevel: 3 },
  { id: "zero", name: "Rhinne's Blessing", family: "Transcendent", maxLevel: 6, special: "Zero's link skill is leveled through story quests, not only character level." },
  { id: "kinesis", name: "Judgment", family: "Friends World", maxLevel: 3 },
  { id: "adele", name: "Noble Fire", family: "Flora", maxLevel: 3 },
  { id: "illium", name: "Tide of Battle", family: "Flora", maxLevel: 3 },
  { id: "khali", name: "Innate Gift", family: "Flora", maxLevel: 3 },
  { id: "ark", name: "Solus", family: "Flora", maxLevel: 3 },
  { id: "lara", name: "Nature's Friend", family: "Anima", maxLevel: 3 },
  { id: "hoyoung", name: "Bravado", family: "Anima", maxLevel: 3 },
  { id: "ren", name: "Grounded Body", family: "Anima", maxLevel: 3 },
  { id: "hayato", name: "Moonlit Blade Learnings", family: "Sengoku", maxLevel: 3 },
  { id: "kanna", name: "Elementalism", family: "Sengoku", maxLevel: 3 },
  { id: "lynn", name: "Focus Spirit", family: "Jianghu", maxLevel: 3 },
  { id: "mo-xuan", name: "Qi Cultivation", family: "Jianghu", maxLevel: 3 },
  { id: "sia-astelle", name: "Guiding Stars", family: "Shine", maxLevel: 3 }
];

const classes = [
  { name: "Hero", skillId: "explorer-warrior" },
  { name: "Paladin", skillId: "explorer-warrior" },
  { name: "Dark Knight", skillId: "explorer-warrior" },
  { name: "Arch Mage (Fire, Poison)", skillId: "explorer-magician" },
  { name: "Arch Mage (Ice, Lightning)", skillId: "explorer-magician" },
  { name: "Bishop", skillId: "explorer-magician" },
  { name: "Bow Master", skillId: "explorer-bowman" },
  { name: "Marksman", skillId: "explorer-bowman" },
  { name: "Pathfinder", skillId: "explorer-bowman" },
  { name: "Night Lord", skillId: "explorer-thief" },
  { name: "Shadower", skillId: "explorer-thief" },
  { name: "Dual Blade", skillId: "explorer-thief" },
  { name: "Buccaneer", skillId: "explorer-pirate" },
  { name: "Corsair", skillId: "explorer-pirate" },
  { name: "Cannoneer", skillId: "explorer-pirate" },
  { name: "Dawn Warrior", skillId: "cygnus" },
  { name: "Blaze Wizard", skillId: "cygnus" },
  { name: "Wind Archer", skillId: "cygnus" },
  { name: "Night Walker", skillId: "cygnus" },
  { name: "Thunder Breaker", skillId: "cygnus" },
  { name: "Mihile", skillId: "mihile" },
  { name: "Aran", skillId: "aran" },
  { name: "Evan", skillId: "evan" },
  { name: "Luminous", skillId: "luminous" },
  { name: "Mercedes", skillId: "mercedes" },
  { name: "Phantom", skillId: "phantom" },
  { name: "Shade (Eunwol)", skillId: "shade" },
  { name: "Battle Mage", skillId: "resistance" },
  { name: "Wild Hunter", skillId: "resistance" },
  { name: "Mechanic", skillId: "resistance" },
  { name: "Blaster", skillId: "resistance" },
  { name: "Xenon", skillId: "xenon" },
  { name: "Demon Slayer", skillId: "demon-slayer" },
  { name: "Demon Avenger", skillId: "demon-avenger" },
  { name: "Kaiser", skillId: "kaiser" },
  { name: "Kain", skillId: "kain" },
  { name: "Cadena", skillId: "cadena" },
  { name: "Angelic Buster", skillId: "angelic-buster" },
  { name: "Zero", skillId: "zero" },
  { name: "Kinesis", skillId: "kinesis" },
  { name: "Adele", skillId: "adele" },
  { name: "Illium", skillId: "illium" },
  { name: "Khali", skillId: "khali" },
  { name: "Ark", skillId: "ark" },
  { name: "Lara", skillId: "lara" },
  { name: "Hoyoung", skillId: "hoyoung" },
  { name: "Ren", skillId: "ren" },
  { name: "Hayato", skillId: "hayato" },
  { name: "Kanna", skillId: "kanna" },
  { name: "Lynn", skillId: "lynn" },
  { name: "Mo Xuan", skillId: "mo-xuan" },
  { name: "Sia Astelle", skillId: "sia-astelle" }
];

const skillDetails = {
  "explorer-warrior": {
    description: "Automatic emergency healing when HP drops low.",
    effects: ["Heals 20% Max HP each second for 3 sec. Cooldown: 410 sec.", "Heals 23% Max HP each second for 3 sec. Cooldown: 370 sec.", "Heals 26% Max HP each second for 3 sec. Cooldown: 330 sec.", "Heals 29% Max HP each second for 3 sec. Cooldown: 290 sec.", "Heals 32% Max HP each second for 3 sec. Cooldown: 250 sec.", "Heals 35% Max HP each second for 3 sec. Cooldown: 210 sec.", "Heals 38% Max HP each second for 3 sec. Cooldown: 170 sec.", "Heals 41% Max HP each second for 3 sec. Cooldown: 130 sec.", "Heals 44% Max HP each second for 3 sec. Cooldown: 90 sec."]
  },
  "explorer-magician": {
    description: "Chance to mark the highest-HP enemy hit, increasing damage and IED against it.",
    effects: ["15% mark chance; +1% damage and +1% IED per stack, up to 3 stacks.", "17% mark chance; +1% damage and +1% IED per stack, up to 3 stacks.", "19% mark chance; +2% damage and +2% IED per stack, up to 3 stacks.", "21% mark chance; +2% damage and +2% IED per stack, up to 3 stacks.", "23% mark chance; +3% damage and +3% IED per stack, up to 3 stacks.", "25% mark chance; +3% damage and +3% IED per stack, up to 3 stacks.", "27% mark chance; +4% damage and +4% IED per stack, up to 3 stacks.", "29% mark chance; +4% damage and +4% IED per stack, up to 3 stacks.", "31% mark chance; +5% damage and +5% IED per stack, up to 3 stacks."]
  },
  "explorer-bowman": {
    description: "Critical Rate and Monster Collection chance.",
    effects: ["Monster Collection chance +10%, Critical Rate +3%.", "Monster Collection chance +15%, Critical Rate +4%.", "Monster Collection chance +20%, Critical Rate +6%.", "Monster Collection chance +25%, Critical Rate +7%.", "Monster Collection chance +30%, Critical Rate +9%.", "Monster Collection chance +35%, Critical Rate +10%.", "Monster Collection chance +40%, Critical Rate +12%.", "Monster Collection chance +45%, Critical Rate +13%.", "Monster Collection chance +50%, Critical Rate +15%."]
  },
  "explorer-thief": {
    description: "Damage buff after debuffing an enemy.",
    effects: ["Damage +3% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +6% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +9% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +12% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +15% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +18% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +21% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +24% for 10 sec after debuffing. Cooldown: 20 sec.", "Damage +27% for 10 sec after debuffing. Cooldown: 20 sec."]
  },
  "explorer-pirate": {
    description: "All stats, HP/MP, and flat damage reduction.",
    effects: ["All stats +20, Max HP/MP +350, damage taken -5%.", "All stats +30, Max HP/MP +525, damage taken -7%.", "All stats +40, Max HP/MP +700, damage taken -9%.", "All stats +50, Max HP/MP +875, damage taken -11%.", "All stats +60, Max HP/MP +1050, damage taken -13%.", "All stats +70, Max HP/MP +1225, damage taken -15%.", "All stats +80, Max HP/MP +1400, damage taken -17%.", "All stats +90, Max HP/MP +1575, damage taken -19%.", "All stats +100, Max HP/MP +1750, damage taken -21%."]
  },
  cygnus: {
    description: "Attack, Magic ATT, status resistance, and elemental resistance.",
    effects: ["ATT/Magic ATT +7, Status Resistance +2, Elemental Resistance +1%.", "ATT/Magic ATT +9, Status Resistance +3, Elemental Resistance +3%.", "ATT/Magic ATT +11, Status Resistance +4, Elemental Resistance +4%.", "ATT/Magic ATT +13, Status Resistance +6, Elemental Resistance +6%.", "ATT/Magic ATT +15, Status Resistance +7, Elemental Resistance +7%.", "ATT/Magic ATT +17, Status Resistance +9, Elemental Resistance +9%.", "ATT/Magic ATT +19, Status Resistance +10, Elemental Resistance +10%.", "ATT/Magic ATT +21, Status Resistance +12, Elemental Resistance +12%.", "ATT/Magic ATT +23, Status Resistance +13, Elemental Resistance +13%.", "ATT/Magic ATT +25, Status Resistance +15, Elemental Resistance +15%.", "ATT/Magic ATT +27, Status Resistance +16, Elemental Resistance +16%.", "ATT/Magic ATT +29, Status Resistance +18, Elemental Resistance +18%.", "ATT/Magic ATT +31, Status Resistance +19, Elemental Resistance +19%.", "ATT/Magic ATT +33, Status Resistance +21, Elemental Resistance +21%.", "ATT/Magic ATT +35, Status Resistance +22, Elemental Resistance +22%."]
  },
  mihile: { description: "Active buff that grants Status Resistance.", effects: ["10 sec duration, Status Resistance +100. Cooldown: 120 sec.", "15 sec duration, Status Resistance +100. Cooldown: 120 sec.", "20 sec duration, Status Resistance +100. Cooldown: 120 sec."] },
  aran: { description: "More EXP from Combo Kill Marbles.", effects: ["Combo Kill Marble EXP +400%.", "Combo Kill Marble EXP +650%.", "Combo Kill Marble EXP +900%."] },
  evan: { description: "Longer Rune buff duration.", effects: ["Rune Duration +30%.", "Rune Duration +50%.", "Rune Duration +70%."] },
  luminous: { description: "Ignore Enemy Defense.", effects: ["IED +10%.", "IED +15%.", "IED +20%."] },
  mercedes: { description: "Permanent EXP gain plus an Elluel return skill.", effects: ["EXP +10%; returns to Elluel. Cooldown: 1800 sec.", "EXP +15%; returns to Elluel. Cooldown: 1800 sec.", "EXP +20%; returns to Elluel. Cooldown: 1800 sec."] },
  phantom: { description: "Critical Rate.", effects: ["Critical Rate +10%.", "Critical Rate +15%.", "Critical Rate +20%."] },
  shade: { description: "Chance to survive a fatal hit.", effects: ["Fatal attack survival chance 5%.", "Fatal attack survival chance 10%.", "Fatal attack survival chance 15%."] },
  resistance: { description: "Invincibility after being revived.", effects: ["1 sec invincibility after revive.", "2 sec invincibility after revive.", "3 sec invincibility after revive.", "4 sec invincibility after revive.", "5 sec invincibility after revive.", "6 sec invincibility after revive.", "7 sec invincibility after revive.", "8 sec invincibility after revive.", "9 sec invincibility after revive.", "10 sec invincibility after revive.", "11 sec invincibility after revive.", "12 sec invincibility after revive."] },
  xenon: { description: "All Stat percentage.", effects: ["All Stats +5%.", "All Stats +10%.", "All Stats +15%."] },
  "demon-slayer": { description: "Boss Damage.", effects: ["Boss Damage +10%.", "Boss Damage +15%.", "Boss Damage +20%."] },
  "demon-avenger": { description: "Damage.", effects: ["Damage +5%.", "Damage +10%.", "Damage +15%."] },
  kaiser: { description: "Max HP.", effects: ["Max HP +10%.", "Max HP +15%.", "Max HP +20%."] },
  kain: { description: "Stacking preparation buff that increases damage after kills or boss hits.", effects: ["At 5 stacks, Damage +9% for 20 sec. Cooldown: 40 sec.", "At 5 stacks, Damage +17% for 20 sec. Cooldown: 40 sec.", "At 5 stacks, Damage +25% for 20 sec. Cooldown: 40 sec."] },
  cadena: { description: "Extra damage to lower-level targets and enemies with abnormal statuses.", effects: ["Damage +3% to weaker targets; +3% to statused monsters.", "Damage +6% to weaker targets; +6% to statused monsters.", "Damage +9% to weaker targets; +9% to statused monsters."] },
  "angelic-buster": { description: "Active burst damage buff.", effects: ["Damage +30% for 10 sec. Cooldown: 90 sec.", "Damage +45% for 10 sec. Cooldown: 60 sec.", "Damage +60% for 10 sec. Cooldown: 60 sec."] },
  zero: { description: "Incoming damage reduction and IED; leveled through Zero story quests.", effects: ["Damage taken -3%, IED +2%.", "Damage taken -6%, IED +4%.", "Damage taken -9%, IED +6%.", "Damage taken -12%, IED +8%.", "Damage taken -15%, IED +10%.", "Damage taken -18%, IED +12%."] },
  kinesis: { description: "Critical Damage.", effects: ["Critical Damage +2%.", "Critical Damage +4%.", "Critical Damage +6%."] },
  adele: { description: "Boss Damage plus more damage based on party members on the same map.", effects: ["Boss Damage +2%; party-based damage up to +4%.", "Boss Damage +4%; party-based damage up to +8%.", "Boss Damage +6%; party-based damage up to +12%."] },
  illium: { description: "Damage stacks after moving a certain distance.", effects: ["Up to 4 stacks; Damage +2% per stack for 10 sec.", "Up to 4 stacks; Damage +3% per stack for 10 sec.", "Up to 4 stacks; Damage +4% per stack for 10 sec."] },
  khali: { description: "Damage plus HP/MP recovery while attacking.", effects: ["Damage +3%; recover 1% Max HP/MP per sec for 5 sec. Cooldown: 30 sec.", "Damage +5%; recover 2% Max HP/MP per sec for 5 sec. Cooldown: 30 sec.", "Damage +7%; recover 3% Max HP/MP per sec for 5 sec. Cooldown: 30 sec."] },
  ark: { description: "Stacking damage while combat is maintained.", effects: ["Damage +1%, plus +1% per stack, up to 5 stacks.", "Damage +1%, plus +2% per stack, up to 5 stacks.", "Damage +1%, plus +3% per stack, up to 5 stacks."] },
  lara: { description: "Damage plus bonus damage against normal monsters after defeating enough normal monsters.", effects: ["Damage +3%; Normal Monster Damage +7% for 30 sec after activation.", "Damage +5%; Normal Monster Damage +11% for 30 sec after activation.", "Damage +7%; Normal Monster Damage +15% for 30 sec after activation."] },
  hoyoung: { description: "IED and extra damage against full-HP enemies.", effects: ["IED +5%, Damage +9% against enemies at 100% HP.", "IED +10%, Damage +14% against enemies at 100% HP.", "IED +15%, Damage +19% against enemies at 100% HP."] },
  ren: { description: "Reduces incoming damage, including percentage HP attacks.", effects: ["Incoming damage -2%.", "Incoming damage -4%.", "Incoming damage -6%."] },
  hayato: { description: "Critical Damage when Critical Rate and Critical Damage thresholds are met.", effects: ["Critical Damage +3% if Critical Rate is 100%+ and Critical Damage is 50%+.", "Critical Damage +5% if Critical Rate is 100%+ and Critical Damage is 50%+.", "Critical Damage +7% if Critical Rate is 100%+ and Critical Damage is 50%+."] },
  kanna: { description: "Damage buff after using enough attack skills.", effects: ["After 40 attack-skill uses, Damage +10% for 12 sec.", "After 40 attack-skill uses, Damage +15% for 12 sec.", "After 40 attack-skill uses, Damage +20% for 12 sec."] },
  lynn: { description: "Boss Damage, Critical Rate, Max HP, and Max MP.", effects: ["Boss Damage +4%, Critical Rate +4%, Max HP/MP +3%.", "Boss Damage +7%, Critical Rate +7%, Max HP/MP +4%.", "Boss Damage +10%, Critical Rate +10%, Max HP/MP +5%."] },
  "mo-xuan": { description: "Boss Damage plus stacking boss damage from repeated boss attacks.", effects: ["Boss Damage +2%; boss-hit stacks up to +6% total.", "Boss Damage +4%; boss-hit stacks up to +12% total.", "Boss Damage +6%; boss-hit stacks up to +18% total."] },
  "sia-astelle": { description: "Buff Duration and Critical Damage.", effects: ["Buff Duration +4%, Critical Damage +1%.", "Buff Duration +7%, Critical Damage +2%.", "Buff Duration +10%, Critical Damage +3%."] }
};

const categories = [
  { id: "priority", label: "Starting Priority", tone: "gold", description: "Useful account-building links to make early progression smoother.", skillIds: ["mercedes", "aran", "evan", "kinesis", "luminous", "demon-avenger", "phantom", "hayato"] },
  { id: "training", label: "Training", tone: "green", description: "Recommended links for EXP rate, one-shot consistency, and mobbing damage.", skillIds: ["mercedes", "aran", "evan", "kinesis", "ark", "demon-avenger", "hayato", "lara", "xenon", "explorer-pirate", "cygnus", "kanna"] },
  { id: "bossing", label: "Bossing", tone: "red", description: "Recommended bossing links in guide order, from highest to lowest priority.", skillIds: ["mo-xuan", "hayato", "kinesis", "angelic-buster", "demon-slayer", "kanna", "cadena", "explorer-magician", "ark", "xenon", "explorer-thief", "demon-avenger"] },
  { id: "archer", label: "Archer Bossing", tone: "blue", description: "Bossing options called out for archer classes and critical-rate scaling.", skillIds: ["mo-xuan", "hayato", "kinesis", "angelic-buster", "demon-slayer", "kanna", "cadena", "explorer-magician", "ark", "xenon", "lynn", "phantom"] },
  { id: "situational", label: "Situational", tone: "purple", description: "Swap-ins for IED, party play, or when a preset overlaps your current class.", skillIds: ["luminous", "adele", "kain", "hoyoung", "sia-astelle"] },
  { id: "survivability", label: "Survivability", tone: "teal", description: "Defensive and healing links for learning bosses or reducing deaths.", skillIds: ["resistance", "explorer-warrior", "ren", "shade", "khali", "zero"] }
];

const presets = [
  { id: "training", label: "Training Preset", categoryId: "training", skillIds: categories.find((category) => category.id === "training").skillIds },
  { id: "bossing", label: "Bossing Preset", categoryId: "bossing", skillIds: categories.find((category) => category.id === "bossing").skillIds }
];

const skillById = Object.fromEntries(linkSkills.map((skill) => [skill.id, skill]));
const classByName = Object.fromEntries(classes.map((job) => [job.name, job]));
const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]));
const categoriesBySkillId = categories.reduce((map, category) => {
  category.skillIds.forEach((skillId) => {
    if (!map[skillId]) map[skillId] = [];
    map[skillId].push(category);
  });
  return map;
}, {});

let roster = loadRoster();
let sortState = { key: "name", direction: "asc" };

const form = document.querySelector("#character-form");
const nameInput = document.querySelector("#character-name");
const classSelect = document.querySelector("#character-class");
const levelInput = document.querySelector("#character-level");
const rosterBody = document.querySelector("#roster-body");
const emptyState = document.querySelector("#empty-state");
const progressFilter = document.querySelector("#progress-filter");
const importInput = document.querySelector("#import-roster");

populateClassSelect(classSelect);
populateCategoryFilter();
render();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const className = classSelect.value;
  const level = clampLevel(levelInput.value);

  if (!name || !className) return;

  const existing = roster.find((character) => character.name.toLowerCase() === name.toLowerCase());
  if (existing) {
    existing.className = className;
    existing.level = level;
  } else {
    roster.push({ id: crypto.randomUUID(), name, className, level });
  }

  nameInput.value = "";
  levelInput.value = "1";
  persistAndRender();
});

document.querySelector("#export-roster").addEventListener("click", exportRoster);

importInput.addEventListener("change", importRoster);

document.querySelector("#clear-roster").addEventListener("click", () => {
  if (!roster.length) return;
  if (confirm("Clear every tracked character?")) {
    roster = [];
    persistAndRender();
  }
});

progressFilter.addEventListener("change", renderProgress);

document.querySelectorAll(".sort-button").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    const direction = sortState.key === key && sortState.direction === "asc" ? "desc" : "asc";
    sortState = { key, direction };
    renderRoster();
  });
});

function populateClassSelect(select, selected = "") {
  select.innerHTML = classes
    .map((job) => `<option value="${escapeHtml(job.name)}"${job.name === selected ? " selected" : ""}>${escapeHtml(job.name)}</option>`)
    .join("");
}

function render() {
  renderRoster();
  renderPresets();
  renderProgress();
  renderSummary();
}

function renderRoster() {
  updateSortIndicators();
  emptyState.classList.toggle("is-hidden", roster.length > 0);
  rosterBody.innerHTML = getSortedRoster()
    .map((character) => {
      const job = classByName[character.className] || classes[0];
      const skill = skillById[job.skillId];
      const characterLinkLevel = getCharacterLinkLevel(character);
      const classOptions = classes
        .map((option) => `<option value="${escapeHtml(option.name)}"${option.name === character.className ? " selected" : ""}>${escapeHtml(option.name)}</option>`)
        .join("");

      return `
        <tr data-id="${character.id}">
          <td><input data-field="name" value="${escapeHtml(character.name)}" aria-label="Character name"></td>
          <td><select data-field="className" aria-label="Class">${classOptions}</select></td>
          <td><input data-field="level" type="number" min="1" max="300" value="${character.level}" aria-label="Level"></td>
          <td><span class="link-pill">${escapeHtml(skill.name)}</span>${renderSkillInfo(skill, characterLinkLevel)}</td>
          <td><span class="status-pill ${characterLinkLevel >= skill.maxLevel ? "maxed" : "partial"}">Lv. ${characterLinkLevel} / ${skill.maxLevel}</span></td>
          <td><button class="delete-action" type="button" aria-label="Delete ${escapeHtml(character.name)}">x</button></td>
        </tr>
      `;
    })
    .join("");

  rosterBody.querySelectorAll("input, select").forEach((field) => {
    field.addEventListener("change", updateCharacterField);
  });

  rosterBody.querySelectorAll(".delete-action").forEach((button) => {
    button.addEventListener("click", (event) => {
      const row = event.target.closest("tr");
      roster = roster.filter((character) => character.id !== row.dataset.id);
      persistAndRender();
    });
  });
}

function updateSortIndicators() {
  document.querySelectorAll(".sort-button").forEach((button) => {
    const sortValue = button.dataset.sort === sortState.key
      ? sortState.direction === "asc" ? "ascending" : "descending"
      : "none";
    button.setAttribute("aria-sort", sortValue);
    button.setAttribute("aria-label", `Sort by ${button.textContent.trim()} ${sortValue === "ascending" ? "descending" : "ascending"}`);
  });
}

function getSortedRoster() {
  const direction = sortState.direction === "asc" ? 1 : -1;
  return roster.slice().sort((a, b) => {
    const aValue = getSortValue(a, sortState.key);
    const bValue = getSortValue(b, sortState.key);

    if (typeof aValue === "number" && typeof bValue === "number") {
      return (aValue - bValue) * direction;
    }

    return String(aValue).localeCompare(String(bValue), undefined, { sensitivity: "base", numeric: true }) * direction;
  });
}

function getSortValue(character, key) {
  const job = classByName[character.className];
  const skill = job ? skillById[job.skillId] : null;

  if (key === "level") return Number(character.level) || 0;
  if (key === "skill") return skill?.name || "";
  if (key === "linkLevel") return getCharacterLinkLevel(character);
  if (key === "className") return character.className || "";
  return character.name || "";
}

function renderProgress() {
  const aggregatesById = Object.fromEntries(getSkillAggregates().map((skill) => [skill.id, skill]));
  const filter = progressFilter.value;
  const visibleCategories = filter === "all" ? categories : categories.filter((category) => category.id === filter);

  document.querySelector("#link-progress").innerHTML = visibleCategories
    .map((category, index) => {
      const skills = category.skillIds.map((skillId) => aggregatesById[skillId]).filter(Boolean);
      const ownedCount = skills.filter((skill) => skill.level > 0).length;
      const open = filter !== "all" || index < 2 ? " open" : "";
      const cards = skills.map((skill) => renderSkillCard(skill)).join("");

      return `
        <details class="category-section"${open}>
          <summary>
            <span class="category-summary-text">
              ${renderCategoryBadge(category)}
              <span>${ownedCount} / ${skills.length} owned</span>
            </span>
            <span>${escapeHtml(category.description)}</span>
          </summary>
          <div class="category-body">${cards}</div>
        </details>
      `;
    })
    .join("");
}

function renderPresets() {
  const aggregatesById = Object.fromEntries(getSkillAggregates().map((skill) => [skill.id, skill]));

  document.querySelector("#preset-grid").innerHTML = presets
    .map((preset) => {
      const category = categoryById[preset.categoryId];
      const skills = preset.skillIds.map((skillId) => aggregatesById[skillId]).filter(Boolean);
      const readyCount = skills.filter((skill) => skill.level > 0).length;
      const percentage = Math.round((readyCount / skills.length) * 100);
      const items = skills.map((skill) => renderPresetItem(skill)).join("");

      return `
        <article class="preset-card">
          <header>
            <div>
              <h3>${escapeHtml(preset.label)}</h3>
              <div class="badge-row">${renderCategoryBadge(category)}</div>
            </div>
            <span class="status-pill ${readyCount === skills.length ? "maxed" : "partial"}">${readyCount} / ${skills.length}</span>
          </header>
          <div class="preset-meter">
            <div class="progress-track" aria-hidden="true">
              <div class="progress-fill" style="width: ${percentage}%"></div>
            </div>
          </div>
          <div class="preset-list">${items}</div>
        </article>
      `;
    })
    .join("");
}

function renderPresetItem(skill) {
  const status = getPresetStatus(skill);
  const contributors = skill.contributors.length ? skill.contributors.join(", ") : "Missing";
  const missing = getMissingClassesForSkill(skill);
  const detail = status.kind === "missing"
    ? `Add one of: ${missing.join(", ")}`
    : `${contributors}${missing.length ? `; to max add or level: ${missing.join(", ")}` : ""}`;

  return `
    <div class="preset-item">
      <div>
        <strong>${escapeHtml(skill.name)} ${renderSkillInfo(skill, skill.level)}</strong>
        <p class="preset-detail">${escapeHtml(skill.family)}</p>
      </div>
      <div>
        <span class="status-pill ${status.kind === "ready" ? "maxed" : "partial"} preset-status">${escapeHtml(status.label)}</span>
        <p class="preset-detail">${escapeHtml(detail)}</p>
      </div>
    </div>
  `;
}

function renderSkillCard(skill) {
  const percentage = Math.min(100, Math.round((skill.level / skill.maxLevel) * 100));
  const contributors = skill.contributors.length ? skill.contributors.join(", ") : "No character tracked";
  const note = skill.special ? `<p class="special-note">${escapeHtml(skill.special)}</p>` : "";
  const badges = (categoriesBySkillId[skill.id] || []).map((category) => renderCategoryBadge(category)).join("");

  return `
    <article class="skill-card ${skill.level === 0 ? "missing" : ""}">
      <div class="skill-head">
        <div>
          <h3>${escapeHtml(skill.name)} ${renderSkillInfo(skill, skill.level)}</h3>
          <p>${escapeHtml(skill.family)}</p>
          <div class="badge-row">${badges}</div>
        </div>
        <span class="status-pill ${skill.level >= skill.maxLevel ? "maxed" : "partial"}">Lv. ${skill.level} / ${skill.maxLevel}</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width: ${percentage}%"></div>
      </div>
      <p class="contributors">${escapeHtml(contributors)}</p>
      ${note}
    </article>
  `;
}

function renderSkillInfo(skill, level) {
  const details = skillDetails[skill.id];
  if (!details) return "";

  const currentLevel = Math.max(0, Math.min(skill.maxLevel, Number(level) || 0));
  const currentText = currentLevel > 0 ? details.effects[currentLevel - 1] : "Not owned yet.";
  const maxText = details.effects[skill.maxLevel - 1] || details.effects.at(-1);

  return `
    <span class="tooltip-wrap">
      <button class="info-trigger" type="button" aria-label="${escapeHtml(skill.name)} details">i</button>
      <span class="skill-tooltip" role="tooltip">
        <strong>${escapeHtml(skill.name)}</strong>
        <span>${escapeHtml(details.description)}</span>
        <span>Current: Lv. ${currentLevel} - ${escapeHtml(currentText)}</span>
        <span>Max: Lv. ${skill.maxLevel} - ${escapeHtml(maxText)}</span>
      </span>
    </span>
  `;
}

function renderCategoryBadge(category) {
  return `<span class="category-badge badge-${category.tone}">${escapeHtml(category.label)}</span>`;
}

function renderSummary() {
  const aggregates = getSkillAggregates();
  const maxed = aggregates.filter((skill) => skill.level >= skill.maxLevel).length;
  const next = getNextGoal(aggregates);

  document.querySelector("#total-characters").textContent = roster.length;
  document.querySelector("#maxed-links").textContent = `${maxed} / ${aggregates.length}`;
  document.querySelector("#next-goal").textContent = next;
}

function updateCharacterField(event) {
  const row = event.target.closest("tr");
  const character = roster.find((item) => item.id === row.dataset.id);
  if (!character) return;

  const field = event.target.dataset.field;
  if (field === "level") {
    character.level = clampLevel(event.target.value);
  } else {
    character[field] = event.target.value.trim();
  }

  persistAndRender();
}

function exportRoster() {
  const backup = {
    app: "MapleStory Link Skill Tracker",
    version: 1,
    exportedAt: new Date().toISOString(),
    roster: roster.map((character) => ({
      name: character.name,
      className: character.className,
      level: clampLevel(character.level)
    }))
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `maplestory-link-skills-${date}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importRoster(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(reader.result);
      const imported = normalizeImportedRoster(parsed);

      if (!imported.length) {
        alert("No valid characters were found in that import file.");
        return;
      }

      const shouldReplace = !roster.length || confirm("Import found valid characters. Replace your current roster? Choose Cancel to merge instead.");
      roster = shouldReplace ? imported : mergeRosters(roster, imported);
      persistAndRender();
    } catch {
      alert("That file could not be imported. Please choose a JSON export from this tracker.");
    } finally {
      importInput.value = "";
    }
  });
  reader.readAsText(file);
}

function normalizeImportedRoster(parsed) {
  const source = Array.isArray(parsed) ? parsed : parsed?.roster;
  if (!Array.isArray(source)) return [];

  return source
    .map((character) => {
      const name = String(character.name || "").trim();
      const className = String(character.className || character.class || "").trim();
      if (!name || !classByName[className]) return null;
      return {
        id: crypto.randomUUID(),
        name,
        className,
        level: clampLevel(character.level)
      };
    })
    .filter(Boolean);
}

function mergeRosters(currentRoster, importedRoster) {
  const merged = currentRoster.map((character) => ({ ...character }));

  importedRoster.forEach((incoming) => {
    const existing = merged.find((character) => character.name.toLowerCase() === incoming.name.toLowerCase());
    if (existing) {
      existing.className = incoming.className;
      existing.level = incoming.level;
    } else {
      merged.push(incoming);
    }
  });

  return merged;
}

function getSkillAggregates() {
  return linkSkills.map((skill) => {
    const matchingCharacters = roster.filter((character) => {
      const job = classByName[character.className];
      return job && job.skillId === skill.id;
    });

    if (skill.shared) {
      const bestByClass = new Map();
      matchingCharacters.forEach((character) => {
        const current = bestByClass.get(character.className);
        if (!current || getCharacterLinkLevel(character) > getCharacterLinkLevel(current)) {
          bestByClass.set(character.className, character);
        }
      });
      const contributors = [...bestByClass.values()];
      return {
        ...skill,
        level: Math.min(skill.maxLevel, contributors.reduce((sum, character) => sum + getCharacterLinkLevel(character), 0)),
        contributors: contributors.map((character) => `${character.name} (${character.className} Lv. ${getCharacterLinkLevel(character)})`)
      };
    }

    const best = matchingCharacters
      .slice()
      .sort((a, b) => getCharacterLinkLevel(b) - getCharacterLinkLevel(a))[0];

    return {
      ...skill,
      level: best ? Math.min(skill.maxLevel, getCharacterLinkLevel(best)) : 0,
      contributors: best ? [`${best.name} (${best.className} Lv. ${getCharacterLinkLevel(best)})`] : []
    };
  });
}

function getPresetStatus(skill) {
  if (skill.level <= 0) return { kind: "missing", label: "Missing" };
  if (skill.level >= skill.maxLevel) return { kind: "ready", label: `Ready Lv. ${skill.level}` };
  return { kind: "level", label: `Owned Lv. ${skill.level} / ${skill.maxLevel}` };
}

function getMissingClassesForSkill(skill) {
  const eligibleClasses = classes.filter((job) => job.skillId === skill.id).map((job) => job.name);
  const ownedClasses = new Set(roster.filter((character) => classByName[character.className]?.skillId === skill.id).map((character) => character.className));

  if (!eligibleClasses.length) return [];
  if (!skill.shared) return skill.level > 0 ? [] : eligibleClasses;

  return eligibleClasses.filter((className) => !ownedClasses.has(className));
}

function populateCategoryFilter() {
  progressFilter.insertAdjacentHTML("beforeend", categories
    .map((category) => `<option value="${escapeHtml(category.id)}">${escapeHtml(category.label)}</option>`)
    .join(""));
}

function getNextGoal(aggregates) {
  const candidates = roster
    .map((character) => {
      const current = getCharacterLinkLevel(character);
      const target = current < 2 ? 120 : current < 3 ? 210 : null;
      if (!target) return null;
      return {
        label: `${character.name} to ${target}`,
        remaining: target - character.level
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.remaining - b.remaining);

  if (candidates[0]) return candidates[0].label;

  const missing = aggregates.find((skill) => skill.level === 0);
  return missing ? `Add ${missing.family}` : "All tracked links maxed";
}

function getCharacterLinkLevel(character) {
  const level = Number(character.level) || 0;
  const job = classByName[character.className];

  if (job?.skillId === "zero") {
    if (level >= 210) return 6;
    if (level >= 178) return 5;
    if (level >= 130) return 4;
    if (level >= 100) return 3;
    if (level >= 60) return 2;
    return level >= 1 ? 1 : 0;
  }

  if (level >= 210) return 3;
  if (level >= 120) return 2;
  return level >= 1 ? 1 : 0;
}

function clampLevel(value) {
  const level = Number.parseInt(value, 10);
  if (Number.isNaN(level)) return 1;
  return Math.min(300, Math.max(1, level));
}

function loadRoster() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function persistAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(roster));
  render();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
