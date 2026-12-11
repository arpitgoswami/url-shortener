/* Airdrop Radar — live data from the free web3-discover feed (CC0, no API key).
   Falls back to a curated list if the feed is unreachable. */

const API_URL = "https://raw.githubusercontent.com/SolvoHQ/web3-discover-data/main/airdrops.json";
const TODAY = new Date("2026-12-11T00:00:00Z");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>\"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- curated fallback (Dec 2026) ---------- */

const FALLBACK = [
  { name: "Variational", ticker: "VAR", chain: "Arbitrum", type: "Points", effort: 2, cost: "Capital", deadline: null, reward: "32% of supply", note: "Genesis drop holds 32% of VAR supply, unlocked at TGE. Weekly point drops run until the launch date, targeted for Q4 2026.", source: "CoinGabbar", url: "https://www.coingabbar.com/en/top-10-crypto-airdrops-in-december-2026", confirmed: true },
  { name: "Extended", ticker: "XTEN", chain: "Ethereum L2", type: "Claim", effort: 1, cost: "Gas only", deadline: "2026-12-31", reward: "30% of supply", note: "Sign the community distribution terms before 31 Dec. 300M of the 1B genesis supply is set aside for the community and unlocks at launch.", source: "CoinGabbar", url: "https://www.coingabbar.com/en/top-10-crypto-airdrops-in-december-2026", confirmed: true },
  { name: "Kaisar Network", ticker: "KAI", chain: "Solana", type: "Points", effort: 2, cost: "Free", deadline: "2026-12-31", reward: "vKAI → KAI", note: "DePIN beta, Season 0 missions. Earned vKAI converts to KAI after TGE. Bonus round runs to 24 Dec; season closes 31 Dec.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/kaisar-network", confirmed: true },
  { name: "Cardinal", ticker: "DRV", chain: "Arbitrum Sepolia", type: "Testnet", effort: 2, cost: "Free", deadline: "2026-12-14", reward: "30,000 DRV pool", note: "Season 2 testnet trading contest on free test funds. Most margin and best single trades win. Round 2 closes 14 Dec, 17:00 UTC.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/cardinal-testnet-competition-season-2", confirmed: true },
  { name: "Ammora", ticker: "tAMM", chain: "GIWA L2", type: "Testnet", effort: 2, cost: "Free", deadline: null, reward: "20M tAMM", note: "Liquidity protocol on Upbit's GIWA network. Testnet quests, no fixed deadline. Season 2 is live.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/ammora-season-2", confirmed: true },
  { name: "FLOP Network", ticker: "FLOP", chain: "FLOP L1", type: "Testnet", effort: 3, cost: "Free", deadline: null, reward: "FLOP vouchers", note: "AI-native layer 1 backed by Arthur Hayes. Testnet vouchers come from agent chat tasks. No fixed deadline.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/flop-network-testnet", confirmed: true },
  { name: "Clocked", ticker: "USDC", chain: "Solana devnet", type: "Bounty", effort: 2, cost: "Free", deadline: "2027-02-05", reward: "$200,000 pool", note: "Paper-trading cup with zero-value coins; prizes pay in Solana USDC. Weekly rounds, sign-up closes 5 Feb 2027.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/clocked-paper-trading-competition", confirmed: true },
  { name: "Jadebound", ticker: "—", chain: "TBA", type: "Bounty", effort: 2, cost: "Free", deadline: null, reward: "$10,000 pool", note: "Guilds and creators bounty. Open to writers, artists and community builders, with no fixed deadline.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/jadebound-guilds-creators", confirmed: false },
  { name: "TokenPocket", ticker: "TPT", chain: "Multi-chain", type: "Bounty", effort: 1, cost: "Free", deadline: null, reward: "$500 pool", note: "Create-and-earn bounty for guides and content about the wallet. Small pool, low effort, rolling deadline.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/tokenpocket-create-and-earn", confirmed: false },
  { name: "Mulle Protocol", ticker: "—", chain: "GIWA L2", type: "Points", effort: 1, cost: "Free", deadline: "2026-12-31", reward: "Points → token", note: "Real-world-asset protocol in early access on GIWA. Join and stack points before the 31 Dec window shuts.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/mulle-protocol-testnet/", confirmed: true },
  { name: "Aergo", ticker: "AERGO", chain: "Aergo", type: "Claim", effort: 2, cost: "Gas only", deadline: "2026-12-31", reward: "Season 3 rewards", note: "Season 3 stakers can claim rewards plus up to 5,000 CHIP from 15 Dec. The public mainnet closes 31 Dec, so convert native AERGO before then.", source: "Airdrops.io calendar", url: "https://airdrops.io/calendar/", confirmed: true },
  { name: "Ghostdrive", ticker: "DRIVE", chain: "Base", type: "Testnet", effort: 2, cost: "Free", deadline: null, reward: "9.63% of supply", note: "Decentralised storage and private AI memory. Testnet is live; tokens go to testnet users at launch.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/ghostdrive-testnet/", confirmed: true },
  { name: "Montra", ticker: "MONTRA", chain: "Elysium", type: "Points", effort: 1, cost: "Free", deadline: null, reward: "25% of supply", note: "Token launchpad on the Elysium L2. A quarter of supply is set for the community drop. Register and stack activity early.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/montra-markets/", confirmed: false },
  { name: "Otherside", ticker: "APE", chain: "Ethereum", type: "Points", effort: 2, cost: "Capital", deadline: null, reward: "XP, NFTs, APE", note: "Free-to-play metaverse from Yuga. Play sessions earn XP and NFTs that feed the $APE reward track.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/otherside-metaverse/", confirmed: true },
  { name: "Delpho", ticker: "—", chain: "TBA", type: "Points", effort: 2, cost: "Capital", deadline: null, reward: "Points", note: "Points for deposits, stablecoins, staking and liquidity. Capital at risk, so size it like any DeFi position.", source: "AirdropAlert", url: "https://airdropalert.com/browse-airdrops", confirmed: false },
  { name: "Kenomic AI", ticker: "—", chain: "TBA", type: "Testnet", effort: 2, cost: "Free", deadline: null, reward: "Testnet allocation", note: "Conversational AI token factory. Testnet quests, added to trackers on 3 Dec.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/kenomic-ai-testnet/", confirmed: false },
  { name: "Travala Xmas Sprint", ticker: "AVA", chain: "BNB Chain", type: "Points", effort: 1, cost: "Free", deadline: "2026-12-31", reward: "$500 in rewards", note: "Holiday community sprint for the travel booking platform. Small rewards, quick tasks, ends 31 Dec.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/travala-xmas-sprint", confirmed: false },
  { name: "Leafy", ticker: "—", chain: "TBA", type: "Points", effort: 1, cost: "Free", deadline: "2026-12-31", reward: "Token drop", note: "Early campaign with easy social tasks. Terms are thin, so confirm the official link before you sign anything.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/leafy", confirmed: false },
  { name: "Formation", ticker: "—", chain: "TBA", type: "Waitlist", effort: 1, cost: "Free", deadline: null, reward: "Early adopter spot", note: "Waitlist and early-adopter program. Highest staff rating on the tracker for this group, no deadline yet.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/formation", confirmed: false },
  { name: "Laserbeam", ticker: "—", chain: "TBA", type: "Waitlist", effort: 1, cost: "Free", deadline: null, reward: "Early adopter spot", note: "Simple waitlist entry. Nothing to sign, nothing to pay. Useful only if the project ships.", source: "AirdropVillage", url: "https://www.airdropvillage.io/airdrops/laserbeam-waitlist", confirmed: false },
  { name: "MEXC Airdrop+", ticker: "MX", chain: "MEXC", type: "Bounty", effort: 2, cost: "Free", deadline: null, reward: "Weekly rounds", note: "Exchange-run airdrop rounds with weekly rewards. Needs a verified MEXC account and, usually, a deposit to qualify.", source: "AirdropAlert", url: "https://airdropalert.com/airdrops/mexc-airdrop/", confirmed: true }
];

