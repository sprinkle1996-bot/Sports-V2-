/* ---------- GENERATE CRISP 180x180 FOOTBALL FIELD ICON FOR iOS ---------- */
(function generateFootballFieldIcon() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 180;
    canvas.height = 180;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#1b5e20";
    ctx.fillRect(0, 0, 180, 180);

    ctx.fillStyle = "#216e27";
    for (let y = 26; y < 154; y += 32) ctx.fillRect(0, y, 180, 16);

    ctx.fillStyle = "#124216";
    ctx.fillRect(0, 0, 180, 26);
    ctx.fillRect(0, 154, 180, 26);

    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, 152, 152);

    ctx.lineWidth = 2.5;
    [26, 58, 90, 122, 154].forEach(y => {
      ctx.beginPath(); ctx.moveTo(14, y); ctx.lineTo(166, y); ctx.stroke();
    });

    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    for (let y = 34; y <= 146; y += 16) {
      if (y === 58 || y === 90 || y === 122) continue;
      ctx.beginPath();
      ctx.moveTo(64, y); ctx.lineTo(72, y);
      ctx.moveTo(108, y); ctx.lineTo(116, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.ellipse(90, 90, 25, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#7a3b14";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(79, 90); ctx.lineTo(101, 90);
    [83, 88, 93, 98].forEach(x => { ctx.moveTo(x, 86); ctx.lineTo(x, 94); });
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.stroke();

    const pngUrl = canvas.toDataURL("image/png");
    const link = document.getElementById("apple-icon-link");
    if (link) link.href = pngUrl;
  } catch {}
})();

const STORAGE_KEY = "sportsHubFavorites_v1";
const LEAGUE_ORDER_KEY = "sportsHubLeagueOrder_v1";
const PLAYOFF_LEAGUES = new Set([
  "football/college-football",
  "football/nfl",
  "basketball/nba",
  "hockey/nhl",
  "baseball/mlb",
  "soccer/uefa.champions"
]);

const DK_LEAGUE_URLS = {
  "football/college-football": "https://sportsbook.draftkings.com/leagues/football/ncaaf",
  "basketball/mens-college-basketball": "https://sportsbook.draftkings.com/leagues/basketball/ncaab",
  "football/nfl": "https://sportsbook.draftkings.com/leagues/football/nfl",
  "soccer/eng.1": "https://sportsbook.draftkings.com/leagues/soccer/england---premier-league",
  "soccer/uefa.champions": "https://sportsbook.draftkings.com/leagues/soccer/uefa-champions-league",
  "racing/f1": "https://sportsbook.draftkings.com/leagues/motorsports/formula-1",
  "golf/pga": "https://sportsbook.draftkings.com/leagues/golf/pga-tour",
  "golf/eur": "https://sportsbook.draftkings.com/leagues/golf/dp-world-tour",
  "hockey/nhl": "https://sportsbook.draftkings.com/leagues/hockey/nhl",
  "basketball/nba": "https://sportsbook.draftkings.com/leagues/basketball/nba",
  "baseball/mlb": "https://sportsbook.draftkings.com/leagues/baseball/mlb",
  "cricket/8048": "https://sportsbook.draftkings.com/leagues/cricket/indian-premier-league"
};

