"use strict";

let makerLang = localStorage.getItem("gwent_lang") || "es";
let customUploadedArt = null;
let printSheetCards = [];

const ALL_FACTIONS = [
  "realms", "nilfgaard", "monsters", "scoiatael", "skellige",
  "redania", "toussaint", "velen", "wild_hunt", "witcher_universe",
  "lyria_rivia", "syndicate", "zerrikania", "ofir", "novigrad",
  "neutral", "special", "weather"
];

const MAKER_UI = {
  es: {
    title: "GWENT CREADOR DE CARTAS",
    back: "← Volver al juego",
    filterFaction: "Filtrar por facción",
    allFactions: "-- Todas las facciones --",
    template: "Cargar carta existente",
    newCard: "-- Nueva carta personalizada --",
    image: "Subir imagen propia (JPG / PNG / WEBP)",
    faction: "Facción",
    type: "Tipo de carta",
    strength: "Fuerza",
    row: "Fila de combate",
    ab1: "Habilidad 1",
    ab2: "Habilidad 2 (opcional)",
    name: "Nombre de la carta",
    quote: "Frase / Cita",
    download: "⬇ Descargar Carta",
singlePng: "Carta PNG",
singlePrint: "Imprimir",
    addSheet: "➕ Añadir a hoja ({n}/10)",
    printSheet: "🖨 Imprimir Hoja (10 cartas)",
    bulkLabel: "Descargar facción completa",
    bulkSheets: "Hojas 5x2 (Imprimir)",
    bulkIndividual: "Cartas PNG sueltas",
    bulkBtn: "📦 Descargar Facción",
    none: "-- Ninguna --",
    types: { unit: "Unidad Normal", hero: "Héroe", leader: "Líder", special: "Especial", weather: "Clima" },
    rows: { close: "Cuerpo a cuerpo", ranged: "A distancia", siege: "Asedio", agile: "Ágil (Close/Ranged)", agile_cs: "Ágil (Close/Siege)", agile_rs: "Ágil (Ranged/Siege)", agile_crs: "Ágil (Todas)", "": "Ninguna" },
    sheetEmpty: "Añade al menos 1 carta a la hoja primero.",
    sheetFull: "La hoja ya tiene 10 cartas. Descárgala antes de añadir más."
  },
  en: {
    title: "GWENT CARD MAKER",
    back: "← Back to Game",
    filterFaction: "Filter by faction",
    allFactions: "-- All factions --",
    template: "Load existing card",
    newCard: "-- New custom card --",
    image: "Upload custom image (JPG / PNG / WEBP)",
    faction: "Faction",
    type: "Card type",
    strength: "Strength",
    row: "Combat row",
    ab1: "Ability 1",
    ab2: "Ability 2 (optional)",
    name: "Card name",
    quote: "Quote / Flavor text",
download: "⬇ Download Card",
singlePng: "PNG Card",
singlePrint: "Print",
    addSheet: "➕ Add to sheet ({n}/10)",
    printSheet: "🖨 Print Sheet (10 cards)",
    bulkLabel: "Download full faction",
    bulkSheets: "5x2 Print Sheets",
    bulkIndividual: "Individual PNG Cards",
    bulkBtn: "📦 Download Faction",
    none: "-- None --",
    types: { unit: "Normal Unit", hero: "Hero", leader: "Leader", special: "Special", weather: "Weather" },
    rows: { close: "Close Combat", ranged: "Ranged", siege: "Siege", agile: "Agile (Close/Ranged)", agile_cs: "Agile (Close/Siege)", agile_rs: "Agile (Ranged/Siege)", agile_crs: "Agile (All)", "": "None" },
    sheetEmpty: "Add at least 1 card to the sheet first.",
    sheetFull: "The sheet already has 10 cards. Download it first."
  }
};
const ABILITY_LIST = [
  "agile", "agile_cr", "agile_cs", "agile_rs", "agile_crs", "medic", "morale", "muster",
  "spy", "bond", "scorch", "scorch_c", "scorch_r", "scorch_s", "cull",
  "berserker", "mardroeme", "avenger", "horn", "decoy", "clear", "frost", "fog", "rain",
  "storm", "sandstorm", "white_frost", "spider_web", "tse_tse", "dragon_wrath",
  "resilience", "shield", "seize", "lock", "knockback", "toussaint_wine", "bank",
  "witch_hunt", "whorshipper", "whorshipped", "inspire", "comrade", "invoke", "emissary",
  "necrophage", "goetia", "ambush", "skellige_fleet", "royal_decree", "summon_one_of",
  "immortal", "monster_toussaint", "aerondight", "bait", "soothsayer", "curse", "door",
  "door_o", "sage", "zirael", "naglfar", "omen", "trade", "adaptive", "ofiri_envoy",
  "chernobog", "perun", "triglav", "veles", "morana", "svarog", "devana", "zoria",
  "stribog", "rune_call", "clairvoyance", "wish1", "wish2", "wish3", "doppler", "decoration",
  "witcher_wolf_school", "witcher_viper_school", "witcher_bear_school", "witcher_cat_school", "witcher_griffin_school"
];

