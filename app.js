const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const num = n => n.toLocaleString("en-US");
const clock = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
const MIX = "Best of 3";

const PAGES = [["index.html", "Home"], ["guide.html", "Guide"], ["hours.html", "Hours"], ["mutations.html", "Mutations"], ["items.html", "Items"], ["badges.html", "Badges"], ["rewards.html", "Rewards"], ["updates.html", "Updates"]];
const RARITY = ["Common", "Uncommon", "Rare", "Very rare", "Extremely rare", "Event"];
const RCOLOR = { "Common": "#9aa7b0", "Uncommon": "#5fd07a", "Rare": "#5aaef5", "Very rare": "#c07bf2", "Extremely rare": "#ffc83a", "Event": "#ff8a3c" };
const DCOLOR = { "Easy": "#35ff27", "Medium": "#dec224", "Hard": "#f08a3c", "Very Hard": "#ff5a5a", "Impossible": "#a98bff" };
const STUN = { all: "Weapons and deployables", deployables: "Deployables only", none: "Nothing", mix: MIX };

const hpText = v => v === "inf" ? "Unkillable" : v === "mix" ? MIX : num(v);
const xp = v => num(v * WIKI.xpMultiplier);
const icon = (file, name) => `<img src="img/icons/${file}.webp" alt="" width="52" height="52" loading="lazy">`;
const rarity = r => `<span class="rar" style="--r:${RCOLOR[r]}">${r}</span>`;