const LEAGUES = [
  {
    path: "football/college-football", label: "CFB", type: "team",
    subreddit: "CFB", queryParams: "groups=80&limit=200", allLabel: "All FBS",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" },
      { name: "ESPN", id: "UCiWLfSweyRNmLpgEHekhoAg" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/college-football/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/ncaaf/rss.xml" }
    ]
  },
  {
    path: "basketball/mens-college-basketball", label: "CBB", type: "team",
    subreddit: "CollegeBasketball", queryParams: "groups=50&limit=200", allLabel: "All D1",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "ESPN", id: "UCiWLfSweyRNmLpgEHekhoAg" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/college-basketball/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/ncaab/rss.xml" }
    ]
  },
  {
    path: "football/nfl", label: "NFL", type: "team",
    subreddit: "nfl",
    ytChannels: [
      { name: "NFL", id: "UCDVYQ4Zhbm3S2dlz7P1GBDg" },
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" },
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nfl/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nfl/rss.xml" }
    ]
  },
  {
    path: "soccer/eng.1", label: "EPL", type: "team",
    subreddit: "soccer",
    ytChannels: [
      { name: "NBC Sports", id: "UCqZQlzSHbVJrwrn5XvzrzcA" }
    ],
    rss: [
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/football/premier-league/rss.xml" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/soccer/" }
    ]
  },
  {
    path: "soccer/uefa.champions", label: "UCL", type: "team",
    subreddit: "soccer",
    ytChannels: [
      { name: "CBS Sports", id: "UCja8sZ2T4ylIqjggA1Zuukg" }
    ],
    rss: [
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/football/champions-league/rss.xml" },
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/soccer/" }
    ]
  },
  {
    path: "racing/f1", label: "F1", type: "leaderboard",
    subreddit: "formula1",
    ytChannels: [
      { name: "Formula 1", id: "UCB_qr75-ydFVKSF9Dmo6izg" }
    ],
    rss: [
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/formula1/rss.xml" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/f1/rss.xml" }
    ]
  },
  {
    path: "golf/pga", label: "Golf", type: "leaderboard",
    subTours: [
      { path: "golf/pga", label: "PGA Tour" },
      { path: "golf/eur", label: "DP World Tour" }
    ],
    subreddit: "golf",
    ytChannels: [
      { name: "PGA TOUR", id: "UCKwGZZMrhNYKzucCtTPY2Nw" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/golf/" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/golf/rss.xml" }
    ]
  },
  {
    path: "hockey/nhl", label: "NHL", type: "team",
    subreddit: "hockey",
    ytChannels: [
      { name: "NHL", id: "UCqFMzb-4AUf6WAIbl132QKA" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nhl/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nhl/rss.xml" }
    ]
  },
  {
    path: "basketball/nba", label: "NBA", type: "team",
    subreddit: "nba",
    ytChannels: [
      { name: "NBA", id: "UCWJ2lWNubArHWmf3FIHbfcQ" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/nba/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/nba/rss.xml" }
    ]
  },
  {
    path: "baseball/mlb", label: "MLB", type: "team",
    subreddit: "baseball",
    ytChannels: [
      { name: "MLB", id: "UCoLrcjPV5PbUrUyXq5mjc_A" }
    ],
    rss: [
      { source: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/mlb/" },
      { source: "Yahoo Sports", url: "https://sports.yahoo.com/mlb/rss.xml" }
    ]
  },
  {
    path: "cricket/8048", label: "IPL", type: "team",
    subreddit: "IPL",
    ytChannels: [
      { name: "ESPNcricinfo", id: "UCkBY0aHJP9BwjZLDYxAQrKg" }
    ],
    rss: [
      { source: "ESPNcricinfo", url: "https://www.espncricinfo.com/rss/content/story/feeds/6.xml" },
      { source: "BBC Sport", url: "https://feeds.bbci.co.uk/sport/cricket/rss.xml" }
    ]
  }
];

/* ---------- 2026 F1 DRIVER-TO-TEAM FALLBACK MAP ---------- */
const F1_DRIVER_TEAMS = [
  { match: ["norris", "piastri", "fornaroli"], team: "McLaren" },
  { match: ["russell", "antonelli", "vesti"], team: "Mercedes" },
  { match: ["leclerc", "hamilton", "beganovic"], team: "Ferrari" },
  { match: ["verstappen", "hadjar", "iwasa"], team: "Red Bull" },
  { match: ["lawson", "lindblad", "tsunoda", "tsolov"], team: "Racing Bulls" },
  { match: ["alonso", "stroll", "crawford"], team: "Aston Martin" },
  { match: ["albon", "sainz", "browning"], team: "Williams" },
  { match: ["gasly", "colapinto", "aron", "mini"], team: "Alpine" },
  { match: ["ocon", "bearman", "hirakawa", "camara", "câmara"], team: "Haas" },
  { match: ["bortoleto", "hulkenberg", "hülkenberg", "slater"], team: "Audi" },
  { match: ["perez", "pérez", "bottas", "herta"], team: "Cadillac" }
];

function getF1DriverTeam(compObj, driverName) {
  const apiTeam = compObj?.vehicle?.manufacturer
    || compObj?.team?.shortDisplayName
    || compObj?.team?.displayName
    || compObj?.team?.name
    || compObj?.athlete?.team?.shortDisplayName
    || compObj?.athlete?.team?.displayName
    || compObj?.manufacturer?.name
    || "";
  if (apiTeam) return apiTeam;

  const lower = (driverName || "").toLowerCase();
  for (const entry of F1_DRIVER_TEAMS) {
    if (entry.match.some(m => lower.includes(m))) return entry.team;
  }
  return "";
}

/* ---------- DRAFTKINGS DIRECT-TO-GAME / LEAGUE LINK ---------- */
function renderDraftKingsPill(comp, leaguePath, state) {
  if (state === "post") return "";
  const odds = comp?.odds?.[0];
  let url = "";
  const candidates = [
    odds?.link?.href,
    typeof odds?.link === "string" ? odds.link : "",
    odds?.url,
    odds?.provider?.url
  ];
  for (const c of candidates) {
    if (c && typeof c === "string" && c.toLowerCase().includes("draftkings.com")) {
      url = c;
      break;
    }
  }
  if (!url) url = DK_LEAGUE_URLS[leaguePath] || "";
  if (!url) return "";
  return `<a class="dk-pill" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">👑 DraftKings</a>`;
}

/* ---------- REDDIT GAME & POST-GAME THREAD LINKS ---------- */
function renderRedditPills(leaguePath, awayName, homeName, eventName = "") {
  const league = leagueMap[leaguePath];
  if (!league?.subreddit) return "";
  const sub = league.subreddit;
  const base = `https://www.reddit.com/r/${sub}/search/?restrict_sr=1&sort=new&t=week&q=`;

  let liveLabel = "Game Thread";
  let postLabel = "Post Game";
  let liveQuery = "";
  let postQuery = "";

  if (leaguePath.startsWith("soccer/") || leaguePath.startsWith("cricket/")) {
    liveLabel = "Match Thread"; postLabel = "Post-Match";
    liveQuery = `Match Thread ${awayName} ${homeName}`;
    postQuery = `Post Match Thread ${awayName} ${homeName}`;
  } else if (leaguePath === "racing/f1") {
    liveLabel = "Race Thread"; postLabel = "Post-Race";
    liveQuery = `Race Discussion ${eventName}`;
    postQuery = `Post-Race Discussion ${eventName}`;
  } else if (leaguePath === "golf/pga" || leaguePath === "golf/eur") {
    liveLabel = "Event Thread"; postLabel = "Post-Round";
    liveQuery = `${eventName} Discussion`;
    postQuery = `${eventName} Post`;
  } else {
    liveQuery = `Game Thread ${awayName} ${homeName}`;
    postQuery = `Post Game Thread ${awayName} ${homeName}`;
  }

  return `
    <a class="reddit-pill" href="${base}${encodeURIComponent(liveQuery)}" target="_blank" rel="noopener noreferrer">💬 ${liveLabel}</a>
    <a class="reddit-pill" href="${base}${encodeURIComponent(postQuery)}" target="_blank" rel="noopener noreferrer">💬 ${postLabel}</a>
  `;
}

/* ---------- GAMBLING AD & PROMO FILTER ---------- */
const GAMBLING_AD_REGEX = /\b(draftkings|fanduel|betmgm|caesars\s*sportsbook|bet365|espn\s*bet|fanatics\s*sportsbook|hard\s*rock\s*bet|betrivers|prizepicks|underdog\s*fantasy|sleeper\s*promo|sportsbook|promo\s*code|bonus\s*bets?|no\s*sweat|deposit\s*match|sign[\s-]?up\s*bonus|bet\s*\$\d+|get\s*\$\d+|best\s*bets?|player\s*props?|prop\s*bets?|same\s*game\s*parlay|parlay\s*picks?|ats\s*picks?|against\s*the\s*spread|moneyline\s*picks?|over\/under\s*picks?|how\s*to\s*bet|betting\s*odds|betting\s*picks?|odds,\s*picks|picks,\s*odds|free\s*picks|wager|gambling)\b/i;

function isGamblingAd(article) {
  const text = `${article.title || ""} ${article.description || ""} ${article.link || ""}`;
  return GAMBLING_AD_REGEX.test(text);
}

/* ---------- HOW TO WATCH MAPPING ---------- */
const YTTV_CHANNELS = [
  "abc", "cbs", "nbc", "fox", "cw", "the cw",
  "espn", "espn2", "espnu", "espnews", "espn deportes",
  "fs1", "fs2", "tnt", "tbs", "trutv", "usa", "usa net", "cnbc",
  "nfl net", "nfl network", "nba tv", "nbatv", "nhl net", "nhl network",
  "golf", "golf channel", "cbssn", "cbs sports network",
  "secn", "sec network", "accn", "acc network", "btn", "big ten network",
  "ion", "pbs", "telemundo", "univision", "tudn"
];

const STREAMING_APPS = [
  { match: ["espn+", "espn plus", "secn+", "accnx"], url: "https://www.espn.com/watch/" },
  { match: ["peacock"], url: "https://www.peacocktv.com/watch/sports" },
  { match: ["paramount+"], url: "https://www.paramountplus.com/live-tv/" },
  { match: ["prime video", "amazon", "tnf"], url: "https://www.amazon.com/gp/video/sports" },
  { match: ["apple tv", "appletv"], url: "https://tv.apple.com/sports" },
  { match: ["max", "hbo max"], url: "https://play.max.com/sports" },
  { match: ["netflix"], url: "https://www.netflix.com/" },
  { match: ["f1 tv", "f1tv"], url: "https://f1tv.formula1.com/" },
  { match: ["mlb.tv", "mlbtv"], url: "https://www.mlb.com/live-stream-games" },
  { match: ["nfl+"], url: "https://www.nfl.com/plus/" },
  { match: ["nba league pass"], url: "https://www.nba.com/watch/league-pass-stream" },
  { match: ["hulu"], url: "https://www.hulu.com/hub/sports" },
  { match: ["roku"], url: "https://therokuchannel.roku.com/" },
  { match: ["willow"], url: "https://www.willow.tv/" }
];

function resolveWatchLink(channelName) {
  const clean = (channelName || "").trim();
  const lower = clean.toLowerCase();
  if (!clean) return null;

  for (const app of STREAMING_APPS) {
    if (app.match.some(m => lower.includes(m))) {
      return { channel: clean, url: app.url, type: "stream", text: `▶ ${clean}` };
    }
  }

  if (YTTV_CHANNELS.some(ch => lower === ch || lower.startsWith(ch + " "))) {
    return { channel: clean, url: "https://tv.youtube.com/live", type: "yttv", text: `▶ ${clean} · YTTV` };
  }

  return { channel: clean, url: null, type: "other", text: clean };
}

function extractBroadcasts(comp) {
  const names = new Set();
  (comp?.broadcasts || []).forEach(b => {
    if (Array.isArray(b.names)) b.names.forEach(n => names.add(n));
    if (b.media?.shortName) names.add(b.media.shortName);
  });
  (comp?.geoBroadcasts || []).forEach(gb => {
    if (gb.media?.shortName) names.add(gb.media.shortName);
  });
  return Array.from(names).map(resolveWatchLink).filter(Boolean);
}

function renderWatchPills(comp) {
  const links = extractBroadcasts(comp);
  if (links.length === 0) return "";
  return links.slice(0, 3).map(item => {
    if (!item.url) return `<span class="watch-pill">${escapeHtml(item.text)}</span>`;
    return `<a class="watch-pill ${item.type}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.text)}</a>`;
  }).join("");
}

function formatMoneyline(val) {
  if (val === undefined || val === null || val === "") return "";
  const num = Number(val);
  if (Number.isNaN(num)) return String(val);
  return num > 0 ? `+${num}` : `${num}`;
}

function renderOddsStrip(comp, state, away, home) {
  if (state === "post") return "";
  const odds = comp?.odds?.[0];
  if (!odds) return "";

  const parts = [];
  if (odds.details && odds.details !== "EVEN") parts.push(odds.details);
  else if (odds.details === "EVEN") parts.push("PK");

  if (odds.overUnder !== undefined && odds.overUnder !== null) {
    parts.push(`O/U ${odds.overUnder}`);
  }

  const awayML = formatMoneyline(odds.awayTeamOdds?.moneyLine);
  const homeML = formatMoneyline(odds.homeTeamOdds?.moneyLine);
  if (awayML && homeML) {
    const awayAbbr = away?.team?.abbreviation || "Away";
    const homeAbbr = home?.team?.abbreviation || "Home";
    parts.push(`ML ${awayAbbr} ${awayML} / ${homeAbbr} ${homeML}`);
  }

  if (parts.length === 0) return "";
  return `
    <div class="odds-strip">
      <span class="odds-label">Odds</span>
      <span>${parts.map(escapeHtml).join(' <span class="odds-sep">·</span> ')}</span>
    </div>
  `;
}

/* ---------- X (TWITTER) WIDGET LOADER ---------- */
let xWidgetLoaded = false;
function ensureXWidgetScript(container) {
  if (window.twttr?.widgets) {
    window.twttr.widgets.load(container);
    return;
  }
  if (!xWidgetLoaded) {
    xWidgetLoaded = true;
    const s = document.createElement("script");
    s.src = "https://platform.twitter.com/widgets.js";
    s.async = true;
    s.onload = () => { if (window.twttr?.widgets) window.twttr.widgets.load(container); };
    document.body.appendChild(s);
  }
}

function guessXHandle(team, leaguePath) {
  const name = (team?.shortDisplayName || team?.name || "").toLowerCase();
  const abbr = (team?.abbreviation || "").toLowerCase();
  const map = {
    "clemson": leaguePath.includes("basketball") ? "ClemsonMBB" : "ClemsonFB",
    "south carolina": leaguePath.includes("basketball") ? "GamecockMBB" : "GamecockFB",
    "capitals": "Capitals",
    "commanders": "Commanders",
    "cowboys": "dallascowboys",
    "padres": "Padres",
    "panthers": leaguePath.includes("hockey") ? "FlaPanthers" : "Panthers",
    "chiefs": "Chiefs",
    "eagles": "Eagles",
    "ravens": "Ravens",
    "bills": "BuffaloBills",
    "lions": "Lions",
    "49ers": "49ers",
    "lakers": "Lakers",
    "celtics": "celtics",
    "warriors": "warriors",
    "arsenal": "Arsenal",
    "liverpool": "LFC",
    "man city": "ManCity",
    "chelsea": "ChelseaFC",
    "man utd": "ManUtd",
    "real madrid": "realmadrid",
    "barcelona": "FCBarcelona",
    "mumbai indians": "mipaltan",
    "chennai super kings": "ChennaiIPL",
    "royal challengers": "RCBTweets",
    "kolkata knight riders": "KKRiders",
    "sunrisers hyderabad": "SunRisers",
    "delhi capitals": "DelhiCapitals",
    "rajasthan royals": "rajasthanroyals",
    "punjab kings": "PunjabKingsIPL",
    "gujarat titans": "gujarat_titans",
    "lucknow super giants": "LucknowIPL"
  };
  for (const [k, handle] of Object.entries(map)) {
    if (name.includes(k)) return handle;
  }
  return (team?.name || team?.shortDisplayName || abbr).replace(/[^a-zA-Z0-9]/g, "");
}

/* ---------- DOM REFERENCES & CACHES ---------- */
const leagueMap = Object.fromEntries(LEAGUES.map(l => [l.path, l]));
const leagueButtonsEl = document.getElementById("league-buttons");
const contentEl = document.getElementById("content");
const viewTabsRowEl = document.getElementById("view-tabs-row");
const favPanelEl = document.getElementById("fav-panel");
const favPanelTitleEl = document.getElementById("fav-panel-title");
const resetOrderBtnEl = document.getElementById("reset-order-btn");
const favChipsEl = document.getElementById("fav-chips");
const favInputEl = document.getElementById("fav-input");
const favLeagueSelectEl = document.getElementById("fav-league-select");
const collegeFilterEl = document.getElementById("college-filter");
const collegeAllLabelEl = document.getElementById("college-all-label");
const golfFilterEl = document.getElementById("golf-filter");
const dateBarEl = document.getElementById("date-bar");
const customDateInputEl = document.getElementById("custom-date-input");
const customDateLabelEl = document.getElementById("custom-date-label");
const statusFilterEl = document.getElementById("status-filter");
const statusAllBtnEl = document.getElementById("status-all-btn");
const statusLiveBtnEl = document.getElementById("status-live-btn");
const statusFinalBtnEl = document.getElementById("status-final-btn");
const standingsModeBarEl = document.getElementById("standings-mode-bar");
const searchInputEl = document.getElementById("search-input");
const searchClearEl = document.getElementById("search-clear");
const searchWrapEl = document.querySelector(".search-wrap");
const refreshBtnEl = document.getElementById("refresh-btn");
const ptrIndicatorEl = document.getElementById("ptr-indicator");

const playerModalBackdropEl = document.getElementById("player-modal-backdrop");
const pmAvatarEl = document.getElementById("pm-avatar");
const pmNameEl = document.getElementById("pm-name");
const pmSubEl = document.getElementById("pm-sub");
const pmBodyEl = document.getElementById("pm-body");

const newsModalBackdropEl = document.getElementById("news-modal-backdrop");
const nmSourceEl = document.getElementById("nm-source");
const nmMetaEl = document.getElementById("nm-meta");
const nmBodyEl = document.getElementById("nm-body");

const teamPageEl = document.getElementById("team-page");
const tpHeroEl = document.getElementById("tp-hero");
const tpWatermarkEl = document.getElementById("tp-watermark");
const tpNameEl = document.getElementById("tp-name");
const tpSubEl = document.getElementById("tp-sub");
const tpFollowBtnEl = document.getElementById("tp-follow-btn");
const tpBodyEl = document.getElementById("tp-body");

const summaryCache = new Map();
const recapCache = new Map();
const espnLeagueNewsCache = new Map();
const teamScheduleCache = new Map();
const teamDetailCache = new Map();
const recentScoreboardCache = new Map();
const standingsCache = new Map();
const standingsRawCache = new Map();
const cfbRankingsCache = new Map();
const ytChannelCache = new Map();
const playerStatsCache = new Map();
const articleBodyCache = new Map();
const espnArticleCache = new Map();
const openDrawers = new Map();
const openLeaderboardRecaps = new Set();
const selectedF1Sessions = new Map();
const expandedLeaderboards = new Set();
const golfLeaderboardLookup = new Map();
const golferRoundCache = new Map();

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripHtml(html) {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return (tmp.textContent || tmp.innerText || "").trim();
}

function sanitizeRecapHtml(rawHtml) {
  const wrap = document.createElement("div");
  wrap.innerHTML = rawHtml || "";
  wrap.querySelectorAll("script, style, iframe, aside, figure, img, video, audio, form, button").forEach(el => el.remove());
  wrap.querySelectorAll("a").forEach(a => {
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener noreferrer");
  });
  return wrap.innerHTML.trim();
}

function toHttps(url) {
  if (!url || typeof url !== "string") return "";
  return url.replace(/^http:\/\//i, "https://");
}

/* ---------- CUSTOM LEAGUE TAB ORDER (SAVED IN LOCALSTORAGE) ---------- */
function getOrderedLeagues() {
  try {
    const saved = JSON.parse(localStorage.getItem(LEAGUE_ORDER_KEY));
    if (Array.isArray(saved) && saved.length > 0) {
      const valid = saved.map(p => leagueMap[p]).filter(Boolean);
      const seen = new Set(valid.map(l => l.path));
      const missing = LEAGUES.filter(l => !seen.has(l.path));
      return [...valid, ...missing];
    }
  } catch {}
  return LEAGUES.slice();
}

function saveLeagueOrder(paths) {
  try { localStorage.setItem(LEAGUE_ORDER_KEY, JSON.stringify(paths)); } catch {}
}

function resetLeagueOrder() {
  try { localStorage.removeItem(LEAGUE_ORDER_KEY); } catch {}
  buildNavigation();
  if (currentLeague === "live-all") renderAllLiveScoreboard();
}

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}

let favorites = loadFavorites();
function saveFavorites() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); } catch {}
}