function getFactionLabel(facKey) {
  return TRANSLATIONS?.[makerLang]?.factions?.[facKey]?.name || factions?.[facKey]?.name || facKey.toUpperCase();
}

function initCardMaker() {
  populateSelectors();
  applyMakerLang();
  updatePreview();
}

function populateSelectors() {
  const t = MAKER_UI[makerLang] || MAKER_UI.es;
  const filterFacSel = document.getElementById("inp-filter-faction");
  const bulkFacSel = document.getElementById("inp-bulk-faction");
  const prevFilter = filterFacSel.value;
  const prevBulk = bulkFacSel.value;

  filterFacSel.innerHTML = `<option value="">${t.allFactions}</option>`;
  bulkFacSel.innerHTML = "";

  ALL_FACTIONS.forEach(fac => {
    const label = getFactionLabel(fac);
    const opt1 = document.createElement("option");
    opt1.value = fac;
    opt1.textContent = label;
    filterFacSel.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = fac;
    opt2.textContent = label;
    bulkFacSel.appendChild(opt2);
  });

  if (prevFilter) filterFacSel.value = prevFilter;
  if (prevBulk) bulkFacSel.value = prevBulk;

  populateCardListByFaction();
  const facSel = document.getElementById("inp-faction");
  const prevFac = facSel.value;
  facSel.innerHTML = "";
  ALL_FACTIONS.forEach(f => {
    const o = document.createElement("option");
    o.value = f;
    o.textContent = getFactionLabel(f);
    facSel.appendChild(o);
  });
  facSel.value = prevFac || "neutral";

  const typeSel = document.getElementById("inp-type");
  const prevType = typeSel.value;
  const typeKeys = ["unit", "hero", "leader", "special", "weather"];
  typeSel.innerHTML = typeKeys.map(k => `<option value="${k}">${t.types[k]}</option>`).join("");
  if (prevType) typeSel.value = prevType;

  const rowSel = document.getElementById("inp-row");
  const prevRow = rowSel.value;
  const rowKeys = ["close", "ranged", "siege", "agile", "agile_cs", "agile_rs", "agile_crs", ""];
  rowSel.innerHTML = rowKeys.map(k => `<option value="${k}">${t.rows[k]}</option>`).join("");
  if (prevRow) rowSel.value = prevRow;

  ["inp-ab1", "inp-ab2"].forEach(id => {
    const sel = document.getElementById(id);
    const prevVal = sel.value;
    sel.innerHTML = `<option value="">${t.none}</option>`;
    ABILITY_LIST.forEach(ab => {
      const abName = TRANSLATIONS?.[makerLang]?.abilities?.[ab]?.name || ability_dict?.[ab]?.name || ab;
      const opt = document.createElement("option");
      opt.value = ab;
      opt.textContent = `${abName} (${ab})`;
      sel.appendChild(opt);
    });
    sel.value = prevVal;
  });
}

function matchesFactionFilter(card, fac, key) {
  const d = (card.deck || "").trim();
  if (!fac) return true;
  if (fac === "special") return d === "special" || d.startsWith("special ");
  if (fac === "weather") return d === "weather" || d.startsWith("weather ");
  if (fac === "neutral") return d === "neutral";

  const isOwn = d === fac || d === `special ${fac}` || d === `weather ${fac}`;
  const isShared = d === "special" || d === "weather" || d === "neutral";
  if (!isOwn && !isShared) return false;


  const banned = (typeof factions !== "undefined" && factions[fac]?.unavailableSpecials) || [];
  return !banned.includes(key);
}