/* ---------- state ---------- */

const state = { q: "", risk: "all", sort: "deadline", hideEnded: true, data: [], source: "curated", generatedAt: null, loading: true, error: null };

/* ---------- helpers ---------- */

function endDate(d) {
  return d ? new Date(d + "T23:59:59Z") : null;
}

function daysLeft(d) {
  const end = endDate(d);
  if (!end) return null;
  return Math.ceil((end - TODAY) / 86400000);
}

function formatDate(d) {
  const end = endDate(d);
  if (!end) return null;
  const day = end.getUTCDate();
  const month = MONTHS[end.getUTCMonth()];
  const year = end.getUTCFullYear() === 2026 ? "" : " " + end.getUTCFullYear();
  return day + " " + month + year;
}

function deadlineHTML(d) {
  if (!d) return '<span class="deadline open">Open</span>';
  const left = daysLeft(d);
  if (left !== null && left < 0) return '<span class="deadline open">Ended</span>';
  const soon = left !== null && left <= 7;
  return `<span class="deadline ${soon ? "soon" : ""}">${formatDate(d)}</span>`;
}

function effortHTML(n) {
  let dots = "";
  for (let i = 1; i <= 3; i++) dots += `<i class="${i <= n ? "on" : ""}"></i>`;
  return `<span class="effort" title="Effort ${n} of 3" aria-label="Effort ${n} of 3">${dots}</span>`;
}