function getLeagueFavs(leaguePath) { return favorites[leaguePath] || []; }
function getActiveFavLeagues() { return getOrderedLeagues().filter(l => getLeagueFavs(l.path).length > 0); }
function hasAnyFavorites() { return getActiveFavLeagues().length > 0; }

let currentLeague = hasAnyFavorites() ? "my-teams" : getOrderedLeagues()[0].path;
let currentView = "scores";
let collegeFilter = "all";
let golfTourFilter = "all";
let statusFilter = "all";
let standingsMode = "tables";
let dateMode = "today";
let customDateStr = "";
let selectedStandingsGroup = "all";
let searchQuery = "";
let lastEvents = [];
let lastCombinedItems = [];
let lastAllLiveData = [];
let lastNewsArticles = [];
let displayedNewsArticles = [];
let displayedTeamNewsArticles = [];
let lastCombinedStandings = [];
let suppressLeagueClick = false;
let activeTeamPage = null;

/* ---------- IN-APP NEWS ARTICLE READER ---------- */
window.__closeNewsModal = function() {
  newsModalBackdropEl.classList.remove("open");
};

function extractReadableParagraphs(htmlText) {
  const doc = new DOMParser().parseFromString(htmlText, "text/html");
  doc.querySelectorAll("script, style, nav, header, footer, aside, form, iframe, noscript").forEach(el => el.remove());
  const root = doc.querySelector("article") || doc.querySelector("main") || doc.body;
  const paras = Array.from(root.querySelectorAll("p"))
    .map(p => (p.textContent || "").replace(/\s+/g, " ").trim())
    .filter(t => t.length >= 45 && !/^(subscribe|sign up|cookie|advertisement|copyright|all rights reserved)/i.test(t));

  const unique = [];
  const seen = new Set();
  for (const p of paras) {
    if (!seen.has(p)) {
      seen.add(p);
      unique.push(p);
    }
    if (unique.length >= 20) break;
  }
  return unique;
}