function populateCardListByFaction() {
  const t = MAKER_UI[makerLang] || MAKER_UI.es;
  const tplSelect = document.getElementById("inp-template");
  const selectedFac = document.getElementById("inp-filter-faction").value;
  tplSelect.innerHTML = `<option value="">${t.newCard}</option>`;
  if (typeof card_dict === "undefined") return;

  for (const id of Object.keys(card_dict)) {
    const item = card_dict[id];
if (!matchesFactionFilter(item, selectedFac, id)) continue;
    const baseDeck = (item.deck || "").split(" ").pop();
    const label = TRANSLATIONS?.[makerLang]?.cards?.[id]?.name || item.name || id;
    const el = document.createElement("option");
    el.value = id;
    el.textContent = selectedFac ? label : `[${getFactionLabel(baseDeck)}] ${label}`;
    tplSelect.appendChild(el);
  }
}


function toggleMakerLang() {
  makerLang = makerLang === "es" ? "en" : "es";
  localStorage.setItem("gwent_lang", makerLang);
  populateSelectors();
  applyMakerLang();
  const tplVal = document.getElementById("inp-template").value;
  if (tplVal) loadGameCard(tplVal);
}

function applyMakerLang() {
  const t = MAKER_UI[makerLang] || MAKER_UI.es;
  document.getElementById("ui-title").textContent = t.title;
  document.getElementById("ui-back").textContent = t.back;
  document.getElementById("btn-lang").textContent = makerLang === "es" ? "🌐 EN" : "🌐 ES";
  document.getElementById("lbl-filter-faction").textContent = t.filterFaction;
  document.getElementById("lbl-template").textContent = t.template;
  document.getElementById("lbl-image").textContent = t.image;
  document.getElementById("lbl-faction").textContent = t.faction;
  document.getElementById("lbl-type").textContent = t.type;
  document.getElementById("lbl-strength").textContent = t.strength;
  document.getElementById("lbl-row").textContent = t.row;
  document.getElementById("lbl-ab1").textContent = t.ab1;
  document.getElementById("lbl-ab2").textContent = t.ab2;
  document.getElementById("lbl-name").textContent = t.name;
  document.getElementById("lbl-quote").textContent = t.quote;
  document.getElementById("btn-download").textContent = t.download;
const singleFmt = document.getElementById("inp-single-format");
if (singleFmt) {
  singleFmt.options[0].textContent = t.singlePng;
  singleFmt.options[1].textContent = t.singlePrint;
}
  document.getElementById("btn-add-sheet").textContent = t.addSheet.replace("{n}", printSheetCards.length);
const btnPrint = document.getElementById("btn-print-sheet");
if (btnPrint) btnPrint.textContent = t.printSheet;
  document.getElementById("lbl-bulk-faction").textContent = t.bulkLabel;
  document.getElementById("btn-bulk-download").textContent = t.bulkBtn;
  const fmtSel = document.getElementById("inp-bulk-format");
  fmtSel.options[0].textContent = t.bulkSheets;
  fmtSel.options[1].textContent = t.bulkIndividual;
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    customUploadedArt = e.target.result;
    document.getElementById("prev-art").src = customUploadedArt;
    updatePreview();
  };
  reader.readAsDataURL(file);
}

function loadGameCard(key) {
  if (!key || typeof card_dict === "undefined" || !card_dict[key]) return;
  const c = card_dict[key];
  const tr = TRANSLATIONS?.[makerLang]?.cards?.[key];
  const abList = (c.ability || "").split(" ").filter(Boolean);
  const isHero = abList.includes("hero");
  const cleanAb = abList.filter(a => a !== "hero");

  const words = (c.deck || "neutral").trim().split(" ");
  const ownerFac = words[words.length - 1];
  const isSpec = words[0] === "special";
  const isWeath = words[0] === "weather";

  document.getElementById("inp-faction").value = ownerFac;
  if (c.row === "leader") document.getElementById("inp-type").value = "leader";
  else if (isWeath || c.row === "weather") document.getElementById("inp-type").value = "weather";
  else if (isSpec || c.row === "special") document.getElementById("inp-type").value = "special";
  else if (isHero) document.getElementById("inp-type").value = "hero";
  else document.getElementById("inp-type").value = "unit";

  document.getElementById("inp-strength").value = c.strength || 0;
  document.getElementById("inp-row").value = (isSpec || isWeath || c.row === "leader") ? "" : (c.row || "close");
  document.getElementById("inp-ab1").value = cleanAb[0] || "";
  document.getElementById("inp-ab2").value = cleanAb[1] || "";
  document.getElementById("inp-name").value = tr?.name || c.name || "";
  document.getElementById("inp-quote").value = tr?.quote || c.quote || "";

  customUploadedArt = null;
  document.getElementById("inp-image").value = "";
  const fileWithExt = /\.(jpg|jpeg|png|webp)$/i.test(c.filename) ? c.filename : `${c.filename}.jpg`;
  const imgPrefix = words[0];
  const fullImgName = fileWithExt.startsWith(`${imgPrefix}_`) ? fileWithExt : `${imgPrefix}_${fileWithExt}`;
  document.getElementById("prev-art").src = `img/sm/${fullImgName}`;

  updatePreview();
}


