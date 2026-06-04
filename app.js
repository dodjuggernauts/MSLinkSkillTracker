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
          <td><span class="link-pill">${escapeHtml(skill.name)}</span></td>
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
        <strong>${escapeHtml(skill.name)}</strong>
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
          <h3>${escapeHtml(skill.name)}</h3>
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