window.__openNewsModal = async function(idx) {
  const article = displayedNewsArticles[Number(idx)];
  if (!article) return;

  if (isEspnArticleUrl(article.link)) {
    openEspnArticleInApp(article, article.leagueLabel || "ESPN");
    return;
  }

  nmSourceEl.textContent = article.source || "News";
  const timeAgo = formatTimeAgo(article.pubDate);
  nmMetaEl.textContent = [article.leagueLabel, timeAgo].filter(Boolean).join(" · ");

  const rssHtml = sanitizeRecapHtml(article.contentHtml || "");
  const rssPlainLen = stripHtml(rssHtml).length;
  const fallbackText = article.description || "";

  const renderBody = (storyHtml, statusMsg = "") => `
    ${article.image ? `<img class="news-reader-hero" src="${escapeHtml(article.image)}" alt="" />` : ""}
    <h3 class="news-reader-headline">${escapeHtml(article.title || "Untitled")}</h3>
    <div class="recap-story">${storyHtml || `<p>${escapeHtml(fallbackText)}</p>`}</div>
    ${statusMsg ? `<div class="news-reader-status">${escapeHtml(statusMsg)}</div>` : ""}
    ${article.link ? `<a class="news-reader-source-link" data-external="true" href="${escapeHtml(article.link)}" target="_blank" rel="noopener noreferrer">View original on ${escapeHtml(article.source || "source")} ↗</a>` : ""}
  `;

  newsModalBackdropEl.classList.add("open");
  nmBodyEl.scrollTop = 0;

  if (article.link && articleBodyCache.has(article.link)) {
    nmBodyEl.innerHTML = renderBody(articleBodyCache.get(article.link));
    return;
  }

  const needsFullFetch = Boolean(article.link && rssPlainLen < 450);
  nmBodyEl.innerHTML = renderBody(rssHtml, needsFullFetch ? "Loading full article..." : "");

  if (!needsFullFetch) return;

  try {
    const res = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(article.link)}`);
    if (!res.ok) throw new Error("fetch failed");
    const data = await res.json();
    const paragraphs = extractReadableParagraphs(data.contents || "");
    if (paragraphs.length >= 2) {
      const fullHtml = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join("");
      articleBodyCache.set(article.link, fullHtml);
      if (newsModalBackdropEl.classList.contains("open")) {
        nmBodyEl.innerHTML = renderBody(fullHtml);
      }
    } else if (newsModalBackdropEl.classList.contains("open")) {
      nmBodyEl.innerHTML = renderBody(rssHtml);
    }
  } catch {
    if (newsModalBackdropEl.classList.contains("open")) {
      nmBodyEl.innerHTML = renderBody(rssHtml);
    }
  }
};

/* ---------- IN-APP ESPN ARTICLE READER & LINK INTERCEPTOR ---------- */
function extractEspnStoryId(url) {
  if (!url || typeof url !== "string") return "";
  const m = url.match(/espn\.com\/.*?(?:\/id\/|[?&]id=)(\d{6,10})/i);
  return m ? m[1] : "";
}

function isEspnArticleUrl(url) {
  if (!url || typeof url !== "string") return false;
  if (!/(^https?:\/\/)?([a-z0-9-]+\.)?espn\.com\//i.test(url)) return false;
  if (/espn\.com\/(watch|video|clip|scoreboard|game|boxscore|playbyplay|standings|schedule|teams)(\/|$|\?)/i.test(url)) {
    return false;
  }
  return /\/(story|news|recap|preview|insider|blog|columns)\//i.test(url) || Boolean(extractEspnStoryId(url));
}

async function openEspnArticleInApp(articleObj = {}, metaLabel = "") {
  const webUrl = toHttps(articleObj?.links?.web?.href || articleObj?.link || "");
  const storyId = String(articleObj?.id || extractEspnStoryId(webUrl) || "");
  const apiUrl = toHttps(
    articleObj?.links?.api?.news?.href
    || articleObj?.links?.api?.self?.href
    || (storyId ? `https://content.core.api.espn.com/v1/sports/news/${storyId}` : "")
  );

  const cacheKey = webUrl || apiUrl || storyId;
  const initialHeadline = articleObj?.headline || articleObj?.title || "ESPN Article";
  const initialDesc = articleObj?.description || "";
  const initialHero = articleObj?.images?.[0]?.url || articleObj?.image || "";
  const initialTime = formatTimeAgo(articleObj?.published || articleObj?.pubDate || "");

  nmSourceEl.textContent = articleObj?.byline || articleObj?.source || "ESPN";
  nmMetaEl.textContent = [metaLabel, initialTime].filter(Boolean).join(" · ");

  const renderModal = (art, statusMsg = "") => {
    const hero = art?.images?.[0]?.url || initialHero;
    const headline = art?.headline || initialHeadline;
    const storyHtml = sanitizeRecapHtml(art?.story || "");
    const fallback = art?.description || initialDesc;
    const extHref = toHttps(art?.links?.web?.href || webUrl);

    nmBodyEl.innerHTML = `
      ${hero ? `<img class="news-reader-hero" src="${escapeHtml(hero)}" alt="" />` : ""}
      <h3 class="news-reader-headline">${escapeHtml(headline)}</h3>
      <div class="recap-story">${storyHtml || (fallback ? `<p>${escapeHtml(fallback)}</p>` : "")}</div>
      ${statusMsg ? `<div class="news-reader-status">${escapeHtml(statusMsg)}</div>` : ""}
      ${extHref ? `<a class="news-reader-source-link" data-external="true" href="${escapeHtml(extHref)}" target="_blank" rel="noopener noreferrer">View original on ESPN ↗</a>` : ""}
    `;
  };

  newsModalBackdropEl.classList.add("open");
  nmBodyEl.scrollTop = 0;

  if (cacheKey && espnArticleCache.has(cacheKey)) {
    const cached = espnArticleCache.get(cacheKey);
    if (cached.byline) nmSourceEl.textContent = cached.byline;
    const pubTime = formatTimeAgo(cached.published || articleObj?.published || "");
    if (pubTime) nmMetaEl.textContent = [metaLabel, pubTime].filter(Boolean).join(" · ");
    renderModal(cached);
    return;
  }

  renderModal(articleObj, "Loading full ESPN article...");

  const merged = {
    ...articleObj,
    links: {
      ...(articleObj?.links || {}),
      api: { ...(articleObj?.links?.api || {}), news: { href: apiUrl } },
      web: { ...(articleObj?.links?.web || {}), href: webUrl }
    }
  };

  const resolved = await fetchFullEspnStory(merged, webUrl);
  if (resolved?.article) {
    if (cacheKey) espnArticleCache.set(cacheKey, resolved.article);
    if (newsModalBackdropEl.classList.contains("open")) {
      if (resolved.article.byline) nmSourceEl.textContent = resolved.article.byline;
      const pubTime = formatTimeAgo(resolved.article.published || articleObj?.published || "");
      if (pubTime) nmMetaEl.textContent = [metaLabel, pubTime].filter(Boolean).join(" · ");
      renderModal(resolved.article);
    }
  } else if (newsModalBackdropEl.classList.contains("open")) {
    renderModal(articleObj, "Full article text is unavailable in-app (may require ESPN+).");
  }
}

window.__openTeamNewsModal = function(idx) {
  const article = displayedTeamNewsArticles[Number(idx)];
  if (!article) return;
  openEspnArticleInApp(article, activeTeamPage?.name || "ESPN");
};

window.__openEspnUrlInApp = function(url, fallbackTitle = "ESPN Article") {
  openEspnArticleInApp({ headline: fallbackTitle, link: url, source: "ESPN" }, "ESPN");
};

/* ---------- F1 SESSION SWITCHER ---------- */
function getF1SessionLabel(comp, idx) {
  const raw = (comp?.type?.abbreviation || comp?.type?.text || "").trim();
  const lower = raw.toLowerCase();
  if (lower === "fp1" || lower.includes("practice 1")) return "FP1";
  if (lower === "fp2" || lower.includes("practice 2")) return "FP2";
  if (lower === "fp3" || lower.includes("practice 3")) return "FP3";
  if (lower.includes("sprint qual") || lower === "sq" || lower === "shootout") return "Sprint Qual";
  if (lower === "sr" || lower === "sprint" || lower.includes("sprint")) return "Sprint";
  if (lower === "qual" || lower.includes("qual")) return "Qual";
  if (lower === "race") return "Race";
  return raw || `S${idx + 1}`;
}