function getAbilityIconUrl(ab) {
  if (!ab) return "none";
  const aliasMap = {
    scorch_c: "card_ability_scorch_combat.png",
    tight_bond: "card_ability_bond.png",
    cintra_slaughter: "card_ability_cintra_slaughter.png"
  };
  if (aliasMap[ab]) return `url('img/icons/${aliasMap[ab]}')`;
  return `url('img/icons/card_ability_${ab}.png')`;
}

function getCurrentCardConfig() {
  const artEl = document.getElementById("prev-art");
  return {
    artSrc: customUploadedArt || artEl.getAttribute("src"),
    faction: document.getElementById("inp-faction").value,
    type: document.getElementById("inp-type").value,
    strength: document.getElementById("inp-strength").value,
    row: document.getElementById("inp-row").value,
    ab1: document.getElementById("inp-ab1").value,
    ab2: document.getElementById("inp-ab2").value,
    name: document.getElementById("inp-name").value,
    quote: document.getElementById("inp-quote").value
  };
}

function updatePreview() {
  const cfg = getCurrentCardConfig();
  if (cfg.faction === "special" || cfg.faction === "weather") {
    document.getElementById("inp-type").value = cfg.faction;
    cfg.type = cfg.faction;
  }
  if (cfg.type === "special" || cfg.type === "weather" || cfg.type === "leader") {
    document.getElementById("inp-row").value = "";
    cfg.row = "";
  }
  const stage = document.getElementById("card-stage");
  const bottom = document.getElementById("prev-bottom");
  const band = document.getElementById("prev-band");
  const power = document.getElementById("prev-power");
  const powerNum = document.getElementById("prev-power-num");
  const rowEl = document.getElementById("prev-row");
  const ab1El = document.getElementById("prev-ab1");
  const ab2El = document.getElementById("prev-ab2");

  stage.classList.toggle("is-hero", cfg.type === "hero");
const bottomBgUrl = cfg.type === "hero" ? "url('img/icons/gwent_bottom_bg_hero.png')" : "url('img/icons/gwent_bottom_bg.png')";

  if (cfg.type === "leader") {
bottom.style.backgroundImage = bottomBgUrl;
    band.style.backgroundImage = "none";
    power.style.backgroundImage = "none";
    powerNum.textContent = "";
    rowEl.style.backgroundImage = "none";
    ab1El.style.backgroundImage = "none";
    ab2El.style.backgroundImage = "none";
  } else {
bottom.style.backgroundImage = bottomBgUrl;
const showBand = cfg.faction !== "neutral" && cfg.faction !== "special" && cfg.faction !== "weather" && cfg.type !== "special" && cfg.type !== "weather";
band.style.backgroundImage = showBand ? `url('img/icons/faction-band-${cfg.faction}.png')` : "none";

    if (cfg.type === "special" || cfg.type === "weather") {
      const iconName = cfg.ab1 || cfg.faction;
      power.style.backgroundImage = `url('img/icons/power_${iconName}.png')`;
      powerNum.textContent = "";
    } else if (cfg.type === "hero") {
      power.style.backgroundImage = "url('img/icons/power_hero.png')";
      powerNum.textContent = cfg.strength;
    } else {
      power.style.backgroundImage = "url('img/icons/power_normal.png')";
      powerNum.textContent = cfg.strength;
    }

    rowEl.style.backgroundImage = cfg.row ? `url('img/icons/card_row_${cfg.row}.png')` : "none";
    ab1El.style.backgroundImage = (cfg.ab1 && cfg.type !== "special" && cfg.type !== "weather") ? getAbilityIconUrl(cfg.ab1) : "none";
    ab2El.style.backgroundImage = getAbilityIconUrl(cfg.ab2);

    ab2El.style.backgroundImage = cfg.ab2 ? `url('img/icons/card_ability_${cfg.ab2}.png')` : "none";
  }

  document.getElementById("prev-name").textContent = cfg.name;
  document.getElementById("prev-quote").textContent = cfg.quote;
}
function loadImageSafe(src) {
  return new Promise(resolve => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  if (!text) return;
  const words = text.split(/\s+/);
  let line = "";
  let lineCount = 0;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + " " + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y + lineCount * lineHeight);
      line = words[i];
      lineCount++;
      if (lineCount >= maxLines) return;
    } else {
      line = testLine;
    }
  }
  if (lineCount < maxLines) ctx.fillText(line, x, y + lineCount * lineHeight);
}