const typeClass = (t) => "tag tag-" + String(t).toLowerCase();

function normalizeCost(cf) {
  const s = String(cf || "").toLowerCase();
  if (/gas only/.test(s)) return "Gas only";
  if (/\$0|free|no minimum|no cost/.test(s)) return "Free";
  return "Capital";
}

function effortFromStr(s) {
  const m = String(s || "").match(/(\d+)/);
  const n = m ? parseInt(m[1], 10) : 0;
  if (!n || n <= 10) return 1;
  if (n <= 20) return 2;
  return 3;
}

function mapEntry(e) {
  const deadline = (e.deadline && e.deadline !== "ongoing") ? e.deadline : null;
  const risk = String(e.risk || "unverified").toLowerCase();
  const confirmed = risk === "verified";
  return {
    name: e.project,
    ticker: "—",
    chain: e.chain,
    risk: risk,
    type: risk === "verified" ? "Verified" : (risk === "caution" ? "Caution" : "Unverified"),
    effort: effortFromStr(e.effort),
    cost: normalizeCost(e.costFloor),
    costFloor: e.costFloor,
    deadline: deadline,
    reward: e.action ? e.action.slice(0, 60) : "",
    note: e.blurb || e.notes || "",
    source: "web3-discover",
    url: e.officialUrl || "#",
    confirmed: confirmed
  };
}

/* ---------- fetch ---------- */