function getDefaultF1SessionIndex(comps) {
  if (!comps || comps.length === 0) return 0;
  const liveIdx = comps.findIndex(c => c.status?.type?.state === "in");
  if (liveIdx !== -1) return liveIdx;
  for (let i = comps.length - 1; i >= 0; i--) {
    if (comps[i].status?.type?.state === "post") return i;
  }
  const raceIdx = comps.findIndex(c => (c.type?.abbreviation || "").toLowerCase() === "race");
  return raceIdx !== -1 ? raceIdx : comps.length - 1;
}

window.__switchF1Session = function(eventId, compIdx) {
  selectedF1Sessions.set(String(eventId), Number(compIdx));
  if (currentLeague === "my-teams") renderCombinedScoreboard();
  else if (currentLeague === "live-all") renderAllLiveScoreboard();
  else renderCurrentScoreboard();
};

/* ---------- GOLF MAJORS, FULL LEADERBOARD TOGGLE & GOLFER ROUND SCORECARD ---------- */
const GOLF_MAJOR_REGEX = /\b(masters tournament|the masters|pga championship|u\.?s\.?\s*open|the open championship|the open|british open)\b/i;

function isGolfMajor(eventName) {
  return GOLF_MAJOR_REGEX.test(String(eventName || ""));
}

function getGolfTourLabel(tourPath) {
  return tourPath === "golf/eur" ? "DP World Tour" : "PGA Tour";
}

function deduplicateGolfEvents(items) {
  const seen = new Set();
  const out = [];
  items.forEach(item => {
    const idKey = item.event?.id ? String(item.event.id) : "";
    const nameKey = (item.event?.name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    const key = idKey || nameKey;
    if (!key || seen.has(key)) return;
    if (nameKey && seen.has(`name:${nameKey}`)) return;
    seen.add(key);
    if (nameKey) seen.add(`name:${nameKey}`);
    out.push(item);
  });
  return out;
}

window.__toggleLeaderboardExpand = function(cacheKey) {
  if (expandedLeaderboards.has(cacheKey)) expandedLeaderboards.delete(cacheKey);
  else expandedLeaderboards.add(cacheKey);

  if (currentLeague === "my-teams") renderCombinedScoreboard();
  else if (currentLeague === "live-all") renderAllLiveScoreboard();
  else renderCurrentScoreboard();
};

function classifyGolfHole(strokes, par, scoreTypeText = "") {
  const st = String(scoreTypeText || "").toLowerCase();
  if (st.includes("eagle") || st.includes("albatross") || st.includes("double_eagle")) return "eagle";
  if (st.includes("birdie")) return "birdie";
  if (st.includes("double") || st.includes("triple") || st.includes("other")) return "double";
  if (st.includes("bogey")) return "bogey";
  const s = Number(strokes);
  const p = Number(par);
  if (!Number.isNaN(s) && !Number.isNaN(p) && p > 0) {
    const diff = s - p;
    if (diff <= -2) return "eagle";
    if (diff === -1) return "birdie";
    if (diff === 1) return "bogey";
    if (diff >= 2) return "double";
  }
  return "";
}

function normalizeGolfRounds(competitor, apiSummary = null) {
  const sourceRounds = (Array.isArray(apiSummary?.rounds) && apiSummary.rounds.length)
    ? apiSummary.rounds
    : (Array.isArray(competitor?.linescores) ? competitor.linescores : []);

  return sourceRounds
    .map((r, idx) => {
      const roundNum = r.period || r.round || (idx + 1);
      const rawHoles = r.linescores || r.holes || [];
      const holes = rawHoles.map((h, hIdx) => {
        const holeNum = Number(h.period || h.hole || (hIdx + 1));
        const strokes = h.value ?? h.score ?? h.displayValue ?? "-";
        const par = h.par ?? h.parValue ?? null;
        const scoreType = h.scoreType?.displayValue || h.scoreType?.name || h.scoreType || "";
        return { holeNum, strokes, par, scoreType };
      }).sort((a, b) => a.holeNum - b.holeNum);

      const strokesVal = r.value ?? r.score ?? r.strokes ?? "";
      const toParVal = r.displayValue ?? r.toPar ?? "";
      return { roundNum, strokes: strokesVal, toPar: toParVal, holes };
    })
    .filter(r => r.strokes !== "" || r.toPar !== "" || r.holes.length > 0);
}

function renderNineHoleTable(title, holes) {
  if (!holes.length) return "";
  const hasPar = holes.some(h => h.par !== null && h.par !== undefined);
  const totalStrokes = holes.reduce((sum, h) => sum + (Number(h.strokes) || 0), 0);
  const totalPar = hasPar ? holes.reduce((sum, h) => sum + (Number(h.par) || 0), 0) : null;

  return `
    <div class="scorecard-wrap">
      <div class="scorecard-label">${escapeHtml(title)}</div>
      <table class="scorecard-table">
        <thead>
          <tr>
            <th>Hole</th>
            ${holes.map(h => `<th>${escapeHtml(h.holeNum)}</th>`).join("")}
            <th>Tot</th>
          </tr>
        </thead>
        <tbody>
          ${hasPar ? `
            <tr>
              <td>Par</td>
              ${holes.map(h => `<td style="color:var(--text-sec);">${escapeHtml(h.par ?? "-")}</td>`).join("")}
              <td style="color:var(--text-sec);font-weight:700;">${totalPar || "-"}</td>
            </tr>
          ` : ""}
          <tr>
            <td>Score</td>
            ${holes.map(h => {
              const cls = classifyGolfHole(h.strokes, h.par, h.scoreType);
              return `<td><span class="hole-badge ${cls}">${escapeHtml(h.strokes)}</span></td>`;
            }).join("")}
            <td style="font-weight:800;color:#fff;">${totalStrokes || "-"}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderGolferModalBody(entry, rounds, activeRoundIdx) {
  const c = entry.competitor || {};
  const pos = c.status?.position?.displayName || entry.pos || "-";
  const total = typeof c.score === "object" ? (c.score?.displayValue || "-") : (c.score ?? "-");
  const thru = c.status?.thru ? `Thru ${c.status.thru}` : (c.status?.displayValue || "");

  const summaryTiles = [
    { lbl: "Pos", val: pos },
    { lbl: "Total", val: total },
    ...rounds.map(r => ({
      lbl: `R${r.roundNum}`,
      val: r.strokes ? `${r.strokes}${r.toPar && String(r.toPar) !== String(r.strokes) ? ` (${r.toPar})` : ""}` : (r.toPar || "-")
    }))
  ];

  const tilesHtml = `
    <div class="pstat-section-title">Tournament Summary${thru ? ` · ${escapeHtml(thru)}` : ""}</div>
    <div class="pstat-grid">
      ${summaryTiles.map(t => `
        <div class="pstat-tile">
          <div class="pstat-val">${escapeHtml(t.val)}</div>
          <div class="pstat-lbl">${escapeHtml(t.lbl)}</div>
        </div>
      `).join("")}
    </div>
  `;

  if (rounds.length === 0) {
    return tilesHtml + `<div class="empty" style="padding:18px 8px;">Round-by-round scorecard is not posted yet.</div>`;
  }

  const idx = Math.max(0, Math.min(activeRoundIdx, rounds.length - 1));
  const round = rounds[idx];

  const tabsHtml = `
    <div class="golf-round-tabs">
      ${rounds.map((r, i) => `
        <button
          type="button"
          class="${i === idx ? "active" : ""}"
          onclick="window.__switchGolferRound('${escapeHtml(entry.lookupKey)}', ${i})"
        >R${escapeHtml(r.roundNum)}</button>
      `).join("")}
    </div>
  `;

  let holeHtml = "";
  if (round.holes.length > 0) {
    const front9 = round.holes.filter(h => h.holeNum <= 9);
    const back9 = round.holes.filter(h => h.holeNum >= 10);
    holeHtml = `
      ${renderNineHoleTable("Front 9 (Out)", front9)}
      ${renderNineHoleTable("Back 9 (In)", back9)}
      <div class="scorecard-legend">
        <span><span class="hole-badge eagle" style="width:16px;height:16px;font-size:0.6rem;">E</span> Eagle+</span>
        <span><span class="hole-badge birdie" style="width:16px;height:16px;font-size:0.6rem;">B</span> Birdie</span>
        <span><span class="hole-badge bogey" style="width:16px;height:16px;font-size:0.6rem;">+</span> Bogey</span>
        <span><span class="hole-badge double" style="width:16px;height:16px;font-size:0.6rem;">2</span> Double+</span>
      </div>
    `;
  } else {
    holeHtml = `<div class="empty" style="padding:16px 8px;">Hole-by-hole breakdown for Round ${escapeHtml(round.roundNum)} is not available from ESPN yet.</div>`;
  }

  return tilesHtml + tabsHtml + holeHtml;
}

window.__switchGolferRound = function(lookupKey, roundIdx) {
  const entry = golfLeaderboardLookup.get(lookupKey);
  if (!entry) return;
  const rounds = golferRoundCache.get(lookupKey) || normalizeGolfRounds(entry.competitor);
  pmBodyEl.innerHTML = renderGolferModalBody(entry, rounds, Number(roundIdx));
};

window.__openGolferRoundModal = async function(lookupKey) {
  const entry = golfLeaderboardLookup.get(lookupKey);
  if (!entry) return;

  const c = entry.competitor || {};
  const name = c.athlete?.displayName || c.athlete?.shortName || "Golfer";
  const headshot = c.athlete?.headshot?.href || c.athlete?.flag?.href || "";
  const tourLabel = isGolfMajor(entry.eventTitle) ? "🏆 Major" : getGolfTourLabel(entry.tourPath);

  pmNameEl.textContent = name;
  pmSubEl.textContent = `${entry.eventTitle} · ${tourLabel}`;
  if (headshot) {
    pmAvatarEl.src = headshot;
    pmAvatarEl.style.display = "block";
  } else {
    pmAvatarEl.style.display = "none";
  }

  playerModalBackdropEl.classList.add("open");

  let rounds = golferRoundCache.get(lookupKey) || normalizeGolfRounds(c);
  const hasHoles = rounds.some(r => r.holes.length > 0);
  pmBodyEl.innerHTML = renderGolferModalBody(entry, rounds, Math.max(0, rounds.length - 1));

  if (!hasHoles && entry.eventId && entry.athleteId) {
    const seasonYear = new Date(entry.eventDate || Date.now()).getFullYear();
    try {
      const url = `https://site.web.api.espn.com/apis/site/v2/sports/${entry.tourPath}/leaderboard/${entry.eventId}/playersummary?season=${seasonYear}&player=${entry.athleteId}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const enriched = normalizeGolfRounds(c, data);
        if (enriched.length > 0) {
          golferRoundCache.set(lookupKey, enriched);
          if (playerModalBackdropEl.classList.contains("open")) {
            pmBodyEl.innerHTML = renderGolferModalBody(entry, enriched, Math.max(0, enriched.length - 1));
          }
        }
      }
    } catch {}
  }
};