function table(cols, rows, caption) {
  const head = cols.map((c, i) => `<th class="${c.n ? "n" : ""}" scope="col">${c.sort === false ? c.t : `<button type="button" data-i="${i}">${c.t}</button>`}</th>`).join("");
  const body = rows.map(r => `<tr id="${slug(r.name || "")}">${cols.map(c => {
    const v = c.v(r);
    const key = c.k ? c.k(r) : v;
    return `<td class="${c.n ? "n" : ""}" data-k="${esc(key ?? "")}">${v ?? ""}</td>`;
  }).join("")}</tr>`).join("");
  return `<div class="scroll" tabindex="0" role="region" aria-label="${caption}"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function enableSort(root) {
  root.querySelectorAll("th button").forEach(b => b.addEventListener("click", () => {
    const th = b.closest("th"), tb = b.closest("table").tBodies[0], i = +b.dataset.i;
    const numeric = th.classList.contains("n");
    const now = th.getAttribute("aria-sort");
    const dir = now ? (now === "ascending" ? -1 : 1) : (numeric ? -1 : 1);
    b.closest("tr").querySelectorAll("th").forEach(x => x.removeAttribute("aria-sort"));
    th.setAttribute("aria-sort", dir === 1 ? "ascending" : "descending");
    [...tb.rows].sort((x, y) => {
      const a = x.cells[i].dataset.k, c = y.cells[i].dataset.k;
      return dir * (numeric ? parseFloat(a || 0) - parseFloat(c || 0) : a.localeCompare(c, "en", { numeric: true }));
    }).forEach(r => tb.append(r));
  }));
}

const itemCell = r => `<span class="item">${r.icon ? icon(r.icon, r.name) : ""}${esc(r.name)}</span>`;
const getText = r => (r.tier ? `Tier ${r.tier}, ${r.get[0].toLowerCase() + r.get.slice(1)}` : esc(r.get));
const getKey = r => (r.tier ? `0${r.tier} ${String(parseInt(r.get.replace(/\D+/, "")) || 0).padStart(3, "0")}` : "1" + r.get);

function statRow(h) {
  const mix = v => v === "mix";
  const s = [
    ["Health", hpText(h.hp)],
    ["Damage", mix(h.damage) ? MIX : h.damage],
    ["Attacks every", mix(h.attack) ? MIX : h.attack + "s"],
    ["Chase speed", mix(h.speed) ? MIX : h.speed],
    ["Lasts", mix(h.time) ? "Average of 3" : clock(h.time)],
    ["Survivors get", `${num(h.points)} points, ${xp(h.xp)} XP`]
  ];
  if (h.reward) s.push(["Item for surviving", esc(h.reward)]);
  s.push(["Can be stunned by", STUN[h.stunBy]]);
  s.push(["Trackers", mix(h.trackers) ? "Off if one of the 3 disables them" : h.trackers ? "Work" : "Disabled"]);
  return `<dl class="stats">${s.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
}

const ogHp = v => v > 1e15 ? "999 quadrillion" : num(v);
const ogStuns = h => `${h.stuns[0] + 1} to ${h.stuns[1] + 1}`;
const ogCell = r => {
  const i = OG_ICONS.indexOf(r.icon);
  return `<span class="item"><i class="sp"${i < 0 ? "" : ` style="background-image:url(img/og/icons.webp);background-position:${-(i % 10) * 52}px ${-Math.floor(i / 10) * 52}px"`}></i>${esc(r.name)}</span>`;
};
const ogPrice = r => typeof r.get === "string" && r.get[0] === "$" ? +r.get.slice(1) : null;
const ogGet = r => r.get === 0 ? "Free" : typeof r.get === "number" ? `Reach level ${num(r.get)}` : ogPrice(r) !== null ? `Costs ${ogPrice(r)} level${ogPrice(r) === 1 ? "" : "s"}` : r.get;
const ogGetKey = r => typeof r.get === "number" ? "1" + String(r.get).padStart(7, "0") : ogPrice(r) !== null ? "0" + String(ogPrice(r)).padStart(7, "0") : "2" + r.get;

const render = {
  hours(el) {
    const list = [...WIKI.hours].sort((a, b) => RARITY.indexOf(a.rarity) - RARITY.indexOf(b.rarity));
    const inf = v => v === "inf" ? 1e9 : v === "mix" ? 1e8 : v;
    el.innerHTML = table([
      { t: "Hour", v: r => `<a class="name" style="--c:${r.color}" href="#${slug(r.name)}-info">${r.img ? `<img src="img/${r.img}.webp" alt="" width="96" height="54" loading="lazy">` : ""}${r.name}</a>`, k: r => r.name },
      { t: "Rarity", v: r => rarity(r.rarity), k: r => RARITY.indexOf(r.rarity) },
      { t: "Health", n: 1, v: r => hpText(r.hp), k: r => inf(r.hp) },
      { t: "Damage", n: 1, v: r => r.damage === "mix" ? MIX : r.damage, k: r => inf(r.damage) },
      { t: "Lasts", n: 1, v: r => r.time === "mix" ? "Average" : clock(r.time), k: r => r.time === "mix" ? 0 : r.time },
      { t: "Points", n: 1, v: r => num(r.points), k: r => r.points },
      { t: "XP", n: 1, v: r => xp(r.xp), k: r => r.xp },
      { t: "Evolves into", v: r => r.evo ? r.evo.name : "", k: r => r.evo ? r.evo.name : "~" }
    ], list, "All hours") + list.map(h => `
      <article class="hour ${h.img ? "" : "noimg"}" id="${slug(h.name)}-info" style="--c:${h.color}">
        ${h.img ? `<img src="img/${h.img}.webp" alt="The Rake during ${h.name}" loading="lazy" width="960" height="540">` : ""}
        <div class="txt"><h3>${h.name}</h3>${rarity(h.rarity)}<p style="margin-top:12px">${h.about}</p>${statRow(h)}</div>
        ${h.evo ? `<section class="evo" id="${slug(h.evo.name)}-info" style="--c:${h.evo.color}">
          <div><h4>${h.evo.name}</h4>
          <p>${h.name} can evolve into this when the Rake drops below ${h.evo.below}% health. ${h.evo.about || ""}</p>
          ${statRow(h.evo)}</div>
          ${h.evo.img ? `<img src="img/${h.evo.img}.webp" alt="${h.evo.name}" loading="lazy" width="960" height="540">` : ""}
        </section>` : ""}
      </article>`).join("");
  },
  mutations(el) {
    el.innerHTML = WIKI.mutations.map(m => `<article class="mut ${m.img ? "" : "noimg"}" id="${slug(m.name)}-info" style="--c:${m.color}">
      <div><h2>${m.emoji} ${m.name}</h2><p>${m.about}</p><ul>${m.facts.map(f => `<li>${f}</li>`).join("")}</ul></div>
      ${m.img ? `<img src="img/${m.img}.webp" alt="${m.name} Rake" width="960" height="540">` : ""}</article>`).join("");
  },
  melees(el) {
    el.innerHTML = table([
      { t: "Weapon", v: itemCell, k: r => r.name },
      { t: "How to get it", v: getText, k: getKey },
      { t: "Damage", n: 1, v: r => r.damage },
      { t: "Headshot", n: 1, v: r => Math.round(r.damage * r.head * 10) / 10 },
      { t: "Cooldown", n: 1, v: r => r.cooldown + "s", k: r => r.cooldown },
      { t: "Stun", n: 1, v: r => r.stun + "s", k: r => r.stun },
      { t: "Special", sort: false, v: r => r.special || "" }
    ], WIKI.melees, "Melee weapons");
  },
  guns(el) {
    el.innerHTML = table([
      { t: "Gun", v: itemCell, k: r => r.name },
      { t: "How to get it", v: getText, k: getKey },
      { t: "Damage", n: 1, v: r => r.damage },
      { t: "Headshot", n: 1, v: r => Math.round(r.damage * r.head * 10) / 10 },
      { t: "Shots per minute", n: 1, v: r => r.rpm },
      { t: "Magazine", n: 1, v: r => r.mag },
      { t: "Reload", n: 1, v: r => r.reload + "s", k: r => r.reload },
      { t: "Special", sort: false, v: r => r.special || "" }
    ], WIKI.guns, "Guns");
  },
  armors(el) {
    el.innerHTML = table([
      { t: "Armor", v: itemCell, k: r => r.name },
      { t: "How to get it", v: getText, k: getKey },
      { t: "Your health", n: 1, v: r => r.health },
      { t: "Special", sort: false, v: r => r.special || "" }
    ], WIKI.armors, "Armor");
  },
  gear(el) {
    el.innerHTML = table([
      { t: "Item", v: itemCell, k: r => r.name },
      { t: "Type", v: r => r.type },
      { t: "How to get it", v: r => r.get, sort: false },
      { t: "What it does", v: r => r.about, sort: false }
    ], WIKI.gear, "Deployables, staffs, food and potions");
  },
  effects(el) {
    el.innerHTML = table([
      { t: "Effect", sort: false, v: r => `<b>${r.name}</b>` },
      { t: "What it does", sort: false, v: r => r.about }
    ], WIKI.effects, "Effects");
  },
  badges(el) {
    const li = b => `<li id="${slug(b.name)}"><img src="img/icons/badge-${slug(b.name)}.webp" alt="" width="84" height="84" loading="lazy"><div><b>${b.name}</b><p>${b.how}</p><span class="diff" style="--d:${DCOLOR[b.difficulty]}">${b.difficulty}</span></div></li>`;
    el.innerHTML = `<h2>General</h2><ul class="badges">${WIKI.badges.filter(b => !b.seasonal).map(li).join("")}</ul><h2>Seasonal</h2><ul class="badges">${WIKI.badges.filter(b => b.seasonal).map(li).join("")}</ul>`;
  },
  daily(el) {
    el.innerHTML = table([
      { t: "Day", sort: false, v: r => r.day }, { t: "Points", sort: false, v: r => r[0] }, { t: "XP", sort: false, v: r => r[1] }, { t: "Items", sort: false, v: r => r[2] }
    ], WIKI.daily.map((r, i) => Object.assign([...r], { day: i + 1 === WIKI.daily.length ? `${i + 1} and later` : i + 1 })), "Daily rewards");
  },
  quests(el) {
    el.innerHTML = table([
      { t: "Talk to", sort: false, v: r => `<b>${r[0]}</b>` }, { t: "Task", sort: false, v: r => r[1] }, { t: "Reward", sort: false, v: r => r[2] }
    ], WIKI.quests, "Quests");
  },
  pass(el) {
    el.innerHTML = table([
      { t: "Level", n: 1, sort: false, v: r => r.i }, { t: "Free", sort: false, v: r => r.f }, { t: "Premium", sort: false, v: r => r.p }
    ], WIKI.passFree.map((f, i) => ({ i: i + 1, f, p: WIKI.passPremium[i] })), "Battle Pass rewards");
  },
  updates(el) {
    el.innerHTML = WIKI.updates.map(u => `<article class="update"><h2>${u.name}</h2>${u.date ? `<p class="note">${u.date}</p>` : ""}<ul>${u.list.map(x => `<li>${x}</li>`).join("")}</ul></article>`).join("");
  },
  ogHours(el) {
    const list = [...OG.hours].sort((a, b) => Number(a.hp) - Number(b.hp));
    el.innerHTML = table([
      { t: "Hour", v: r => `<a class="name" style="--c:${r.color}" href="#${slug(r.name)}-info"><img src="img/og/${r.img}.webp" alt="" width="96" height="54" loading="lazy">${r.name}</a>`, k: r => r.name },
      { t: "Health", n: 1, v: r => ogHp(r.hp), k: r => Number(r.hp) },
      { t: "Damage", n: 1, v: r => num(r.damage), k: r => r.damage },
      { t: "Chase speed", n: 1, v: r => r.speed },
      { t: "Lasts", n: 1, v: r => clock(r.time), k: r => r.time },
      { t: "Stuns to start", n: 1, v: r => ogStuns(r), k: r => r.stuns[1] },
      { t: "Item", v: r => r.item || "", k: r => r.item || "~" }
    ], list, "All hours in the 2021 version") + list.map(h => `
      <article class="hour" id="${slug(h.name)}-info" style="--c:${h.color}">
        <img src="img/og/${h.img}.webp" alt="The old Rake during ${h.name}" loading="lazy" width="960" height="540">
        <div class="txt"><h3>${h.name}</h3><p style="margin-top:12px">${h.about}</p><dl class="stats">${[
          ["Health", ogHp(h.hp)], ["Damage", num(h.damage)], ["Chase speed", h.speed], ["Lasts", clock(h.time)], ["Stuns to start", ogStuns(h)],
          ...(h.item ? [["Item you can get", h.item]] : []), ["UV Lamp", h.uv ? "Works" : "Turned off"], ["Chance", h.never ? "Never picked at random" : "1 in 22"]
        ].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
      </article>`).join("");
  },
  ogMelees(el) {
    el.innerHTML = table([
      { t: "Weapon", v: ogCell, k: r => r.name }, { t: "How to get it", v: ogGet, k: ogGetKey },
      { t: "Damage", n: 1, v: r => Array.isArray(r.damage) ? r.damage.map(num).join(" to ") : num(r.damage), k: r => Array.isArray(r.damage) ? r.damage[1] : r.damage },
      { t: "Stun", n: 1, v: r => r.stun + "s", k: r => r.stun }, { t: "Special", sort: false, v: r => r.special || "" }
    ], OG.melees, "Melee weapons in the 2021 version");
  },
  ogGuns(el) {
    el.innerHTML = table([
      { t: "Gun", v: ogCell, k: r => r.name }, { t: "How to get it", v: ogGet, k: ogGetKey },
      { t: "Damage", n: 1, v: r => r.name === "Shotgun" ? "2,500 x 8 pellets" : num(r.damage), k: r => r.name === "Shotgun" ? 20000 : r.damage },
      { t: "Headshot", n: 1, v: r => r.head === 1 ? "No bonus" : num(Math.round(r.damage * r.head)), k: r => r.name === "Shotgun" ? 20000 : r.damage * r.head },
      { t: "Time between shots", n: 1, v: r => Math.round(r.rate * 100) / 100 + "s", k: r => r.rate }, { t: "Magazine", n: 1, v: r => r.mag }, { t: "Reload", n: 1, v: r => r.reload + "s", k: r => r.reload }
    ], OG.guns, "Guns in the 2021 version");
  },
  ogArmors(el) {
    el.innerHTML = table([
      { t: "Armor", v: ogCell, k: r => r.name }, { t: "How to get it", v: ogGet, k: ogGetKey }, { t: "Your health", n: 1, v: r => num(r.health), k: r => r.health }
    ], OG.armors, "Armor in the 2021 version");
  },
  ogGear(el) {
    el.innerHTML = table([
      { t: "Item", v: ogCell, k: r => r.name }, { t: "How to get it", v: ogGet, k: ogGetKey }, { t: "What it does", v: r => r.about, sort: false }
    ], OG.gear, "Other items in the 2021 version");
  },
  latest(el) {
    const u = WIKI.updates[0];
    el.innerHTML = `<h2>${u.name}</h2><ul>${u.list.slice(0, 5).map(x => `<li>${x}</li>`).join("")}</ul><p><a href="updates.html">All updates</a></p>`;
  }
};

const page = location.pathname.split("/").pop() || "index.html";
const old = document.body.classList.contains("og");
const OG_PAGES = [["og.html", "2021 home"], ["og-hours.html", "2021 hours"], ["og-items.html", "2021 items"], ["index.html", "Back to today's game"]];
document.body.insertAdjacentHTML("afterbegin", `<header class="top"><div class="in">
  <a class="brand" href="${old ? "og.html" : "index.html"}">The Rake <b>Hour</b> Test ${old ? "2021" : "Wiki"}</a>
  <nav aria-label="Pages">${(old ? OG_PAGES : PAGES.slice(1)).map(([u, t]) => `<a href="${u}"${page === u || page + ".html" === u ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <div class="search" role="search"><input type="search" placeholder="${old ? "Search 2021" : "Search the wiki"}" aria-label="${old ? "Search the 2021 version" : "Search the wiki"}" autocomplete="off"><div class="results" aria-live="polite"></div></div>
</div></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer><p>The official wiki of The Rake Hour Test, run by the game's creator, LubiePlacki_XD321. Not affiliated with Roblox Corporation. <a href="${WIKI.playUrl}">Play the game on Roblox</a>.</p></footer>`);
document.querySelectorAll("[data-play]").forEach(a => a.href = WIKI.playUrl);
document.querySelectorAll("[data-list]").forEach(el => { render[el.dataset.list](el); enableSort(el); });
document.querySelectorAll("[data-text]").forEach(el => el.textContent = WIKI[el.dataset.text]);

const INDEX = old ? [
  ...OG.hours.map(h => [h.name, "Hour", `og-hours.html#${slug(h.name)}-info`]),
  ...["melees", "guns", "armors", "gear"].flatMap(k => OG[k].map(i => [i.name, "Item", `og-items.html#${slug(i.name)}`]))
] : [
  ...WIKI.hours.map(h => [h.name, "Hour", `hours.html#${slug(h.name)}-info`]),
  ...WIKI.hours.filter(h => h.evo).map(h => [h.evo.name, "Evolution", `hours.html#${slug(h.evo.name)}-info`]),
  ...WIKI.mutations.map(m => [m.name, "Mutation", `mutations.html#${slug(m.name)}-info`]),
  ...["melees", "guns", "armors", "gear"].flatMap(k => WIKI[k].map(i => [i.name, "Item", `items.html#${slug(i.name)}`])),
  ...WIKI.badges.map(b => [b.name, "Badge", `badges.html#${slug(b.name)}`]),
  ["Rebirth", "Guide", "guide.html#rebirths"], ["Shop tiers", "Guide", "guide.html#shop"], ["Controls", "Guide", "guide.html#controls"], ["Starting an hour", "Guide", "guide.html#start-an-hour"],
  ["Daily rewards", "Rewards", "rewards.html#daily"], ["Battle Pass", "Rewards", "rewards.html#battle-pass"], ["Quests", "Rewards", "rewards.html#quests"], ["Effects", "Items", "items.html#effects"]
];
const input = $(".search input"), out = $(".results");
let on = 0;
input.addEventListener("input", () => {
  const q = input.value.trim().toLowerCase();
  on = 0;
  if (!q) { out.innerHTML = ""; return; }
  const hits = INDEX.filter(x => x[0].toLowerCase().includes(q)).sort((a, b) => a[0].toLowerCase().indexOf(q) - b[0].toLowerCase().indexOf(q)).slice(0, 8);
  out.innerHTML = hits.length ? hits.map((h, i) => `<a class="${i ? "" : "on"}" href="${h[2]}">${h[0]}<span>${h[1]}</span></a>`).join("") : "<p>Nothing found. Try a shorter word.</p>";
});
input.addEventListener("keydown", e => {
  const links = [...out.querySelectorAll("a")];
  if (e.key === "Escape") { input.value = ""; out.innerHTML = ""; }
  if (!links.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    on = (on + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    links.forEach((l, i) => l.classList.toggle("on", i === on));
  }
  if (e.key === "Enter") links[on].click();
});
const closeSearch = () => { input.value = ""; out.innerHTML = ""; };
out.addEventListener("click", closeSearch);
document.addEventListener("click", e => { if (!e.target.closest(".search")) out.innerHTML = ""; });

if (location.hash) {
  const go = () => { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); };
  go();
  addEventListener("load", go);
}