async function renderCardToCanvas(cfg) {
  const W = 620, H = 1170, ART_H = 892;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#1b1813";
  ctx.fillRect(0, 0, W, H);

  const artImg = await loadImageSafe(cfg.artSrc);
  if (artImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, ART_H);
    ctx.clip();
    const scale = Math.max(W / artImg.width, ART_H / artImg.height);
    const dw = artImg.width * scale;
    const dh = artImg.height * scale;
    ctx.drawImage(artImg, (W - dw) / 2, (ART_H - dh) / 2, dw, dh);
    ctx.restore();
  }
if (cfg.type === "back") {
  if (artImg) ctx.drawImage(artImg, 0, 0, W, H);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, W - 10, H - 10);
  return canvas;
}


  const isLeader = cfg.type === "leader";
const bottomImg = await loadImageSafe(cfg.type === "hero" ? "img/icons/gwent_bottom_bg_hero.png" : "img/icons/gwent_bottom_bg.png");
  if (bottomImg) {
    const bh = W * (bottomImg.height / bottomImg.width);
    ctx.drawImage(bottomImg, 0, H - bh, W, bh);
  }

  if (!isLeader) {
const hasBand = cfg.faction !== "neutral" && cfg.faction !== "special" && cfg.faction !== "weather" && cfg.type !== "special" && cfg.type !== "weather";
const bandImg = hasBand ? await loadImageSafe(`img/icons/faction-band-${cfg.faction}.png`) : null;
    if (bandImg) {
      const bh = ART_H;
      const bw = bh * (bandImg.width / bandImg.height);
      ctx.drawImage(bandImg, 12 + (136 - bw) / 2, 0, bw, bh);
    }

    let powerSrc = "img/icons/power_normal.png";
    if (cfg.type === "special" || cfg.type === "weather") powerSrc = `img/icons/power_${cfg.ab1 || cfg.faction}.png`;
    else if (cfg.type === "hero") powerSrc = "img/icons/power_hero.png";

    const pwrImg = await loadImageSafe(powerSrc);
    if (pwrImg) {
      const isHero = cfg.type === "hero";
      const pSize = isHero ? 316 : 292;
      ctx.drawImage(pwrImg, isHero ? -36 : -24, isHero ? -28 : -16, pSize, pSize);
    }


    if (cfg.type === "unit" || cfg.type === "hero") {
      const heroFlag = cfg.type === "hero";
      ctx.font = "bold 92px 'Arial Narrow', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = heroFlag ? "#ffffff" : "#000000";
      ctx.fillText(String(cfg.strength), heroFlag ? 108 : 96, heroFlag ? 128 : 116);
    }

    const paintBadge = (img, posY) => {
      if (img) ctx.drawImage(img, 16, posY, 128, 128);
    };

    if (cfg.row) paintBadge(await loadImageSafe(`img/icons/card_row_${cfg.row}.png`), 264);
    if (cfg.ab1 && cfg.type !== "special" && cfg.type !== "weather") {
      paintBadge(await loadImageSafe(`img/icons/card_ability_${cfg.ab1}.png`), 408);
    }
    if (cfg.ab2) paintBadge(await loadImageSafe(`img/icons/card_ability_${cfg.ab2}.png`), 552);
  }

  ctx.textAlign = "center";
  ctx.fillStyle = "#26211C";
  ctx.font = "bold 44px 'Arial Narrow', Arial, sans-serif";
  wrapCanvasText(ctx, cfg.name, W / 2, 938, W - 70, 46, 2);

  ctx.fillStyle = "#000000";
  ctx.font = "28px 'Arial Narrow', Arial, sans-serif";
  wrapCanvasText(ctx, cfg.quote, W / 2, 1028, W - 80, 32, 4);
  ctx.strokeStyle = "#000000";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, W - 10, H - 10);

  return canvas;
}