/* ---------- IN-APP PLAYER SEASON STATS MODAL ---------- */
window.__closePlayerModal = function() {
  playerModalBackdropEl.classList.remove("open");
};

function renderPlayerSeasonStatsHtml(overviewData, statsData) {
  const blocks = [];

  const ovStats = overviewData?.statistics;
  const ovLabels = ovStats?.labels || ovStats?.names || [];
  const ovSplits = ovStats?.splits || [];

  if (ovLabels.length > 0 && ovSplits.length > 0) {
    ovSplits.forEach(split => {
      const vals = split.stats || [];
      if (vals.length === 0) return;
      const tiles = ovLabels.map((lbl, idx) => {
        const v = vals[idx];
        if (v === undefined || v === null || v === "") return "";
        return `
          <div class="pstat-tile">
            <div class="pstat-val">${escapeHtml(v)}</div>
            <div class="pstat-lbl">${escapeHtml(lbl)}</div>
          </div>
        `;
      }).filter(Boolean).join("");

      if (tiles) {
        const title = split.displayName || ovStats.displayName || "Season Stats";
        blocks.push(`<div class="pstat-section-title">${escapeHtml(title)}</div><div class="pstat-grid">${tiles}</div>`);
      }
    });
  }

  if (blocks.length === 0 && Array.isArray(statsData?.categories)) {
    statsData.categories.forEach(cat => {
      const labels = cat.labels || cat.names || [];
      const rows = cat.statistics || [];
      if (labels.length === 0 || rows.length === 0) return;
      const latest = rows[rows.length - 1];
      const vals = latest?.stats || [];
      if (vals.length === 0) return;

      const tiles = labels.map((lbl, idx) => {
        const v = vals[idx];
        if (v === undefined || v === null || v === "") return "";
        return `
          <div class="pstat-tile">
            <div class="pstat-val">${escapeHtml(v)}</div>
            <div class="pstat-lbl">${escapeHtml(lbl)}</div>
          </div>
        `;
      }).filter(Boolean).join("");

      if (tiles) {
        const yr = latest.season?.displayName || latest.season?.year || "";
        const title = [yr, cat.displayName || cat.name || "Season Stats"].filter(Boolean).join(" · ");
        blocks.push(`<div class="pstat-section-title">${escapeHtml(title)}</div><div class="pstat-grid">${tiles}</div>`);
      }
    });
  }

  if (blocks.length === 0) {
    return `<div class="empty" style="padding:24px 8px;">Season stats are not available for this player yet.</div>`;
  }

  return blocks.join("");
}

window.__openPlayerModal = async function(btn) {
  const leaguePath = btn.dataset.league;
  const athleteId = btn.dataset.athleteId;
  const name = btn.dataset.athleteName || "Player";
  const pos = btn.dataset.athletePos || "";
  const teamName = btn.dataset.teamName || "";
  const headshot = btn.dataset.headshot || "";

  if (!leaguePath || !athleteId) return;

  pmNameEl.textContent = name;
  pmSubEl.textContent = [teamName, pos].filter(Boolean).join(" · ");
  if (headshot) {
    pmAvatarEl.src = headshot;
    pmAvatarEl.style.display = "block";
  } else {
    pmAvatarEl.style.display = "none";
  }

  playerModalBackdropEl.classList.add("open");

  const cacheKey = `${leaguePath}:${athleteId}`;
  if (playerStatsCache.has(cacheKey)) {
    pmBodyEl.innerHTML = playerStatsCache.get(cacheKey);
    return;
  }

  pmBodyEl.innerHTML = `<div class="empty" style="padding:28px 0;">Loading season stats...</div>`;

  try {
    const base = `https://site.web.api.espn.com/apis/common/v3/sports/${leaguePath}/athletes/${athleteId}`;
    const ovRes = await fetch(`${base}/overview`);
    const ovData = ovRes.ok ? await ovRes.json() : null;

    let statsData = null;
    if (!ovData?.statistics?.splits?.length) {
      const stRes = await fetch(`${base}/stats`);
      if (stRes.ok) statsData = await stRes.json();
    }

    const html = renderPlayerSeasonStatsHtml(ovData, statsData);
    playerStatsCache.set(cacheKey, html);
    pmBodyEl.innerHTML = html;
  } catch {
    pmBodyEl.innerHTML = `<div class="empty" style="padding:28px 0;">Could not load season stats right now.</div>`;
  }
};