async function loadAirdrops() {
  state.loading = true;
  state.error = null;
  render();
  try {
    const res = await fetch(API_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    const entries = Array.isArray(json.entries) ? json.entries : [];
    if (!entries.length) throw new Error("empty feed");
    state.data = entries.map(mapEntry);
    state.source = "live";
    state.generatedAt = json.generatedAt || null;
  } catch (err) {
    state.data = FALLBACK.map((f) => ({ ...f, risk: f.confirmed ? "verified" : "unverified", costFloor: f.cost }));
    state.source = "curated";
    state.generatedAt = null;
    state.error = String(err && err.message ? err.message : err);
  } finally {
    state.loading = false;
    render();
    renderStats();
  }
}

/* ---------- state ---------- */

function sortList(items) {
  const copy = items.slice();
  if (state.sort === "name") {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === "effort") {
    copy.sort((a, b) => a.effort - b.effort || a.name.localeCompare(b.name));
  } else {
    copy.sort((a, b) => {
      const da = daysLeft(a.deadline);
      const db = daysLeft(b.deadline);
      if (da === null && db === null) return a.name.localeCompare(b.name);
      if (da === null) return 1;
      if (db === null) return -1;
      return da - db;
    });
  }
  return copy;
}

function matches(item) {
  if (state.risk !== "all" && item.risk !== state.risk) return false;
  if (state.hideEnded) {
    const left = daysLeft(item.deadline);
    if (left !== null && left < 0) return false;
  }
  if (!state.q) return true;
  const hay = [item.name, item.chain, item.note, item.costFloor, item.reward].join(" ").toLowerCase();
  return state.q.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

/* ---------- render ---------- */

function rowHTML(item) {
  const meta = [item.chain, item.cost, item.deadline ? formatDate(item.deadline) : "Open"].join(" · ");
  const riskTag = item.risk === "verified" ? "tag-points" : (item.risk === "caution" ? "tag-claim" : "tag-waitlist");
  return `
    <article class="row" data-name="${esc(item.name)}">
      <div class="row-name-wrap">
        <a class="row-name" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer nofollow">
          ${esc(item.name)}
          <span class="row-ticker">${esc(item.ticker)}</span>
        </a>
        <p class="row-note">${esc(item.note)}</p>
      </div>
      <span class="row-meta col-chain">${esc(item.chain)}</span>
      <span class="col-type"><span class="${typeClass(item.type)} ${riskTag}">${esc(item.type)}</span></span>
      <span class="col-effort">${effortHTML(item.effort)}</span>
      <span class="row-meta col-cost" title="${esc(item.costFloor || item.cost)}">${esc(item.cost)}</span>
      <span class="col-deadline">${deadlineHTML(item.deadline)}</span>
      <a class="row-arrow" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer nofollow" aria-label="Open source for ${esc(item.name)}">
        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
      </a>
      <div class="row-meta-mobile">
        <span>${esc(meta)}</span>
      </div>
    </article>`;
}

function render() {
  const listEl = $("#list");
  if (state.loading) {
    listEl.innerHTML = '<p class="empty">Loading live airdrops…</p>';
    $("#empty").hidden = true;
    $("#count").textContent = "";
    return;
  }
  const items = sortList(state.data.filter(matches));
  listEl.innerHTML = items.map(rowHTML).join("");
  $("#empty").hidden = items.length > 0;
  $("#count").textContent = items.length + " of " + state.data.length + " campaigns";
  const meta = $("#liveMeta");
  if (meta) {
    if (state.source === "live") {
      meta.textContent = "Live feed · web3-discover · " + (state.generatedAt ? "updated " + state.generatedAt.slice(0, 10) : "updated daily");
    } else {
      meta.textContent = "Curated list (live feed unavailable" + (state.error ? ": " + state.error : "") + ")";
    }
  }
}

function renderStats() {
  const data = state.data;
  const chains = new Set(data.map((a) => a.chain));
  const soon = data.filter((a) => {
    const left = daysLeft(a.deadline);
    return left !== null && left >= 0 && left <= 7;
  }).length;
  $("#statTotal").textContent = data.length;
  $("#statFree").textContent = data.filter((a) => a.cost === "Free").length;
  $("#statSoon").textContent = soon;
  $("#statChains").textContent = chains.size;
}

/* ---------- events ---------- */

$("#q").addEventListener("input", (e) => {
  state.q = e.target.value.trim();
  render();
});

$("#sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  render();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    state.risk = chip.dataset.risk;
    render();
  });
});

document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== $("#q")) {
    e.preventDefault();
    $("#q").focus();
  }
});

const refreshBtn = $("#refresh");
if (refreshBtn) {
  refreshBtn.addEventListener("click", () => loadAirdrops());
}

const hideEndedEl = $("#hideEnded");
if (hideEndedEl) {
  hideEndedEl.addEventListener("change", (e) => {
    state.hideEnded = e.target.checked;
    render();
  });
}

loadAirdrops();