function openOfflinePrintView(configs) {
  const staging = document.getElementById("print-staging");
  const template = document.getElementById("card-stage");
  if (!staging || !template) return;

  staging.innerHTML = "";
  configs.forEach(cfg => {
    const clone = template.cloneNode(true);
    clone.removeAttribute("id");
    clone.classList.toggle("is-hero", cfg.type === "hero");
    clone.querySelector("#prev-art").src = cfg.artSrc;
    if (cfg.type === "back") {
      if (!staging.querySelector(".print-back-break")) {
        const pageBreak = document.createElement("div");
        pageBreak.className = "print-back-break";
        pageBreak.style.cssText = "grid-column: 1 / -1; height: 0; break-before: page; page-break-before: always;";
        staging.appendChild(pageBreak);
      }
      clone.querySelector("#prev-art").style.height = "100%";
      ["#prev-bottom", "#prev-band", "#prev-power", "#prev-row", "#prev-ab1", "#prev-ab2", "#prev-name", "#prev-quote"].forEach(sel => {
        const el = clone.querySelector(sel);
        if (el) el.style.display = "none";
      });
      staging.appendChild(clone);
      return;
    }


    const isLeader = cfg.type === "leader";
clone.querySelector("#prev-bottom").style.backgroundImage = cfg.type === "hero" ? "url('img/icons/gwent_bottom_bg_hero.png')" : "url('img/icons/gwent_bottom_bg.png')";
const showBand = !isLeader && cfg.faction !== "neutral" && cfg.faction !== "special" && cfg.faction !== "weather" && cfg.type !== "special" && cfg.type !== "weather";
clone.querySelector("#prev-band").style.backgroundImage = showBand ? `url('img/icons/faction-band-${cfg.faction}.png')` : "none";

    const pwr = clone.querySelector("#prev-power");
    const num = clone.querySelector("#prev-power-num");
    if (isLeader) {
      pwr.style.backgroundImage = "none";
      num.textContent = "";
    } else if (cfg.type === "special" || cfg.type === "weather") {
      pwr.style.backgroundImage = `url('img/icons/power_${cfg.ab1 || cfg.faction}.png')`;
      num.textContent = "";
    } else {
      pwr.style.backgroundImage = `url('img/icons/power_${cfg.type === "hero" ? "hero" : "normal"}.png')`;
      num.textContent = cfg.strength;
    }

    clone.querySelector("#prev-row").style.backgroundImage = (!isLeader && cfg.row) ? `url('img/icons/card_row_${cfg.row}.png')` : "none";
    clone.querySelector("#prev-ab1").style.backgroundImage = (!isLeader && cfg.ab1 && cfg.type !== "special" && cfg.type !== "weather") ? getAbilityIconUrl(cfg.ab1) : "none";
    clone.querySelector("#prev-ab2").style.backgroundImage = (!isLeader && cfg.ab2) ? getAbilityIconUrl(cfg.ab2) : "none";
    clone.querySelector("#prev-name").textContent = cfg.name;
    clone.querySelector("#prev-quote").textContent = cfg.quote;
    staging.appendChild(clone);
  });

  setTimeout(() => window.print(), 250);
}

async function exportPngFile(canvas, name) {
  const url = canvas.toDataURL("image/png");
  if (navigator.canShare && /Android/i.test(navigator.userAgent)) {
    const blob = await (await fetch(url)).blob();
    const item = new File([blob], name, { type: "image/png" });
    if (navigator.canShare({ files: [item] })) {
      await navigator.share({ files: [item], title: name });
      return;
    }
  }
  const a = document.createElement("a");
  a.download = name;
  a.href = url;
  a.click();
}
function withFactionBacks(configs) {
  const result = [...configs];
  const noBackFactions = ["neutral", "special", "weather"];
  configs.forEach(cfg => {
    if (!noBackFactions.includes(cfg.faction)) {
      result.push({
        artSrc: `img/sm/faction_${cfg.faction}.jpg`,
        faction: cfg.faction,
        type: "back",
        name: `${cfg.faction}_back`
      });
    }
  });
  return result;
}