/* ---------- OFFICIAL YOUTUBE RSS AUTO-EMBEDDER ---------- */
function extractYtVideoId(link, guid) {
  const str = `${link || ""} ${guid || ""}`;
  const match = str.match(/(?:v=|youtu\.be\/|yt:video:)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

async function fetchYouTubeChannelVideos(channel) {
  if (ytChannelCache.has(channel.id)) return ytChannelCache.get(channel.id);
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channel.id}`;
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  try {
    const res = await fetch(apiUrl);
    const data = await res.json();
    if (data.status !== "ok" || !Array.isArray(data.items)) return [];
    const items = data.items.map(item => {
      const videoId = extractYtVideoId(item.link, item.guid);
      return {
        videoId,
        title: stripHtml(item.title),
        channelName: channel.name,
        pubDate: item.pubDate,
        thumbnail: videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : (item.thumbnail || "")
      };
    }).filter(v => v.videoId);
    ytChannelCache.set(channel.id, items);
    return items;
  } catch {
    return [];
  }
}

async function loadYouTubeMatchesIntoSlot(slotEl, leaguePath, teamKeywords) {
  const league = leagueMap[leaguePath];
  const channels = league?.ytChannels || [];
  if (!slotEl || channels.length === 0) return;

  const results = await Promise.allSettled(channels.map(ch => fetchYouTubeChannelVideos(ch)));
  const seen = new Set();
  const allVideos = [];
  results.forEach(r => {
    if (r.status !== "fulfilled") return;
    r.value.forEach(v => {
      if (!seen.has(v.videoId)) { seen.add(v.videoId); allVideos.push(v); }
    });
  });

  const needles = teamKeywords.map(k => k.toLowerCase().trim()).filter(k => k.length >= 3);
  const matched = allVideos.filter(v => {
    const t = v.title.toLowerCase();
    return needles.some(n => t.includes(n));
  }).slice(0, 6);

  if (matched.length === 0) {
    slotEl.innerHTML = `<div class="yt-status-note">No recent official YouTube uploads matched this matchup yet. Use the YouTube search button below.</div>`;
    return;
  }

  slotEl.innerHTML = matched.map(v => `
    <div class="video-card">
      <div class="yt-thumb-wrap" onclick="event.stopPropagation(); window.__playYouTubeEmbed(this, '${escapeHtml(v.videoId)}')">
        <img src="${escapeHtml(v.thumbnail)}" alt="" loading="lazy" />
        <div class="yt-play-btn">▶</div>
      </div>
      <div class="yt-meta-row">
        <div class="video-title" style="padding:0;">${escapeHtml(v.title)}</div>
        <span class="yt-channel-badge">${escapeHtml(v.channelName)}</span>
      </div>
    </div>
  `).join("");
}

window.__playYouTubeEmbed = function(thumbEl, videoId) {
  if (!thumbEl || !videoId) return;
  const wrap = document.createElement("div");
  wrap.className = "yt-iframe-wrap";
  wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0&modestbranding=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  thumbEl.replaceWith(wrap);
};

/* ---------- INSTANT DOM-LEVEL SWITCHERS ---------- */
window.__switchPlayerTeam = function(btn, selection) {
  const container = btn.closest(".players-root");
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!container) return;
  const sel = String(selection);

  if (cardEl) {
    const key = `${cardEl.dataset.league}:${cardEl.dataset.eventId}`;
    const state = openDrawers.get(key) || { tab: "players", playerTeam: "0", playsMode: "drives" };
    state.playerTeam = sel;
    openDrawers.set(key, state);
  }

  container.querySelectorAll(".player-team-toggle button").forEach(b => {
    b.classList.toggle("active", b.dataset.sel === sel);
  });

  container.querySelectorAll(".player-team-pane").forEach(pane => {
    const show = sel === "all" || pane.dataset.paneIdx === sel;
    pane.classList.toggle("visible", show);
    const heading = pane.querySelector(".player-team-heading");
    if (heading) heading.style.display = sel === "all" ? "block" : "none";
  });
};

window.__switchPlaysMode = function(btn, mode) {
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const cacheKey = `${leaguePath}:${eventId}`;
  const state = openDrawers.get(cacheKey) || { tab: "plays", playerTeam: "0", playsMode: mode };
  state.playsMode = mode;
  openDrawers.set(cacheKey, state);
  if (summaryCache.has(cacheKey)) {
    drawer.innerHTML = renderBoxScoreHtml(summaryCache.get(cacheKey), leaguePath, "plays", state.playerTeam, mode, eventId);
  }
};

window.__switchBoxTab = function(btn, activeTab) {
  const cardEl = btn.closest(".game-card, .tp-game-item");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const cacheKey = `${leaguePath}:${eventId}`;
  const state = openDrawers.get(cacheKey) || { tab: activeTab, playerTeam: "0", playsMode: "drives" };
  state.tab = activeTab;
  openDrawers.set(cacheKey, state);
  cardEl.dataset.boxTab = activeTab;
  if (summaryCache.has(cacheKey)) {
    const data = summaryCache.get(cacheKey);
    drawer.innerHTML = renderBoxScoreHtml(data, leaguePath, activeTab, state.playerTeam, state.playsMode, eventId);
    if (activeTab === "highlights") hydrateYouTubeSlot(drawer, data, leaguePath);
    if (activeTab === "recap") hydrateRecapSlot(drawer, data, leaguePath, eventId);
  }
};

window.__toggleLeaderboardRecap = async function(btn) {
  const cardEl = btn.closest(".game-card");
  if (!cardEl) return;
  const drawer = cardEl.querySelector(".box-drawer");
  if (!drawer) return;

  const leaguePath = cardEl.dataset.league;
  const eventId = cardEl.dataset.eventId;
  const eventName = cardEl.dataset.eventName || "";
  const cacheKey = `${leaguePath}:${eventId}`;

  if (drawer.classList.contains("open")) {
    drawer.classList.remove("open");
    openLeaderboardRecaps.delete(cacheKey);
    btn.textContent = "ESPN Recap ▾";
    return;
  }

  drawer.classList.add("open");
  openLeaderboardRecaps.add(cacheKey);
  btn.textContent = "Hide Recap ▴";

  if (recapCache.has(cacheKey)) {
    drawer.innerHTML = recapCache.get(cacheKey);
    return;
  }

  drawer.innerHTML = `<div class="recap-slot"><div class="empty" style="padding:18px 8px;">Loading ESPN recap...</div></div>`;
  let summaryData = summaryCache.get(cacheKey) || null;
  if (!summaryData && eventId) {
    try { summaryData = await fetchSummary(leaguePath, eventId); } catch {}
  }
  await hydrateRecapSlot(drawer, summaryData, leaguePath, eventId, eventName);
};

window.__loadXTimeline = function(btn, handle) {
  const slot = btn.closest(".box-body")?.querySelector(".x-embed-slot");
  if (!slot || !handle) return;
  slot.innerHTML = `
    <div class="x-embed-wrap">
      <a class="twitter-timeline" data-theme="dark" data-height="420" href="https://x.com/${escapeHtml(handle)}">
        Loading @${escapeHtml(handle)} on X...
      </a>
      <div class="x-embed-note">Signed in to X in Safari? Posts load right here. Otherwise tap the link above to open in the X app.</div>
    </div>
  `;
  ensureXWidgetScript(slot);
};

/* ---------- DATE, STATUS & STANDINGS MODE HELPERS ---------- */
function formatYYYYMMDD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

function formatLocalDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getSelectedDateObj() {
  if (dateMode === "custom" && customDateStr) {
    const [y, m, d] = customDateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  const d = new Date();
  if (dateMode === "yesterday") d.setDate(d.getDate() - 1);
  if (dateMode === "tomorrow") d.setDate(d.getDate() + 1);
  return d;
}

function isEventOnSelectedDate(event, league) {
  if (league?.type === "leaderboard") return true;
  if (!event?.date) return true;
  const eventDate = new Date(event.date);
  if (Number.isNaN(eventDate.getTime())) return true;
  return formatLocalDateKey(eventDate) === formatLocalDateKey(getSelectedDateObj());
}

function formatShortDate(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function formatEventShortDate(isoStr) {
  if (!isoStr) return "";
  const dt = new Date(isoStr);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function getActiveDateParam(league) {
  if (league?.type === "leaderboard" && dateMode === "today") return "";
  return formatYYYYMMDD(getSelectedDateObj());
}

function getScoreboardUrl(league, forceToday = false) {
  const base = `https://site.api.espn.com/apis/site/v2/sports/${league.path}/scoreboard`;
  const params = new URLSearchParams(league.queryParams || "");
  const dateParam = forceToday
    ? (league?.type === "leaderboard" ? "" : formatYYYYMMDD(new Date()))
    : getActiveDateParam(league);
  if (dateParam) params.set("dates", dateParam);
  const qs = params.toString();
  return qs ? `${base}?${qs}` : base;
}

function updateDateUI() {
  const isLiveAll = currentLeague === "live-all";
  const isMyTeams = currentLeague === "my-teams";
  viewTabsRowEl.classList.toggle("hidden", isLiveAll);
  dateBarEl.classList.toggle("hidden", isLiveAll || isMyTeams || currentView !== "scores");
  statusFilterEl.classList.toggle("hidden", isLiveAll || currentView !== "scores");

  const showBracketToggle = !isLiveAll && currentView === "standings" && PLAYOFF_LEAGUES.has(currentLeague);
  standingsModeBarEl.classList.toggle("visible", showBracketToggle);
  if (!showBracketToggle) standingsMode = "tables";

  document.querySelectorAll("#date-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.dateMode === dateMode);
  });
  document.querySelectorAll("#status-filter-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.status === statusFilter);
  });
  document.querySelectorAll("#standings-mode-tabs button").forEach(b => {
    b.classList.toggle("active", b.dataset.stMode === standingsMode);
  });

  if (dateMode === "custom" && customDateStr) {
    customDateLabelEl.classList.add("active");
    customDateLabelEl.textContent = `📅 ${formatShortDate(customDateStr)}`;
  } else {
    customDateLabelEl.classList.remove("active");
    customDateLabelEl.textContent = "📅 Date";
  }
}

function updateStatusCounts(cards) {
  const total = cards.length;
  const liveCount = cards.filter(c => c.state === "in").length;
  const finalCount = cards.filter(c => c.state === "post").length;
  statusAllBtnEl.textContent = total > 0 ? `All (${total})` : "All";
  statusLiveBtnEl.innerHTML = `<span class="live-dot">●</span> Live${liveCount > 0 ? ` (${liveCount})` : ""}`;
  statusFinalBtnEl.textContent = finalCount > 0 ? `Final (${finalCount})` : "Final";
}

function filterCardsByStatus(cards) {
  if (statusFilter === "live") return cards.filter(c => c.state === "in");
  if (statusFilter === "final") return cards.filter(c => c.state === "post");
  return cards;
}

function syncFavLeagueSelect() {
  const prev = favLeagueSelectEl.value;
  const ordered = getOrderedLeagues();
  favLeagueSelectEl.innerHTML = ordered.map(l =>
    `<option value="${l.path}">${l.label}</option>`
  ).join("");
  if (prev && leagueMap[prev]) favLeagueSelectEl.value = prev;
}