async function triggerDownload() {
  const cfg = getCurrentCardConfig();
  const mode = document.getElementById("inp-single-format")?.value;
if (mode === "print") return openOfflinePrintView(withFactionBacks([cfg]));
  const safeName = (cfg.name || "carta").toLowerCase().replace(/[^a-z0-9]+/gi, "_");
  await exportPngFile(await renderCardToCanvas(cfg), `${safeName}.png`);
}


function addToPrintSheet() {
  const t = MAKER_UI[makerLang] || MAKER_UI.es;
  if (printSheetCards.length >= 10) {
    tocarMaker("warning");
    setTimeout(() => alert(t.sheetFull), 150);
    return;
  }
  printSheetCards.push(getCurrentCardConfig());
  applyMakerLang();
}

function triggerSheetPrint() {
  const t = MAKER_UI[makerLang] || MAKER_UI.es;
  if (printSheetCards.length < 10) {
    tocarMaker("warning");
    const msg = printSheetCards.length === 0
      ? t.sheetEmpty
      : `Te faltan ${10 - printSheetCards.length} cartas para llenar la hoja (${printSheetCards.length}/10).`;
    setTimeout(() => alert(msg), 150);
    return;
  }
openOfflinePrintView(withFactionBacks(printSheetCards));
  printSheetCards = [];
  applyMakerLang();
}


async function runBulkExport() {
  const fac = document.getElementById("inp-bulk-faction")?.value;
  const mode = document.getElementById("inp-bulk-format")?.value;
const keys = Object.keys(card_dict || {}).filter(k => matchesFactionFilter(card_dict[k], fac, k));
  if (!keys.length) return;

  const list = [];
  keys.forEach(k => {
    const rawCount = parseInt(card_dict[k].count ?? "1", 10);
    const copies = isNaN(rawCount) || rawCount < 1 ? 1 : rawCount;
    loadGameCard(k);
    const cfg = getCurrentCardConfig();
    for (let c = 0; c < copies; c++) {
      list.push(cfg);
    }
  });
if (!["neutral", "special", "weather"].includes(fac)) {
  const totalCards = list.length;
  for (let b = 0; b < totalCards; b++) {
    list.push({
      artSrc: `img/sm/faction_${fac}.jpg`,
      faction: fac,
      type: "back",
      name: `${fac}_back`
    });
  }
}


  if (mode === "sheets") return openOfflinePrintView(list);
  for (let i = 0; i < list.length; i++) {
    const slug = (list[i].name || "card").toLowerCase().replace(/[^a-z0-9]+/gi, "_");
    await exportPngFile(await renderCardToCanvas(list[i]), `${slug}_${i + 1}.png`);
  }
}


let lastMakerSfx = "";
function tocarMaker(archivo) {
  if (!archivo || archivo === lastMakerSfx) return;
  try {
    const s = new Audio(`sfx/${archivo}.mp3`);
    s.play().catch(() => {});
    lastMakerSfx = archivo;
    setTimeout(() => { lastMakerSfx = ""; }, 60);
  } catch (e) {}
}

function initMakerAudio() {
  const explainingIds = ["btn-download", "btn-print-sheet", "btn-bulk-download"];
  const discardIds = ["btn-lang-toggle"];

  document.querySelectorAll("select").forEach(sel => {
    sel.addEventListener("mousedown", () => tocarMaker("card"));
    sel.addEventListener("change", () => tocarMaker("menu_buy"));
  });

  document.querySelectorAll("button, input[type='file']").forEach(el => {
    if (explainingIds.includes(el.id) || discardIds.includes(el.id)) return;
    const evt = el.tagName === "BUTTON" ? "click" : "change";
    el.addEventListener(evt, () => tocarMaker("menu_buy"));
  });

  explainingIds.forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("mouseover", () => tocarMaker("card"));
    btn.addEventListener("click", () => tocarMaker("explaining"));
  });


  document.getElementById("btn-lang-toggle")?.addEventListener("click", () => tocarMaker("discard"));
  document.querySelector("a[href*='index']")?.addEventListener("click", () => tocarMaker("discard"));
}


document.addEventListener("DOMContentLoaded", () => {
  initCardMaker();
  initMakerAudio();
  document.getElementById("btn-download-sheet")?.addEventListener("click", triggerSheetPrint);
  document.getElementById("btn-bulk-download")?.addEventListener("click", runBulkExport);
});
const downloadCardPNG = triggerDownload;
const addCardToPrintSheet = addToPrintSheet;
const printSheet5x2 = triggerSheetPrint;
const downloadBulkFaction = runBulkExport;