function buildNavigation() {
  const ordered = getOrderedLeagues();
  const myTeamsBtn = `<button data-path="my-teams" class="league-btn locked-tab my-teams-btn ${currentLeague === "my-teams" ? "active" : ""}">★ My Teams</button>`;
  const liveBtn = `<button data-path="live-all" class="league-btn locked-tab live-tab-btn ${currentLeague === "live-all" ? "active" : ""}">● Live</button>`;
  const otherBtns = ordered.map(l =>
    `<button data-path="${l.path}" class="league-btn ${currentLeague === l.path ? "active" : ""}">${l.label}</button>`
  ).join("");
  leagueButtonsEl.innerHTML = myTeamsBtn + liveBtn + otherBtns;
  syncFavLeagueSelect();
}

/* ---------- PRESS-AND-HOLD DRAG TO REORDER LEAGUE TABS ---------- */
(function setupLeagueTabReorder() {
  let holdTimer = null;
  let draggingBtn = null;
  let startX = 0;
  let startY = 0;
  const HOLD_MS = 280;
  const MOVE_CANCEL_PX = 8;

  function cancelHold() {
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  function beginDrag(btn) {
    draggingBtn = btn;
    btn.classList.add("dragging");
    leagueButtonsEl.classList.add("reordering");
    suppressLeagueClick = true;
    if (navigator.vibrate) {
      try { navigator.vibrate(15); } catch {}
    }
  }

  function moveDrag(clientX) {
    if (!draggingBtn) return;

    const rect = leagueButtonsEl.getBoundingClientRect();
    if (clientX < rect.left + 36) leagueButtonsEl.scrollLeft -= 10;
    else if (clientX > rect.right - 36) leagueButtonsEl.scrollLeft += 10;

    const siblings = Array.from(leagueButtonsEl.querySelectorAll(".league-btn:not(.locked-tab)"));
    for (const sib of siblings) {
      if (sib === draggingBtn) continue;
      const r = sib.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      if (clientX < mid && draggingBtn.compareDocumentPosition(sib) & Node.DOCUMENT_POSITION_PRECEDING) {
        leagueButtonsEl.insertBefore(draggingBtn, sib);
        break;
      } else if (clientX > mid && draggingBtn.compareDocumentPosition(sib) & Node.DOCUMENT_POSITION_FOLLOWING) {
        leagueButtonsEl.insertBefore(draggingBtn, sib.nextSibling);
        break;
      }
    }
  }

  function finishDrag() {
    cancelHold();
    if (!draggingBtn) return;
    draggingBtn.classList.remove("dragging");
    leagueButtonsEl.classList.remove("reordering");
    draggingBtn = null;

    const newOrder = Array.from(leagueButtonsEl.querySelectorAll(".league-btn:not(.locked-tab)"))
      .map(b => b.dataset.path)
      .filter(Boolean);
    saveLeagueOrder(newOrder);
    syncFavLeagueSelect();
    if (currentLeague === "live-all") renderAllLiveScoreboard();

    setTimeout(() => { suppressLeagueClick = false; }, 60);
  }

  leagueButtonsEl.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".league-btn:not(.locked-tab)");
    if (!btn || (e.pointerType === "mouse" && e.button !== 0)) return;
    startX = e.clientX;
    startY = e.clientY;
    cancelHold();
    holdTimer = setTimeout(() => beginDrag(btn), HOLD_MS);
  });

  document.addEventListener("pointermove", (e) => {
    if (draggingBtn) {
      moveDrag(e.clientX);
    } else if (holdTimer) {
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > MOVE_CANCEL_PX) {
        cancelHold();
      }
    }
  });

  document.addEventListener("pointerup", finishDrag);
  document.addEventListener("pointercancel", finishDrag);

  leagueButtonsEl.addEventListener("touchmove", (e) => {
    if (draggingBtn && e.cancelable) {
      e.preventDefault();
      if (e.touches[0]) moveDrag(e.touches[0].clientX);
    }
  }, { passive: false });
})();

function updateCollegeFilterUI() {
  const league = leagueMap[currentLeague];
  const showCollege = Boolean(league?.allLabel && currentView === "scores");
  collegeFilterEl.classList.toggle("visible", showCollege);
  if (showCollege) collegeAllLabelEl.textContent = league.allLabel;

  const showGolf = currentLeague === "golf/pga" && (currentView === "scores" || currentView === "standings");
  if (golfFilterEl) {
    golfFilterEl.classList.toggle("visible", showGolf);
    golfFilterEl.querySelectorAll("button").forEach(b => {
      b.classList.toggle("active", b.dataset.golfTour === golfTourFilter);
    });
  }
}

function matchesSearch(text) {
  if (!searchQuery) return true;
  return String(text || "").toLowerCase().includes(searchQuery);
}

function matchesFav(fav, id, names) {
  if (fav.id && id && String(fav.id) === String(id)) return true;
  const needle = (fav.name || "").trim().toLowerCase();
  if (!needle) return false;
  return names.some(n => n && n.toLowerCase().includes(needle));
}

function isFavorited(leaguePath, id, names) {
  return getLeagueFavs(leaguePath).some(fav => matchesFav(fav, id, names));
}

function toggleFavorite(leaguePath, id, displayName, allNames = []) {
  const list = getLeagueFavs(leaguePath);
  const namesToCheck = [displayName, ...allNames].filter(Boolean);
  const exists = list.some(fav => matchesFav(fav, id, namesToCheck));

  if (exists) {
    favorites[leaguePath] = list.filter(fav => !matchesFav(fav, id, namesToCheck));
  } else {
    favorites[leaguePath] = [...list, { id: id ? String(id) : null, name: displayName }];
  }

  saveFavorites();
  renderFavChips();

  if (currentLeague === "live-all") {
    renderAllLiveScoreboard();
  } else if (currentView === "scores") {
    if (currentLeague === "my-teams") {
      loadCombinedScores(false);
    } else if (lastEvents.length > 0) {
      renderCurrentScoreboard();
    }
  } else if (currentView === "standings") {
    loadCurrentView(false);
  }
}

function removeFavorite(leaguePath, index) {
  const list = getLeagueFavs(leaguePath);
  list.splice(index, 1);
  favorites[leaguePath] = list;
  saveFavorites();
  renderFavChips();

  if (currentLeague === "live-all") {
    renderAllLiveScoreboard();
  } else if (currentView === "scores") {
    if (currentLeague === "my-teams") loadCombinedScores(false);
    else if (lastEvents.length > 0) renderCurrentScoreboard();
  } else if (currentView === "standings") {
    loadCurrentView(false);
  }
}

function renderFavChips() {
  if (currentLeague === "my-teams" || currentLeague === "live-all") {
    favPanelTitleEl.textContent = "All Pinned Teams & Players";
    favLeagueSelectEl.style.display = "block";
    const allChips = [];
    getOrderedLeagues().forEach(league => {
      getLeagueFavs(league.path).forEach((fav, idx) => {
        allChips.push(`
          <span class="fav-chip">
            <span class="fav-chip-league">${league.label}</span>
            ★ ${escapeHtml(fav.name)}
            <button type="button" data-remove-league="${league.path}" data-remove-idx="${idx}" aria-label="Remove">×</button>
          </span>
        `);
      });
    });
    favChipsEl.innerHTML = allChips.length > 0
      ? allChips.join("")
      : `<span style="font-size:0.82rem;color:#8e8e93;">No pins yet. Pick a league above or tap ☆ on any scoreboard.</span>`;
    return;
  }

  const league = leagueMap[currentLeague];
  favPanelTitleEl.textContent = `Pinned in ${league.label}`;
  favLeagueSelectEl.style.display = "none";
  const list = getLeagueFavs(currentLeague);
  if (list.length === 0) {
    favChipsEl.innerHTML = `<span style="font-size:0.82rem;color:#8e8e93;">No pins yet. Tap ☆ on any team or player, or add one above.</span>`;
    return;
  }
  favChipsEl.innerHTML = list.map((fav, idx) => `
    <span class="fav-chip">
      ★ ${escapeHtml(fav.name)}
      <button type="button" data-remove-league="${currentLeague}" data-remove-idx="${idx}" aria-label="Remove">×</button>
    </span>
  `).join("");
}

function formatTimeAgo(dateStr) {
  if (!dateStr) return "";
  const ts = new Date(dateStr).getTime();
  if (Number.isNaN(ts)) return "";
  const diffMins = Math.floor((Date.now() - ts) / 60000);
  if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}

function getStatePriority(state) {
  if (state === "in") return 0;
  if (state === "pre") return 1;
  return 2;
}

function isTop25Event(event) {
  const comps = event.competitions?.[0]?.competitors || [];
  return comps.some(c => {
    const r = c?.curatedRank?.current;
    return r && r >= 1 && r <= 25;
  });
}
