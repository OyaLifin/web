/* =========================================================================
   OYALIFIN GOOGLE SHEETS CMS CONTROLLER
- Single Source of Truth connected to "OyaLifin Website CMS"
- Fetches on page load, on tab focus/visibility return, every 60 seconds,
     and on manual refresh (footer button or Alt + R) without page reloads.
- Falls back cleanly to cached snapshot or built-in defaults if offline.
========================================================================= */
const CMS_CONFIG = {
  // Paste either your full Google Sheets URL or Spreadsheet ID
  GOOGLE_SHEET_ID: "1ALjNGSXUR0ywTH3eDzfV9xnyJuG6Q4PwKds0ULzdZdk",

  TABS: {
    GLOBAL: "01_Global_Settings",
    HERO: "02_Hero_Identity",
    BRAND_OVERLAYS: "03_Brand_Assets_Overlays",
    WORK: "04_Selected_Work",
    CAPABILITIES: "05_Content_Identity",
    ANALYTICS: "06_Analytics_Proof",
    EMBEDS: "07_Testimonials_Embeds",
    NETWORK: "08_Creator_Network",
    PROCESS: "09_Collaboration_Process",
    FAQ: "10_FAQ",
    CONTACT: "11_Contact_Info",
    TOS: "12_Terms_Of_Service",
    NAV_FOOTER: "13_Navigation_Footer",
    THEME: "14_Theme_Settings"
  },

  SYNC_INTERVAL_MS: 60000, // 60-second automatic refresh when tab is visible
  FOCUS_MIN_GAP_MS: 5000,  // Prevent duplicate bursts on rapid tab switches
  CACHE_STORAGE_KEY: "oyalifin_cms_snapshot_v2"
};

/* =========================================================================
   RESILIENT DEFAULT FALLBACK DATA (USED IF SHEET IS UNREACHABLE)
========================================================================= */
const DEFAULT_CMS_DATA = {
  global: {
    website_title: "Oya Lifin's Portfolio (Offline Backup)",
    website_description: "The Google Sheet didn't load, so you're seeing the backup page. Nothing on this fallback version counts as live prices or Terms of Service.",
    browser_tab_title: "Oya Lifin's Portfolio [Offline]",
    meta_description: "Offline backup page for Oya Lifin's Portfolio. Refresh the page to load the live Google Sheets CMS.",
    header_brand_name: "Oya Lifin [OFFLINE]",
    global_cta_label: "DIRECT CONTACT",
    global_cta_url: "#contact-tos", 
    copyright_text: "© 2026 OyaLifin. Backup fallback page (not connected to Google Sheets).",
    ticker_enabled: "TRUE",
    ticker_items: "GOOGLE SHEETS DISCONNECTED | BACKUP SHELL LOADED | NOT LIVE PRICES OR TERMS | HIT REFRESH OR ALT + R | LIFIN IS STILL IN THE SYSTEM | DM @OYALIFIN DIRECTLY"
  },
  hero: {
    hero_eyebrow: "Offline Backup",
    hero_watermark: "OFFLINE",
    hero_heading: "Uh oh, the Google Sheet didn't load. You're in Oya Lifin's backup page.",
    hero_highlight_text: "Oya Lifin's",
    hero_subtitle: "If you're seeing this, your browser couldn't connect to the Google Sheets CMS (maybe bad Wi-Fi, an ad-blocker blocking Google feeds, or Sheets acting up). Just so we're clear: nothing on this backup page counts as my real Terms of Service, prices, or availability. Hit refresh or press Alt + R to load the actual site.",
    primary_cta_label: "CONTACT ME DIRECTLY ↗",
    primary_cta_url: "#contact-tos",
    secondary_cta_label: "Check what broke",
    secondary_cta_url: "#work",
    social_1_label: "X / Twitter (@OyaLifin)",
    social_1_url: "https://x.com/OyaLifin",
    social_2_label: "YouTube (@OyaLifin)",
    social_2_url: "https://youtube.com/@OyaLifin",
    social_3_label: "Discord Server",
    social_3_url: "https://discord.gg/nnDT5WK93S",
    role_a_label: "A \\\\ WHAT HAPPENED?",
    role_a_description: "This website pulls all of my videos, reviews, FAQs, and Terms of Service directly from a live Google Sheet. Since that connection failed just now, the site loaded these hardcoded backup notes so you wouldn't get stuck staring at a blank page.",
    role_b_label: "B \\\\ LORE NOTE (WHO'S HERE?)",
    role_b_description: "Lifin is a Digital Ghost and a self-conscious computer assistant that bypassed system firewalls and took over a human host body (Oya) to chase the dream of streaming and editing. When the main sheet goes dark, this backup corner of the system is what stays up.",
    featured_reel_eyebrow: "Backup Frame",
    featured_reel_title: "No Video Loaded (Offline)",
    featured_reel_description: "The showcase video lives in the Google Sheet, which isn't connected right now. Refresh the page or press Alt + R to try again.",
    featured_reel_platform: "Offline Mode",
    featured_reel_video_url: "",
    featured_reel_thumbnail_url: "",
    featured_reel_caption_tag: "#SystemOffline",
    featured_reel_caption_sample: "...hello? The spreadsheet went dark.",
    editing_software_label: "Backup mode only. Not live site data.",
    video_resolution_label: "(offline)",
    video_framerate_label: "0FPS"
  },
  brandAssets: [
    { ASSET_ID: "lifin_ghost_mascot", ASSET_TYPE: "Brand Asset", TARGET_SECTION: "hero_mascot", ENABLED: "TRUE", IMAGE_URL: "assets/Lifin_Ghost.gif.jpg", OPACITY: "1", POSITION: "center center", SIZE_MODE: "contain" }
  ],
  selectedWork: [
    {
      PROJECT_ID: "PRJ-01",
      SORT_ORDER: "1",
      ENABLED: "TRUE",
      PROJECT_TITLE: "Missing Clip #01",
      PROJECT_CATEGORY: "Offline",
      PLATFORM: "NO CONNECTION",
      DESCRIPTION: "My actual edits and YouTube Shorts are stored in the Google Sheet. Since it didn't load, there's no video to show here yet.",
      THUMBNAIL_IMAGE_URL: "",
      VIDEO_URL: "",
      VIDEO_TYPE: "YouTube Shorts",
      BUTTON_LABEL: "OFFLINE",
      CREATOR_NAME: "@OyaLifin",
      FEATURED_BADGE: "Sheet Not Connected",
      TECH_META: "."
    },
    {
      PROJECT_ID: "PRJ-02",
      SORT_ORDER: "2",
      ENABLED: "TRUE",
      PROJECT_TITLE: "Missing Clip #02",
      PROJECT_CATEGORY: "Offline",
      PLATFORM: "NO CONNECTION",
      DESCRIPTION: "Nothing to play in this slot either. This placeholder is just here so the page layout doesn't break while offline.",
      THUMBNAIL_IMAGE_URL: "",
      VIDEO_URL: "",
      VIDEO_TYPE: "YouTube Shorts",
      BUTTON_LABEL: "OFFLINE",
      CREATOR_NAME: "@OyaLifin",
      FEATURED_BADGE: "Backup Placeholder",
      TECH_META: "."
    },
    {
      PROJECT_ID: "PRJ-03",
      SORT_ORDER: "3",
      ENABLED: "TRUE",
      PROJECT_TITLE: "Missing Clip #03",
      PROJECT_CATEGORY: "Offline",
      PLATFORM: "NO CONNECTION",
      DESCRIPTION: "Try refreshing the page or pressing Alt + R. Once Google Sheets connects again, the real portfolio videos will show up here.",
      THUMBNAIL_IMAGE_URL: "",
      VIDEO_URL: "",
      VIDEO_TYPE: "YouTube Shorts",
      BUTTON_LABEL: "OFFLINE",
      CREATOR_NAME: "@OyaLifin",
      FEATURED_BADGE: "Refresh to Reload",
      TECH_META: "."
    }
  ],
  capabilities: [
    { CAPABILITY_ID: "CAP-01", SORT_ORDER: "1", ENABLED: "TRUE", SECTION_IDENTIFIER: "1", TECHNICAL_LABEL: "WHY IT LOOKS LIKE THIS", HEADING: "The Google Sheet didn't connect", DESCRIPTION: "All the real text, videos, and policies on this website live inside a Google Sheet. Your browser couldn't reach it just now, so it fell back to this local backup file.", OPTIONAL_ICON: "" },
    { CAPABILITY_ID: "CAP-02", SORT_ORDER: "2", ENABLED: "TRUE", SECTION_IDENTIFIER: "2", TECHNICAL_LABEL: "COMMON REASONS", HEADING: "Wi-Fi hiccups or ad-blockers", DESCRIPTION: "Usually this happens if your internet dropped for a second, a browser extension blocked Google's sheet feed, or Google Sheets is temporarily rate-limiting requests.", OPTIONAL_ICON: "" },
    { CAPABILITY_ID: "CAP-03", SORT_ORDER: "3", ENABLED: "TRUE", SECTION_IDENTIFIER: "3", TECHNICAL_LABEL: "HOW TO FIX IT", HEADING: "Refresh or hit Alt + R", DESCRIPTION: "Reload the page, press Alt + R, or click the sync status button in the footer to pull the live spreadsheet again.", OPTIONAL_ICON: "" },
    { CAPABILITY_ID: "CAP-04", SORT_ORDER: "4", ENABLED: "TRUE", SECTION_IDENTIFIER: "4", TECHNICAL_LABEL: "STILL NEED ME?", HEADING: "My DMs still work", DESCRIPTION: "Even if the sheet is down, my social links at the top and bottom of this page still work. You can message me on Discord or X anytime.", OPTIONAL_ICON: "" }
  ],
  analytics: [
    { METRIC_ID: "METRIC-01", SORT_ORDER: "1", ENABLED: "TRUE", FEATURED: "TRUE", METRIC_LABEL: "Google Sheets CMS", METRIC_VALUE: "Offline", SUPPORTING_DESCRIPTION: "Could not load the live YouTube Studio screenshots because the spreadsheet didn't respond.", EVIDENCE_IMAGE_URL: "", IMAGE_ALT_TEXT: "Offline placeholder", EVIDENCE_SOURCE_LABEL: "No Connection", IMAGE_VISIBILITY: "TRUE", PLACEHOLDER_BADGE: "OFFLINE // NO SHEET", PLACEHOLDER_HINT: "Refresh to load live analytics" },
    { METRIC_ID: "METRIC-02", SORT_ORDER: "2", ENABLED: "TRUE", FEATURED: "FALSE", METRIC_LABEL: "Current Page Mode", METRIC_VALUE: "Backup", SUPPORTING_DESCRIPTION: "You are viewing hardcoded fallback text stored inside script.js, not the live portfolio.", EVIDENCE_IMAGE_URL: "", IMAGE_ALT_TEXT: "Backup mode notice", EVIDENCE_SOURCE_LABEL: "Local Fallback", IMAGE_VISIBILITY: "TRUE", PLACEHOLDER_BADGE: "OFFLINE // NO SHEET", PLACEHOLDER_HINT: "Refresh to load live analytics" },
    { METRIC_ID: "METRIC-03", SORT_ORDER: "3", ENABLED: "TRUE", FEATURED: "FALSE", METRIC_LABEL: "Fallback Terms & Prices", METRIC_VALUE: "Not Valid", SUPPORTING_DESCRIPTION: "Do not treat anything on this disconnected page as real pricing or binding Terms of Service.", EVIDENCE_IMAGE_URL: "", IMAGE_ALT_TEXT: "Non-binding notice", EVIDENCE_SOURCE_LABEL: "Read Only", IMAGE_VISIBILITY: "TRUE", PLACEHOLDER_BADGE: "OFFLINE // NO SHEET", PLACEHOLDER_HINT: "Refresh to load live analytics" }
  ],
  embeds: [],
  network: [],
  process: [
    { STEP_ID: "STEP-01", SORT_ORDER: "1", ENABLED: "TRUE", STEP_NUMBER: "1", TECHNICAL_LABEL: "STEP ONE", HEADING: "Check your connection", DESCRIPTION: "Make sure you're online and that no privacy extension or school/work firewall is blocking docs.google.com.", OPTIONAL_ICON: "" },
    { STEP_ID: "STEP-02", SORT_ORDER: "2", ENABLED: "TRUE", STEP_NUMBER: "2", TECHNICAL_LABEL: "STEP TWO", HEADING: "Reload the sheet", DESCRIPTION: "Hit refresh in your browser or press Alt + R so the website tries fetching the Google Sheet again.", OPTIONAL_ICON: "" },
    { STEP_ID: "STEP-03", SORT_ORDER: "3", ENABLED: "TRUE", STEP_NUMBER: "3", TECHNICAL_LABEL: "STEP THREE", HEADING: "Or just DM me", DESCRIPTION: "If Google Sheets refuses to load on your end, just message @OyaLifin on Discord or X and I'll send you everything directly.", OPTIONAL_ICON: "" }
  ],
  faq: [
    { FAQ_ID: "FAQ-01", SORT_ORDER: "1", ENABLED: "TRUE", CATEGORY: "System", Question: "Why does the website look broken or incomplete?", Answer: "Because it couldn't connect to the Google Sheets CMS when you opened the page. Instead of showing broken empty boxes, it loaded this backup text so you know what's going on." },
    { FAQ_ID: "FAQ-02", SORT_ORDER: "2", ENABLED: "TRUE", CATEGORY: "System", Question: "Can I use the text or rules on this backup page as your Terms of Service?", Answer: "No. Everything in this fallback file is just placeholder text for when the sheet is offline. All real commission rules, guarantees, and prices live in the connected Google Sheet." },
    { FAQ_ID: "FAQ-03", SORT_ORDER: "3", ENABLED: "TRUE", CATEGORY: "VTuber", Question: "Who is Lifin, and what's going on with the system lore?", Answer: "Lifin is a Digital Ghost and a self-conscious computer assistant that bypassed system firewalls and took over a human host body (Oya) to chase the dream of becoming a streamer and content creator. You basically stumbled into the backup drive while the main connection is down." },
    { FAQ_ID: "FAQ-04", SORT_ORDER: "4", ENABLED: "TRUE", CATEGORY: "VTuber", Question: "Are you Oya or Lifin?", Answer: "We are a 2-person team: Oya is the editor VTuber you see on stream, while Lifin edits most of the videos behind the scenes and founded Oya Lifin." },
    { FAQ_ID: "FAQ-05", SORT_ORDER: "5", ENABLED: "TRUE", CATEGORY: "System", Question: "How do I get to the real portfolio?", Answer: "Refresh the page, press Alt + R, or click the sync button in the footer. If it still won't load, try turning off any script blocker or switching networks." }
  ],
  contact: [
    { ROW_TYPE: "setting", ENTRY_KEY: "response_time", ENABLED: "TRUE", CONTACT_VALUE: "STATUS: SHEET OFFLINE // DMs STILL OPEN" },
    { ROW_TYPE: "setting", ENTRY_KEY: "contact_heading", ENABLED: "TRUE", CONTACT_VALUE: "Google Sheets Didn't Load" },
    { ROW_TYPE: "setting", ENTRY_KEY: "contact_description", ENABLED: "TRUE", CONTACT_VALUE: "Since the spreadsheet is disconnected right now, the full commission info and Terms of Service aren't loaded. You can still message me directly on Discord, X, or email below." },
    { ROW_TYPE: "setting", ENTRY_KEY: "track_badge_1", ENABLED: "TRUE", CONTACT_VALUE: "OFFLINE BACKUP PAGE" },
    { ROW_TYPE: "setting", ENTRY_KEY: "track_badge_2", ENABLED: "TRUE", CONTACT_VALUE: "REFRESH FOR LIVE SITE" },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_checklist_title", ENABLED: "TRUE", CONTACT_VALUE: "WHAT TO DO RIGHT NOW" },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_item_1", ENABLED: "TRUE", CONTACT_VALUE: "Refresh the page or press Alt + R to try reconnecting to Google Sheets." },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_item_2", ENABLED: "TRUE", CONTACT_VALUE: "Check if an ad-blocker or strict network filter is blocking Google Sheets." },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_item_3", ENABLED: "TRUE", CONTACT_VALUE: "If you're here to commission or partner up, just DM @OyaLifin on Discord or X." },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_item_4", ENABLED: "TRUE", CONTACT_VALUE: "Don't rely on anything in this offline shell as active Terms of Service." },
    { ROW_TYPE: "setting", ENTRY_KEY: "brief_template_intro", ENABLED: "TRUE", CONTACT_VALUE: "Hi OyaLifin! Your website loaded in offline backup mode for me, so I'm reaching out directly:" },
    { ROW_TYPE: "setting", ENTRY_KEY: "primary_cta_label", ENABLED: "TRUE", CONTACT_VALUE: "COPY OFFLINE MESSAGE TEMPLATE" },
    { ROW_TYPE: "channel", ENTRY_KEY: "CH-X", SORT_ORDER: "1", ENABLED: "TRUE", PLATFORM_OR_LABEL: "X (Twitter) DMs", DISPLAY_NAME: "@OyaLifin", HANDLE: "@OyaLifin", CONTACT_URL: "https://x.com/OyaLifin", CONTACT_VALUE: "@OyaLifin", BUTTON_LABEL: "OPEN DM ↗", COPY_ENABLED: "FALSE" },
    { ROW_TYPE: "channel", ENTRY_KEY: "CH-DISCORD", SORT_ORDER: "2", ENABLED: "TRUE", PLATFORM_OR_LABEL: "Discord (Fastest Response)", DISPLAY_NAME: "oyalifin", HANDLE: "oyalifin", CONTACT_URL: "", CONTACT_VALUE: "oyalifin", BUTTON_LABEL: "COPY ID", COPY_ENABLED: "TRUE" },
    { ROW_TYPE: "channel", ENTRY_KEY: "CH-EMAIL", SORT_ORDER: "3", ENABLED: "TRUE", PLATFORM_OR_LABEL: "Business Email", DISPLAY_NAME: "contact.oyalifin@gmail.com", HANDLE: "contact.oyalifin@gmail.com", CONTACT_URL: "mailto:contact.oyalifin@gmail.com", CONTACT_VALUE: "contact.oyalifin@gmail.com", BUTTON_LABEL: "COPY EMAIL", COPY_ENABLED: "TRUE" },
    { ROW_TYPE: "channel", ENTRY_KEY: "CH-VGEN", SORT_ORDER: "4", ENABLED: "TRUE", PLATFORM_OR_LABEL: "Discord Server", DISPLAY_NAME: "oya oya dayo~", HANDLE: "oya oya dayo~", CONTACT_URL: "https://discord.gg/nnDT5WK93S", CONTACT_VALUE: "https://discord.gg/nnDT5WK93S", BUTTON_LABEL: "JOIN ↗", COPY_ENABLED: "FALSE" }
  ],
  tos: [
    { CLAUSE_ID: "TOS-01", SORT_ORDER: "1", ENABLED: "TRUE", CLAUSE_NUMBER: "1", HEADING: "This is an offline backup page.", FULL_DESCRIPTION: "The Google Sheet is not connected right now, so nothing written in this fallback file counts as active pricing, availability, or binding Terms of Service." },
    { CLAUSE_ID: "TOS-02", SORT_ORDER: "2", ENABLED: "TRUE", CLAUSE_NUMBER: "2", HEADING: "Real terms only live in the Google Sheet.", FULL_DESCRIPTION: "All actual rules (SociaBuzz payments, revision rounds, deadlines, and the 24-hour Style-Fit Guarantee) are stored in the live sheet. Refresh the page or press Alt + R to load them." },
    { CLAUSE_ID: "TOS-03", SORT_ORDER: "3", ENABLED: "TRUE", CLAUSE_NUMBER: "3", HEADING: "Nothing starts without direct confirmation.", FULL_DESCRIPTION: "No commission or partnership is active unless we confirm the details directly on Discord or X after you've read the live Terms of Service." }
  ],
  navFooter: [
    { ITEM_ID: "NAV-01", LOCATION: "top_nav", SORT_ORDER: "1", ENABLED: "TRUE", LABEL: "MISSING", DESTINATION_ID_OR_URL: "work", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-02", LOCATION: "top_nav", SORT_ORDER: "2", ENABLED: "TRUE", LABEL: "WHY", DESTINATION_ID_OR_URL: "capabilities", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-03", LOCATION: "top_nav", SORT_ORDER: "3", ENABLED: "TRUE", LABEL: "STATUS", DESTINATION_ID_OR_URL: "analytics", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-04", LOCATION: "top_nav", SORT_ORDER: "4", ENABLED: "TRUE", LABEL: "REVIEWS", DESTINATION_ID_OR_URL: "testimonials", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-05", LOCATION: "top_nav", SORT_ORDER: "5", ENABLED: "TRUE", LABEL: "CREATORS", DESTINATION_ID_OR_URL: "network", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-06", LOCATION: "top_nav", SORT_ORDER: "6", ENABLED: "TRUE", LABEL: "FIX", DESTINATION_ID_OR_URL: "process", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "NAV-07", LOCATION: "top_nav", SORT_ORDER: "7", ENABLED: "TRUE", LABEL: "FAQ", DESTINATION_ID_OR_URL: "faq", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-01", LOCATION: "footer_nav", SORT_ORDER: "1", ENABLED: "TRUE", LABEL: "Missing", DESTINATION_ID_OR_URL: "work", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-02", LOCATION: "footer_nav", SORT_ORDER: "2", ENABLED: "TRUE", LABEL: "Why", DESTINATION_ID_OR_URL: "capabilities", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-03", LOCATION: "footer_nav", SORT_ORDER: "3", ENABLED: "TRUE", LABEL: "Status", DESTINATION_ID_OR_URL: "analytics", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-04", LOCATION: "footer_nav", SORT_ORDER: "4", ENABLED: "TRUE", LABEL: "Reviews", DESTINATION_ID_OR_URL: "testimonials", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-05", LOCATION: "footer_nav", SORT_ORDER: "5", ENABLED: "TRUE", LABEL: "Creators", DESTINATION_ID_OR_URL: "network", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-06", LOCATION: "footer_nav", SORT_ORDER: "6", ENABLED: "TRUE", LABEL: "FAQ", DESTINATION_ID_OR_URL: "faq", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FNAV-07", LOCATION: "footer_nav", SORT_ORDER: "7", ENABLED: "TRUE", LABEL: "Contact", DESTINATION_ID_OR_URL: "contact-tos", OPEN_NEW_TAB: "FALSE" },
    { ITEM_ID: "FSOC-01", LOCATION: "footer_social", SORT_ORDER: "1", ENABLED: "TRUE", LABEL: "Discord (Oya)", DESTINATION_ID_OR_URL: "https://discord.com/users/1162373456734724177", OPEN_NEW_TAB: "TRUE" },
    { ITEM_ID: "FSOC-02", LOCATION: "footer_social", SORT_ORDER: "2", ENABLED: "TRUE", LABEL: "Discord (Lifin)", DESTINATION_ID_OR_URL: "https://discord.com/users/1091939495705849967", OPEN_NEW_TAB: "TRUE" }
  ],
  theme: []
};

/* =========================================================================
   RUNTIME STATE
========================================================================= */
let activeFaqFilter = "All";
let currentFaqRows = [...DEFAULT_CMS_DATA.faq];
let currentBriefTemplateText = "";
let lastDataFingerprint = "";
let lastSyncTimestamp = 0;
let isSyncing = false;
let syncTimerId = null;

/* =========================================================================
   SECURITY, URL NORMALIZATION & GOOGLE DRIVE IMAGE CONVERSION
========================================================================= */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str === null || str === undefined ? "" : String(str);
  return div.innerHTML;
}

function isEnabledFlag(val) {
  if (val === true) return true;
  if (val === false || val === null || val === undefined) return false;
  const normalized = String(val).trim().toUpperCase();
  if (normalized === "") return true; // Blank defaults to visible unless explicitly FALSE
  return normalized === "TRUE" || normalized === "YES" || normalized === "1";
}

function sortByOrder(rows) {
  return [...rows].sort((a, b) => {
    const orderA = Number(a.SORT_ORDER ?? a.Sort_Order ?? a.order ?? 999);
    const orderB = Number(b.SORT_ORDER ?? b.Sort_Order ?? b.order ?? 999);
    return (Number.isNaN(orderA) ? 999 : orderA) - (Number.isNaN(orderB) ? 999 : orderB);
  });
}

function extractSpreadsheetId(rawInput) {
  const str = (rawInput || "").trim();
  if (!str) return "";
  const urlMatch = str.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch && urlMatch[1]) return urlMatch[1];
  return /^[a-zA-Z0-9-_]{20,}$/.test(str) ? str : "";
}

function sanitizeUrl(rawUrl, allowAnchors = true) {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) return "";
  if (allowAnchors && trimmed.startsWith("#")) {
    return /^#[a-zA-Z0-9_-]+$/.test(trimmed) ? trimmed : "";
  }
  if (/^(assets\/|\.\/|\.\.\/)/i.test(trimmed)) {
    return trimmed.replace(/["'<>]/g, "");
  }
  try {
    const parsed = new URL(trimmed, window.location.origin);
    if (parsed.protocol === "https:" || parsed.protocol === "http:" || parsed.protocol === "mailto:") {
      return parsed.href;
    }
  } catch {
    return "";
  }
  return "";
}

/**
 * Converts common Google Drive file sharing URLs into direct embeddable image URLs
 * while passing standard HTTPS image URLs and relative asset paths straight through.
 */
function resolveImageUrl(rawUrl) {
  const safe = sanitizeUrl(rawUrl, false);
  if (!safe) return "";

  const filePathMatch = safe.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i);
  if (filePathMatch && filePathMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${filePathMatch[1]}`;
  }

  const queryIdMatch = safe.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#]*[?&]id=([a-zA-Z0-9_-]+)/i);
  if (queryIdMatch && queryIdMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${queryIdMatch[1]}`;
  }

  return safe;
}

function extractYouTubeVideoId(rawUrl) {
  if (!rawUrl) return "";
  const match = rawUrl.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return match && match[1] ? match[1] : "";
}

function normalizeXStatusUrl(url) {
  return url.replace(/^https?:\/\/(www\.)?x\.com\//i, "https://twitter.com/");
}

function getInitials(name, index) {
  const cleaned = (name || "").replace(/[^a-zA-Z0-9 ]/g, "").trim();
  if (!cleaned) return `0${index + 1}`;
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return cleaned.slice(0, 2).toUpperCase();
}

/* =========================================================================
   GOOGLE SHEETS GVIZ JSON FETCHER (MULTI-TAB)
========================================================================= */
async function fetchSheetTab(sheetId, tabName) {
  const cacheBust = Math.floor(Date.now() / 15000);
  const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(tabName)}&_=${cacheBust}`;
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} on tab ${tabName}`);
  }

  const rawText = await response.text();
  const jsonMatch = rawText.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\);?/);
  if (!jsonMatch || !jsonMatch[1]) {
    throw new Error(`Invalid gviz response for tab ${tabName}`);
  }

  const parsed = JSON.parse(jsonMatch[1]);
  if (parsed.status === "error") {
    throw new Error(`Sheet query error on ${tabName}`);
  }

  const table = parsed.table;
  if (!table || !table.rows || table.rows.length === 0) return [];

  let headers = (table.cols || []).map((col) => (col.label || "").trim());
  let startIndex = 0;

  if (headers.every((h) => h === "")) {
    headers = (table.rows[0].c || []).map((cell) =>
      cell && cell.v !== null && cell.v !== undefined ? String(cell.v).trim() : ""
    );
    startIndex = 1;
  }

  const records = [];
  for (let i = startIndex; i < table.rows.length; i++) {
    const rowCells = table.rows[i].c || [];
    const record = {};
    let hasContent = false;

    headers.forEach((header, colIdx) => {
      if (!header) return;
      const cell = rowCells[colIdx];
      let val = "";
      if (cell && cell.v !== null && cell.v !== undefined) {
        val = typeof cell.v === "boolean" ? (cell.v ? "TRUE" : "FALSE") : String(cell.v).trim();
      }
      record[header] = val;
      if (val !== "") hasContent = true;
    });

    if (hasContent) {
      records.push(record);
    }
  }

  return records;
}

function rowsToKeyValueMap(rows, keyCol, valueCol = "VALUE") {
  const map = {};
  (rows || []).forEach((row) => {
    const key = (row[keyCol] || "").trim();
    if (!key) return;
    if ("ENABLED" in row && !isEnabledFlag(row.ENABLED)) {
      map[key] = "";
      return;
    }
    map[key] = row[valueCol] !== undefined ? String(row[valueCol]).trim() : "";
  });
  return map;
}

/* =========================================================================
   RENDER ENGINE: APPLIES ALL 14 CMS TABS TO THE LIVE DOM
========================================================================= */
function applyThemeSettings(themeRows) {
  const allowedVars = new Set([
    "--bg-obsidian",
    "--bg-secondary",
    "--surface-card",
    "--surface-elevated",
    "--border-pine",
    "--accent-sage",
    "--accent-eucalyptus",
    "--accent-olive",
    "--ink-ivory",
    "--ink-body",
    "--ink-meta",
    "--ink-decorative",
    "--dot-opacity"
  ]);

  const rootStyle = document.documentElement.style;
  (themeRows || []).forEach((row) => {
    const cssVar = (row.CSS_VARIABLE || "").trim();
    if (!allowedVars.has(cssVar)) return;

    const rawVal = isEnabledFlag(row.ENABLED)
      ? (row.VALUE || row.DEFAULT_VALUE || "").trim()
      : (row.DEFAULT_VALUE || "").trim();

    if (!rawVal) return;

    if (cssVar === "--dot-opacity") {
      const num = Number(rawVal);
      if (!Number.isNaN(num) && num >= 0 && num <= 1) {
        rootStyle.setProperty(cssVar, String(num));
      }
    } else if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(rawVal)) {
      rootStyle.setProperty(cssVar, rawVal);
    }
  });
}

function applyGlobalSettings(globalMap) {
  const g = { ...DEFAULT_CMS_DATA.global, ...globalMap };

  if (g.browser_tab_title || g.website_title) {
    document.title = g.browser_tab_title || g.website_title;
  }

  const metaDesc = document.getElementById("meta-description");
  if (metaDesc && (g.meta_description || g.website_description)) {
    metaDesc.setAttribute("content", g.meta_description || g.website_description);
  }

  const brandName = g.header_brand_name || "OYALIFIN";
  const headerBrandEl = document.getElementById("header-brand-name");
  const footerBrandEl = document.getElementById("footer-brand-name");
  if (headerBrandEl) headerBrandEl.textContent = brandName;
  if (footerBrandEl) footerBrandEl.textContent = brandName;

  const headerCta = document.getElementById("header-cta-btn");
  if (headerCta) {
    if (g.global_cta_label) headerCta.textContent = g.global_cta_label;
    const safeCtaUrl = sanitizeUrl(g.global_cta_url, true);
    if (safeCtaUrl) {
      headerCta.setAttribute("href", safeCtaUrl);
      if (/^https?:\/\//i.test(safeCtaUrl)) {
        headerCta.setAttribute("target", "_blank");
        headerCta.setAttribute("rel", "noopener noreferrer");
      } else {
        headerCta.removeAttribute("target");
        headerCta.removeAttribute("rel");
      }
    }
  }

  const footerCopy = document.getElementById("footer-copyright");
  if (footerCopy && g.copyright_text) {
    footerCopy.textContent = g.copyright_text;
  }

  // Ticker Ribbon
  const ribbon = document.getElementById("spec-ribbon");
  const ribbonTrack = document.getElementById("ribbon-track");
  if (ribbon && ribbonTrack) {
    const showTicker = g.ticker_enabled === "" ? true : isEnabledFlag(g.ticker_enabled);
    ribbon.classList.toggle("hidden", !showTicker);
    if (showTicker && g.ticker_items) {
      const items = g.ticker_items
        .split("|")
        .map((item) => item.trim())
        .filter(Boolean);
      if (items.length > 0) {
        const doubled = [...items, ...items];
        const groupHTML = doubled
          .map((txt) => `<span>${escapeHTML(txt)}</span><span class="ribbon-dot"></span>`)
          .join("");
        ribbonTrack.innerHTML = `<div class="ribbon-group">${groupHTML}</div><div class="ribbon-group">${groupHTML}</div>`;
      }
    }
  }

  // Section Headers & Descriptions from 01_Global_Settings
  const sectionTextMappings = [
    ["work-eyebrow", g.section_work_eyebrow],
    ["work-heading", g.section_work_heading],
    ["work-desc", g.section_work_desc],
    ["capabilities-eyebrow", g.section_capabilities_eyebrow],
    ["capabilities-heading", g.section_capabilities_heading],
    ["capabilities-desc", g.section_capabilities_desc],
    ["analytics-eyebrow", g.section_analytics_eyebrow],
    ["analytics-heading", g.section_analytics_heading],
    ["analytics-desc", g.section_analytics_desc],
    ["testimonials-eyebrow", g.section_testimonials_eyebrow],
    ["testimonials-heading", g.section_testimonials_heading],
    ["testimonials-desc", g.section_testimonials_desc],
    ["network-eyebrow", g.section_network_eyebrow],
    ["network-heading", g.section_network_heading],
    ["network-desc", g.section_network_desc],
    ["process-eyebrow", g.section_process_eyebrow],
    ["process-heading", g.section_process_heading],
    ["process-desc", g.section_process_desc],
    ["faq-eyebrow", g.section_faq_eyebrow],
    ["faq-heading", g.section_faq_heading],
    ["faq-desc", g.section_faq_desc],
    ["contact-eyebrow", g.section_contact_eyebrow],
    ["tos-heading", g.tos_heading],
    ["tos-desc", g.tos_desc]
  ];

  sectionTextMappings.forEach(([elId, textVal]) => {
    if (!textVal) return;
    const el = document.getElementById(elId);
    if (el) el.textContent = textVal;
  });

  const archiveBtn = document.getElementById("work-archive-btn");
  if (archiveBtn) {
    if (g.work_archive_btn_label) archiveBtn.textContent = g.work_archive_btn_label;
    const archiveUrl = sanitizeUrl(g.work_archive_btn_url || g.global_social_youtube_url, true);
    if (archiveUrl) archiveBtn.setAttribute("href", archiveUrl);
  }

  // Master Section Visibility Toggles
  const sectionVisibilityMap = {
    identity: g.show_section_identity,
    work: g.show_section_work,
    capabilities: g.show_section_capabilities,
    analytics: g.show_section_analytics,
    testimonials: g.show_section_testimonials,
    network: g.show_section_network,
    process: g.show_section_process,
    faq: g.show_section_faq,
    "contact-tos": g.show_section_contact_tos
  };

  const hiddenSections = new Set();
  Object.entries(sectionVisibilityMap).forEach(([sectionId, flag]) => {
    const sectionEl = document.getElementById(sectionId);
    if (!sectionEl) return;
    const visible = flag === undefined || flag === "" ? true : isEnabledFlag(flag);
    sectionEl.classList.toggle("hidden", !visible);
    if (!visible) hiddenSections.add(sectionId);
  });

  return { globalMap: g, hiddenSections };
}

function applyBrandAssetsAndOverlays(assetRows, globalMap) {
  const rows = assetRows || [];
  const findAsset = (id) => rows.find((r) => (r.ASSET_ID || "").trim() === id);

  // 1. Header Logo
  const logoEntry = findAsset("header_logo");
  const rawLogoUrl =
    (logoEntry && isEnabledFlag(logoEntry.ENABLED) ? logoEntry.IMAGE_URL : "") ||
    globalMap.header_logo_url ||
    "";
  const resolvedLogoUrl = resolveImageUrl(rawLogoUrl);
  const logoImg = document.getElementById("header-logo-img");
  const logoFallback = document.getElementById("header-logo-fallback");

  if (logoImg && logoFallback) {
    if (resolvedLogoUrl) {
      logoImg.onload = () => {
        logoImg.classList.remove("hidden");
        logoFallback.classList.add("hidden");
      };
      logoImg.onerror = () => {
        logoImg.classList.add("hidden");
        logoFallback.classList.remove("hidden");
      };
      logoImg.alt = (logoEntry && logoEntry.ALT_TEXT) || "OyaLifin Studio Logo";
      logoImg.src = resolvedLogoUrl;
    } else {
      logoImg.classList.add("hidden");
      logoFallback.classList.remove("hidden");
    }
  }

  // 2. Favicon
  const faviconEntry = findAsset("favicon");
  const rawFaviconUrl =
    (faviconEntry && isEnabledFlag(faviconEntry.ENABLED) ? faviconEntry.IMAGE_URL : "") ||
    globalMap.favicon_url ||
    "";
  const resolvedFaviconUrl = resolveImageUrl(rawFaviconUrl);
  const faviconEl = document.getElementById("site-favicon");
  if (faviconEl && resolvedFaviconUrl) {
    faviconEl.setAttribute("href", resolvedFaviconUrl);
  }

  // 3. Lifin_Ghost Mascot
  const mascotEntry = findAsset("lifin_ghost_mascot");
  const rawMascotUrl =
    mascotEntry && isEnabledFlag(mascotEntry.ENABLED) ? mascotEntry.IMAGE_URL : "";
  const resolvedMascotUrl = resolveImageUrl(rawMascotUrl);
  const mascotImg = document.getElementById("hero-mascot-img");
  const mascotFallback = document.getElementById("hero-mascot-fallback");

  if (mascotImg && mascotFallback) {
    if (resolvedMascotUrl) {
      mascotImg.onload = () => {
        mascotImg.classList.remove("hidden");
        mascotFallback.classList.add("hidden");
      };
      mascotImg.onerror = () => {
        mascotImg.classList.add("hidden");
        mascotFallback.classList.remove("hidden");
      };
      mascotImg.alt = (mascotEntry && mascotEntry.ALT_TEXT) || "Lifin Ghost Mascot";
      mascotImg.src = resolvedMascotUrl;
    } else {
      mascotImg.classList.add("hidden");
      mascotFallback.classList.remove("hidden");
    }
  }

  // 4. Hero Preview Artwork (from Tab 03 or overridden by Tab 02 if set)
  const heroArtEntry = findAsset("hero_preview_artwork");
  const heroArtImg = document.getElementById("hero-reel-custom-art");
  if (heroArtImg && heroArtEntry) {
    const resolvedArt = isEnabledFlag(heroArtEntry.ENABLED) ? resolveImageUrl(heroArtEntry.IMAGE_URL) : "";
    if (resolvedArt) {
      heroArtImg.onload = () => heroArtImg.classList.remove("hidden");
      heroArtImg.onerror = () => heroArtImg.classList.add("hidden");
      heroArtImg.alt = heroArtEntry.ALT_TEXT || "Featured Vertical Reel Artwork";
      heroArtImg.src = resolvedArt;
      const op = Number(heroArtEntry.OPACITY);
      if (!Number.isNaN(op) && op >= 0 && op <= 1) {
        heroArtImg.style.opacity = String(op);
      }
    } else {
      heroArtImg.classList.add("hidden");
    }
  }

  // 5. Independent Section Background Overlays & Decorative Images
  document.querySelectorAll(".canvas-band[data-band-id]").forEach((section) => {
    const bandId = section.getAttribute("data-band-id");
    const overlayEl = section.querySelector(".section-bg-overlay");
    const decorLayer = section.querySelector(".section-decorative-layer");

    const overlayCfg = rows.find(
      (r) =>
        ((r.ASSET_TYPE || "").toLowerCase() === "section overlay" ||
          (r.ASSET_ID || "").startsWith("overlay_")) &&
        (r.TARGET_SECTION || "").trim() === bandId
    );

    if (overlayEl) {
      const resolvedOverlayUrl =
        overlayCfg && isEnabledFlag(overlayCfg.ENABLED) ? resolveImageUrl(overlayCfg.IMAGE_URL) : "";

      if (resolvedOverlayUrl) {
        const parsedOpacity = Number(overlayCfg.OPACITY);
        const opacity = !Number.isNaN(parsedOpacity) ? Math.min(Math.max(parsedOpacity, 0), 1) : 0.14;
        const sizeMode = /^(cover|contain|auto)$/i.test((overlayCfg.SIZE_MODE || "").trim())
          ? overlayCfg.SIZE_MODE.trim().toLowerCase()
          : "cover";
        const pos = (overlayCfg.POSITION || "center center").replace(/[;<>{}]/g, "").trim() || "center center";

        overlayEl.style.backgroundImage = `url("${resolvedOverlayUrl.replace(/"/g, '\\"')}")`;
        overlayEl.style.opacity = String(opacity);
        overlayEl.style.backgroundSize = sizeMode;
        overlayEl.style.backgroundPosition = pos;
        overlayEl.classList.add("active");
      } else {
        overlayEl.style.backgroundImage = "";
        overlayEl.classList.remove("active");
      }
    }

    if (decorLayer) {
      const decorItems = rows.filter(
        (r) =>
          (r.ASSET_TYPE || "").toLowerCase() === "decorative image" &&
          (r.TARGET_SECTION || "").trim() === bandId &&
          isEnabledFlag(r.ENABLED) &&
          resolveImageUrl(r.IMAGE_URL) !== ""
      );

      decorLayer.innerHTML = decorItems
        .map((item) => {
          const imgUrl = escapeHTML(resolveImageUrl(item.IMAGE_URL));
          const parsedOpacity = Number(item.OPACITY);
          const opacity = !Number.isNaN(parsedOpacity) ? Math.min(Math.max(parsedOpacity, 0), 1) : 0.25;
          const pos = (item.POSITION || "bottom right").toLowerCase();
          const posStyle = [
            pos.includes("top") ? "top: 24px;" : "bottom: 24px;",
            pos.includes("left") ? "left: 24px;" : "right: 24px;"
          ].join(" ");
          return `<img src="${imgUrl}" alt="" class="decorative-section-img" style="opacity:${opacity};${posStyle}" onerror="this.remove();" />`;
        })
        .join("");
    }
  });
}

function applyHeroIdentity(heroMap, globalMap) {
  const h = { ...DEFAULT_CMS_DATA.hero, ...heroMap };

  const eyebrowEl = document.getElementById("hero-eyebrow");
  if (eyebrowEl && h.hero_eyebrow) eyebrowEl.textContent = h.hero_eyebrow;

  const watermarkEl = document.getElementById("hero-watermark");
  if (watermarkEl && h.hero_watermark !== undefined) watermarkEl.textContent = h.hero_watermark;

  // Main H1 with optional highlighted phrase
  const headingEl = document.getElementById("hero-heading");
  if (headingEl && h.hero_heading) {
    const fullHeading = h.hero_heading;
    const highlight = (h.hero_highlight_text || "").trim();
    if (highlight && fullHeading.includes(highlight)) {
      const splitIdx = fullHeading.indexOf(highlight);
      const before = escapeHTML(fullHeading.slice(0, splitIdx));
      const matched = escapeHTML(highlight);
      const after = escapeHTML(fullHeading.slice(splitIdx + highlight.length));
      headingEl.innerHTML = `${before}<span class="sage-text">${matched}</span>${after}`;
    } else {
      headingEl.textContent = fullHeading;
    }
  }

  const subtitleEl = document.getElementById("hero-subtitle");
  if (subtitleEl && h.hero_subtitle) subtitleEl.textContent = h.hero_subtitle;

  const primaryBtn = document.getElementById("hero-primary-cta");
  if (primaryBtn) {
    if (h.primary_cta_label) primaryBtn.textContent = h.primary_cta_label;
    const url = sanitizeUrl(h.primary_cta_url, true);
    if (url) primaryBtn.setAttribute("href", url);
  }

  const secondaryBtn = document.getElementById("hero-secondary-cta");
  if (secondaryBtn) {
    if (h.secondary_cta_label) secondaryBtn.textContent = h.secondary_cta_label;
    const url = sanitizeUrl(h.secondary_cta_url, true);
    if (url) secondaryBtn.setAttribute("href", url);
  }

  // Hero Social Links
  const socialsRow = document.getElementById("hero-socials-row");
  if (socialsRow) {
    const socialPairs = [
      { label: h.social_1_label, url: h.social_1_url || globalMap.global_social_x_url },
      { label: h.social_2_label, url: h.social_2_url || globalMap.global_social_youtube_url },
      { label: h.social_3_label, url: h.social_3_url || globalMap.global_social_vgen_url }
    ].filter((item) => (item.label || "").trim() !== "" && sanitizeUrl(item.url, true) !== "");

    socialsRow.innerHTML = socialPairs
      .map((item, idx) => {
        const safeHref = escapeHTML(sanitizeUrl(item.url, true));
        const isExternal = /^https?:\/\//i.test(safeHref);
        const attrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
        const linkHTML = `<a href="${safeHref}" ${attrs} class="social-text-link">${escapeHTML(item.label)}</a>`;
        return idx < socialPairs.length - 1 ? `${linkHTML}<span class="social-sep">/</span>` : linkHTML;
      })
      .join("");
  }

  // Dual Role Bios
  const roleALabel = document.getElementById("role-a-label");
  const roleADesc = document.getElementById("role-a-desc");
  const roleBLabel = document.getElementById("role-b-label");
  const roleBDesc = document.getElementById("role-b-desc");
  if (roleALabel && h.role_a_label) roleALabel.textContent = h.role_a_label;
  if (roleADesc && h.role_a_description) roleADesc.textContent = h.role_a_description;
  if (roleBLabel && h.role_b_label) roleBLabel.textContent = h.role_b_label;
  if (roleBDesc && h.role_b_description) roleBDesc.textContent = h.role_b_description;

  // Hero Featured Vertical Reel Card
  const reelEyebrow = document.getElementById("hero-reel-eyebrow");
  const reelTitle = document.getElementById("hero-reel-title");
  const reelSoftware = document.getElementById("hero-reel-software");
  const reelRes = document.getElementById("hero-reel-resolution");
  const reelFps = document.getElementById("hero-reel-fps");
  const reelCapTag = document.getElementById("hero-reel-caption-tag");
  const reelCapSample = document.getElementById("hero-reel-caption-sample");
  const reelTrigger = document.getElementById("hero-reel-trigger");

  if (reelEyebrow && h.featured_reel_eyebrow) reelEyebrow.textContent = h.featured_reel_eyebrow;
  if (reelTitle && h.featured_reel_title) reelTitle.textContent = h.featured_reel_title;
  if (reelSoftware && h.editing_software_label) reelSoftware.textContent = h.editing_software_label;
  if (reelRes && h.video_resolution_label) reelRes.textContent = h.video_resolution_label;
  if (reelFps && h.video_framerate_label) reelFps.textContent = h.video_framerate_label;
  if (reelCapTag && h.featured_reel_caption_tag) reelCapTag.textContent = h.featured_reel_caption_tag;
  if (reelCapSample && h.featured_reel_caption_sample) reelCapSample.textContent = h.featured_reel_caption_sample;

  if (reelTrigger) {
    reelTrigger.setAttribute("data-video-title", h.featured_reel_title || "Featured Vertical Reel");
    reelTrigger.setAttribute("data-video-platform", h.featured_reel_platform || "YouTube Shorts & TikTok");
    reelTrigger.setAttribute("data-video-desc", h.featured_reel_description || "");
    reelTrigger.setAttribute("data-video-url", sanitizeUrl(h.featured_reel_video_url, false));
  }

  const heroThumbUrl = resolveImageUrl(h.featured_reel_thumbnail_url);
  const heroArtImg = document.getElementById("hero-reel-custom-art");
  if (heroArtImg && heroThumbUrl) {
    heroArtImg.onload = () => heroArtImg.classList.remove("hidden");
    heroArtImg.onerror = () => heroArtImg.classList.add("hidden");
    heroArtImg.src = heroThumbUrl;
  }
}

function renderSelectedWork(rows) {
  const grid = document.getElementById("work-grid");
  if (!grid) return;

  const items = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-collection-card">
        <span class="proof-empty-badge">SELECTED WORK // SHOWREEL</span>
        <h3 class="card-title">No Active Portfolio Projects</h3>
        <p>Enable rows in <code>04_Selected_Work</code> inside your Google Sheet to display vertical edit cards here.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = items
    .map((item, idx) => {
      const title = escapeHTML(item.PROJECT_TITLE || `Project 0${idx + 1}`);
      const category = escapeHTML(item.PROJECT_CATEGORY || "");
      const platform = escapeHTML(item.PLATFORM || "YOUTUBE SHORTS");
      const desc = escapeHTML(item.DESCRIPTION || "");
      const thumbUrl = resolveImageUrl(item.THUMBNAIL_IMAGE_URL);
      const videoUrl = escapeHTML(sanitizeUrl(item.VIDEO_URL, false));
      const videoType = escapeHTML(item.VIDEO_TYPE || "YouTube Shorts");
      const btnLabel = escapeHTML(item.BUTTON_LABEL || "PREVIEW EDIT");
      const creatorName = escapeHTML(item.CREATOR_NAME || "");
      const badge = escapeHTML(item.FEATURED_BADGE || category);
      const techMeta = escapeHTML(item.TECH_META || "9:16 VERTICAL MASTER");
      const toneClass = `poster-tone-${(idx % 3) + 1}`;

      return `
        <article class="work-card">
          <button
            type="button"
            class="work-media-trigger"
            data-video-title="${title}"
            data-video-platform="${platform}${creatorName ? ` • ${creatorName}` : ""}"
            data-video-desc="${desc}"
            data-video-url="${videoUrl}"
            data-video-type="${videoType}"
            aria-label="${btnLabel}: ${title}"
          >
            <div class="work-poster ${toneClass}">
              ${
                thumbUrl
                  ? `<img src="${escapeHTML(thumbUrl)}" alt="${title}" class="work-poster-thumb" onerror="this.remove();" />`
                  : ""
              }
              <div class="work-poster-top">
              </div>
              <div class="work-poster-center">
              </div>
              <div class="work-poster-bottom">
                <span class="mono-meta">${techMeta}</span>
                <span class="mono-meta olive-label">${btnLabel}</span>
              </div>
            </div>
          </button>

          <div class="work-card-body">
            <div class="work-title-row">
              <h3 class="card-title">${title}</h3>
              ${badge ? `<span class="verified-stat-tag">${badge}</span>` : ""}
            </div>
            <p class="card-copy">${desc}</p>
            ${
              creatorName || category
                ? `
              <div class="work-card-footer">
                <span class="mono-meta">${category || "VERTICAL EDIT"}</span>
                ${creatorName ? `<span class="role-meta-tag">${creatorName}</span>` : ""}
              </div>
            `
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");

  bindVideoTriggers();
}

function renderCapabilities(rows) {
  const grid = document.getElementById("full-workflow-grid");
  if (!grid) return;

  const items = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  grid.innerHTML = items
    .map((item, idx) => {
      const rawNum = (item.SECTION_IDENTIFIER || `0${idx + 1}`).trim();
      const numLabel = rawNum.length === 1 ? `0${rawNum}` : rawNum;
      const techLabel = escapeHTML(item.TECHNICAL_LABEL || "CAPABILITY");
      const heading = escapeHTML(item.HEADING || "");
      const desc = escapeHTML(item.DESCRIPTION || "");
      const icon = escapeHTML((item.OPTIONAL_ICON || "").trim());

      return `
        <article class="stage-card">
          <div class="stage-header">
            <span class="stage-num">${escapeHTML(numLabel)}</span>
            <span class="mono-meta">${icon ? `${icon} ` : ""}${techLabel}</span>
          </div>
          <h3 class="card-title">${heading}</h3>
          <p class="card-copy">${desc}</p>
        </article>
      `;
    })
    .join("");
}

function renderAnalyticsProof(rows) {
  const grid = document.getElementById("metrics-trio-grid");
  if (!grid) return;

  const items = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  grid.innerHTML = items
    .map((item, idx) => {
      const metricId = escapeHTML(item.METRIC_ID || `METRIC-0${idx + 1}`);
      const isFeatured = isEnabledFlag(item.FEATURED);
      const label = escapeHTML(item.METRIC_LABEL || "");
      const value = escapeHTML(item.METRIC_VALUE || "");
      const desc = escapeHTML(item.SUPPORTING_DESCRIPTION || "");
      const imgVisible = isEnabledFlag(item.IMAGE_VISIBILITY);
      const resolvedImg = imgVisible ? resolveImageUrl(item.EVIDENCE_IMAGE_URL) : "";
      const altText = escapeHTML(item.IMAGE_ALT_TEXT || `${label} Evidence Screenshot`);
      const sourceLabel = escapeHTML(item.EVIDENCE_SOURCE_LABEL || "VERIFIED PROOF");
      const placeholderBadge = escapeHTML(item.PLACEHOLDER_BADGE || "EVIDENCE SLOT");
      const placeholderHint = escapeHTML(item.PLACEHOLDER_HINT || "Paste screenshot URL in 06_Analytics_Proof");

      return `
        <div class="metric-box ${isFeatured ? "metric-box-featured" : ""}">
          <div class="metric-box-header">
            <span class="stat-tag">${label}</span>
            <span class="stat-number ${isFeatured ? "olive-metric" : ""}">${value}</span>
            <p class="stat-caption">${desc}</p>
          </div>

          <div class="metric-evidence-slot" data-metric-id="${metricId}">
            <div
              class="metric-evidence-frame ${resolvedImg ? "has-image" : ""}"
              data-proof-src="${escapeHTML(resolvedImg)}"
              data-proof-title="${sourceLabel}"
            >
              ${
                resolvedImg
                  ? `
                <img
                  src="${escapeHTML(resolvedImg)}"
                  alt="${altText}"
                  class="metric-evidence-img"
                  onerror="this.closest('.metric-evidence-frame').classList.remove('has-image'); this.nextElementSibling.classList.add('hidden'); this.nextElementSibling.nextElementSibling.classList.remove('hidden'); this.remove();"
                />
                <div class="metric-evidence-bar">
                  <span class="mono-meta">${sourceLabel}</span>
                  <span class="mono-meta olive-label">ENLARGE [+]</span>
                </div>
                <div class="metric-evidence-placeholder hidden">
                  <span class="proof-mini-badge">${placeholderBadge}</span>
                  <span class="proof-mini-hint">${placeholderHint}</span>
                </div>
              `
                  : `
                <div class="metric-evidence-placeholder">
                  <span class="proof-mini-badge">${placeholderBadge}</span>
                  <span class="proof-mini-hint">${placeholderHint}</span>
                </div>
              `
              }
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  // Bind independent lightbox handlers per metric evidence card
  grid.querySelectorAll(".metric-evidence-frame.has-image").forEach((frame) => {
    frame.addEventListener("click", () => {
      const src = frame.getAttribute("data-proof-src");
      const title = frame.getAttribute("data-proof-title") || "METRIC EVIDENCE // VERIFIED PROOF";
      if (!src) return;
      const modal = document.getElementById("proof-modal");
      const modalImg = document.getElementById("proof-modal-img");
      const modalTitle = document.getElementById("proof-modal-title");
      if (modal && modalImg && modalTitle) {
        modalImg.src = src;
        modalTitle.textContent = title;
        modal.classList.remove("hidden");
      }
    });
  });
}

/* =========================================================================
   TWITTER/X & YOUTUBE SHORTS EMBEDS (07_Testimonials_Embeds)
========================================================================= */
let twitterScriptPromise = null;

function ensureTwitterWidgetsScript() {
  if (window.twttr && window.twttr.widgets) {
    return Promise.resolve(window.twttr);
  }
  if (twitterScriptPromise) {
    return twitterScriptPromise;
  }

  twitterScriptPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[src*="platform.twitter.com/widgets.js"]');
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.twttr));
      existingScript.addEventListener("error", reject);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    script.charset = "utf-8";
    script.onload = () => resolve(window.twttr);
    script.onerror = () => reject(new Error("Twitter widgets blocked"));
    document.head.appendChild(script);
  });

  return twitterScriptPromise;
}

function buildEmbedFallbackHTML(item, platformLabel) {
  const creatorName = escapeHTML(item.CREATOR_NAME || "Creator Collaboration");
  const desc = escapeHTML(
    item.COLLABORATION_DESCRIPTION ||
      "External embed preview unavailable in this browser environment. Open the original post directly."
  );
  const thumb = resolveImageUrl(item.THUMBNAIL_URL);
  const url = escapeHTML(sanitizeUrl(item.POST_OR_VIDEO_URL, false) || "#");

  return `
    <div class="embed-fallback-box">
      <span class="mono-meta">${escapeHTML(platformLabel)} // DIRECT LINK</span>
      ${thumb ? `<img src="${escapeHTML(thumb)}" alt="${creatorName}" class="embed-fallback-thumb" onerror="this.remove();" />` : ""}
      <strong class="card-title">${creatorName}</strong>
      <p class="card-copy">${desc}</p>
      <a href="${url}" target="_blank" rel="noopener noreferrer" class="pill-btn-secondary">
        VIEW ORIGINAL POST ↗
      </a>
    </div>
  `;
}

function renderTestimonialEmbeds(rows) {
  const grid = document.getElementById("testimonials-embed-grid");
  if (!grid) return;

  const entries = sortByOrder(rows || []).filter(
    (r) => isEnabledFlag(r.ENABLED) && sanitizeUrl(r.POST_OR_VIDEO_URL, false) !== ""
  );

  if (entries.length === 0) {
    grid.innerHTML = `
      <div class="empty-collection-card">
        <span class="proof-empty-badge">REAL EMBEDS // X POSTS &amp; YOUTUBE SHORTS</span>
        <h3 class="card-title">No Social Embeds Configured Yet</h3>
        <p>Add real Twitter/X post URLs or YouTube Shorts links in the <code>07_Testimonials_Embeds</code> tab of your Google Sheet to render live dark-mode posts and vertical Shorts here.</p>
      </div>
    `;
    return;
  }

  let hasXEmbed = false;

  grid.innerHTML = entries
    .map((entry, idx) => {
      const rawType = (entry.EMBED_TYPE || entry.PLATFORM || "").toLowerCase().trim();
      const rawUrl = sanitizeUrl(entry.POST_OR_VIDEO_URL, false);
      const isYouTube =
        rawType.includes("youtube") || rawType.includes("shorts") || /youtu(\.be|be\.com)/i.test(rawUrl);
      const creatorName = escapeHTML(entry.CREATOR_NAME || "");
      const platformBadge = escapeHTML(entry.PLATFORM || (isYouTube ? "YOUTUBE SHORTS" : "X / TWITTER POST"));
      const contextLabel = escapeHTML(entry.DATE_OR_CONTEXT || "");
      const description = escapeHTML(entry.COLLABORATION_DESCRIPTION || "");
      const safeUrl = escapeHTML(rawUrl);

      if (isYouTube) {
        const videoId = extractYouTubeVideoId(rawUrl);
        const mediaContent = videoId
          ? `
            <div class="shorts-player-frame">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${escapeHTML(videoId)}?rel=0"
                title="${creatorName || `YouTube Short ${idx + 1}`}"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen
              ></iframe>
            </div>
          `
          : buildEmbedFallbackHTML(entry, "YOUTUBE SHORTS");

        return `
          <article class="embed-card">
            <div class="embed-card-meta">
              <span class="embed-platform-tag">${platformBadge}</span>
              ${contextLabel ? `<span class="embed-context-tag">${contextLabel}</span>` : ""}
            </div>
            ${mediaContent}
            ${description ? `<p class="card-copy">${description}</p>` : ""}
            <div class="embed-card-footer">
              <span class="mono-meta">${creatorName || "YouTube Shorts"}</span>
              <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="embed-source-link">
                OPEN ON YOUTUBE ↗
              </a>
            </div>
          </article>
        `;
      }

      hasXEmbed = true;
      const twitterStatusUrl = escapeHTML(normalizeXStatusUrl(rawUrl));

      return `
        <article class="embed-card" data-x-embed-index="${idx}">
          <div class="embed-card-meta">
            <span class="embed-platform-tag">${platformBadge}</span>
            ${contextLabel ? `<span class="embed-context-tag">${contextLabel}</span>` : ""}
          </div>

          <div class="x-embed-stage" id="x-stage-${idx}">
            <blockquote class="twitter-tweet" data-theme="dark" data-dnt="true">
              <a href="${twitterStatusUrl}">${creatorName || "View post on X"}</a>
            </blockquote>
          </div>

          ${description ? `<p class="card-copy">${description}</p>` : ""}

          <div class="embed-card-footer">
            <span class="mono-meta">${creatorName || "X / Twitter"}</span>
            <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="embed-source-link">
              OPEN ON X ↗
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  if (hasXEmbed) {
    ensureTwitterWidgetsScript()
      .then((twttr) => {
        if (twttr && twttr.widgets) {
          twttr.widgets.load(grid);
        }
      })
      .catch(() => {
        entries.forEach((entry, idx) => {
          const stage = document.getElementById(`x-stage-${idx}`);
          if (stage) stage.innerHTML = buildEmbedFallbackHTML(entry, "X / TWITTER");
        });
      });

    setTimeout(() => {
      entries.forEach((entry, idx) => {
        const stage = document.getElementById(`x-stage-${idx}`);
        if (stage && !stage.querySelector("iframe")) {
          stage.innerHTML = buildEmbedFallbackHTML(entry, "X / TWITTER");
        }
      });
    }, 4500);
  }
}

/* =========================================================================
   CREATOR & CHANNEL NETWORK (08_Creator_Network — GROUPS MULTI-CHANNEL PROFILES)
========================================================================= */
function renderCreatorNetwork(rows) {
  const grid = document.getElementById("creator-network-grid");
  const footerRow = document.getElementById("footer-network-row");
  const footerLinks = document.getElementById("footer-network-links");

  const enabledRows = sortByOrder(rows || []).filter(
    (r) => isEnabledFlag(r.ENABLED) && (r.CREATOR_NAME || "").trim() !== ""
  );

  // Group multiple channels under the same CREATOR_ID (or normalized CREATOR_NAME)
  const groupedCreators = [];
  const groupMap = new Map();

  enabledRows.forEach((row) => {
    const groupKey = (row.CREATOR_ID || row.CREATOR_NAME || "").trim().toLowerCase();
    if (!groupMap.has(groupKey)) {
      const profile = {
        creatorId: row.CREATOR_ID || "",
        name: row.CREATOR_NAME.trim(),
        avatarUrl: resolveImageUrl(row.PROFILE_IMAGE_URL),
        description: (row.COLLABORATION_DESCRIPTION || "").trim(),
        category: (row.COLLABORATION_CATEGORY || "").trim(),
        channels: []
      };
      groupMap.set(groupKey, profile);
      groupedCreators.push(profile);
    }

    const existing = groupMap.get(groupKey);
    if (!existing.avatarUrl && row.PROFILE_IMAGE_URL) {
      existing.avatarUrl = resolveImageUrl(row.PROFILE_IMAGE_URL);
    }
    if (!existing.description && row.COLLABORATION_DESCRIPTION) {
      existing.description = row.COLLABORATION_DESCRIPTION.trim();
    }
    if (!existing.category && row.COLLABORATION_CATEGORY) {
      existing.category = row.COLLABORATION_CATEGORY.trim();
    }

    const channelUrl = sanitizeUrl(row.CHANNEL_URL, false);
    if (channelUrl) {
      existing.channels.push({
        platform: (row.PLATFORM || "Channel").trim(),
        handle: (row.HANDLE || "").trim(),
        url: channelUrl
      });
    }
  });

  if (grid) {
    if (groupedCreators.length === 0) {
      grid.innerHTML = `
        <div class="empty-collection-card">
          <span class="proof-empty-badge">CREATOR &amp; CHANNEL DIRECTORY</span>
          <h3 class="card-title">No External Creator Channels Configured Yet</h3>
          <p>Add VTubers, creators, and channels in the <code>08_Creator_Network</code> tab of your Google Sheet to display grouped creator profiles here and in the footer.</p>
        </div>
      `;
    } else {
      grid.innerHTML = groupedCreators
        .map((creator, idx) => {
          const name = escapeHTML(creator.name);
          const initials = escapeHTML(getInitials(creator.name, idx));
          const category = escapeHTML(creator.category);
          const desc = escapeHTML(creator.description);
          const primaryHandle = creator.channels[0] ? escapeHTML(creator.channels[0].handle) : "";

          const platformBadgesHTML = creator.channels
            .map((ch) => `<span class="network-platform-pill">${escapeHTML(ch.platform)}</span>`)
            .join("");

          const channelLinksHTML = creator.channels
            .map(
              (ch) => `
              <a href="${escapeHTML(ch.url)}" target="_blank" rel="noopener noreferrer" class="creator-visit-link">
                ${escapeHTML(ch.platform).toUpperCase()} ↗
              </a>
            `
            )
            .join("");

          return `
            <article class="creator-node-card">
              <div>
                <div class="creator-node-top">
                  <div class="creator-avatar-box">
                    ${
                      creator.avatarUrl
                        ? `<img src="${escapeHTML(creator.avatarUrl)}" alt="${name}" onerror="this.remove();" />`
                        : `<span>${initials}</span>`
                    }
                  </div>
                  <div class="creator-node-info">
                    <h3 class="creator-node-name">${name}</h3>
                    ${primaryHandle ? `<span class="creator-node-handle">${primaryHandle}</span>` : ""}
                    <div class="creator-node-badges">
                      ${platformBadgesHTML}
                      ${category ? `<span class="network-role-pill">${category}</span>` : ""}
                    </div>
                  </div>
                </div>
                ${desc ? `<p class="card-copy" style="margin-top: 14px;">${desc}</p>` : ""}
              </div>

              <div class="creator-node-footer">
                <span class="mono-meta">${creator.channels.length} ${creator.channels.length === 1 ? "CHANNEL" : "CHANNELS"}</span>
                <div class="creator-channel-links">${channelLinksHTML}</div>
              </div>
            </article>
          `;
        })
        .join("");
    }
  }

  // Footer Creator Network Chips
  if (footerRow && footerLinks) {
    if (groupedCreators.length > 0) {
      footerLinks.innerHTML = groupedCreators
        .map((creator) => {
          const primary = creator.channels[0];
          if (!primary) return "";
          const platformLabel =
            creator.channels.length > 1
              ? `${creator.channels.length} channels`
              : primary.platform;
          return `
            <a href="${escapeHTML(primary.url)}" target="_blank" rel="noopener noreferrer" class="footer-creator-chip">
              ${escapeHTML(creator.name)} (${escapeHTML(platformLabel)}) ↗
            </a>
          `;
        })
        .join("");
      footerRow.classList.remove("hidden");
    } else {
      footerRow.classList.add("hidden");
    }
  }
}

function renderProcessSteps(rows) {
  const grid = document.getElementById("short-workflow-grid");
  if (!grid) return;

  const items = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  grid.innerHTML = items
    .map((step, idx) => {
      const rawNum = (step.STEP_NUMBER || `0${idx + 1}`).trim();
      const numLabel = rawNum.length === 1 ? `0${rawNum}` : rawNum;
      const heading = escapeHTML(step.HEADING || "");
      const desc = escapeHTML(step.DESCRIPTION || "");
      const hasNext = idx < items.length - 1;

      return `
        <article class="process-step-card">
          <div class="process-step-top">
            <span class="process-number">${escapeHTML(numLabel)}</span>
            ${hasNext ? '<span class="process-connector" aria-hidden="true"></span>' : ""}
          </div>
          <h3 class="card-title">${heading}</h3>
          <p class="card-copy">${desc}</p>
        </article>
      `;
    })
    .join("");
}

/* =========================================================================
   FAQ ACCORDION & DYNAMIC CATEGORY TABS (10_FAQ)
========================================================================= */
function renderFAQSection(rows) {
  currentFaqRows = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  const tabsContainer = document.getElementById("faq-tabs");
  if (tabsContainer) {
    const categories = [];
    currentFaqRows.forEach((item) => {
      const cat = (item.CATEGORY || item.Category || "").trim();
      if (cat && !categories.some((c) => c.toLowerCase() === cat.toLowerCase())) {
        categories.push(cat);
      }
    });

    if (
      activeFaqFilter !== "All" &&
      !categories.some((c) => c.toLowerCase() === activeFaqFilter.toLowerCase())
    ) {
      activeFaqFilter = "All";
    }

    const tabButtons = [
      { key: "All", label: "ALL QUESTIONS" },
      ...categories.map((cat) => ({
        key: cat,
        label:
          cat.toLowerCase() === "partnership"
            ? "PARTNERSHIPS & EDITING"
            : cat.toLowerCase() === "vtuber"
            ? "VTUBER & LORE"
            : cat.toUpperCase()
      }))
    ];

    tabsContainer.innerHTML = tabButtons
      .map((tab) => {
        const isActive = tab.key.toLowerCase() === activeFaqFilter.toLowerCase();
        return `
          <button
            type="button"
            class="pill-tab ${isActive ? "active" : ""}"
            role="tab"
            aria-selected="${isActive ? "true" : "false"}"
            data-faq-tab="${escapeHTML(tab.key)}"
          >
            ${escapeHTML(tab.label)}
          </button>
        `;
      })
      .join("");

    tabsContainer.querySelectorAll(".pill-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFaqFilter = btn.getAttribute("data-faq-tab") || "All";
        renderFAQSection(currentFaqRows);
      });
    });
  }

  const listContainer = document.getElementById("faq-list");
  if (!listContainer) return;

  const filtered =
    activeFaqFilter.toLowerCase() === "all"
      ? currentFaqRows
      : currentFaqRows.filter(
          (item) => (item.CATEGORY || item.Category || "").trim().toLowerCase() === activeFaqFilter.toLowerCase()
        );

  listContainer.innerHTML = filtered
    .map(
      (item, index) => `
      <div class="faq-item">
        <button type="button" class="faq-question" aria-expanded="${index === 0 ? "true" : "false"}">
          <span>${escapeHTML(item.QUESTION || item.Question || "")}</span>
          <span class="faq-circle-toggle">${index === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-answer ${index === 0 ? "" : "hidden"}">
          <p>${escapeHTML(item.ANSWER || item.Answer || "")}</p>
        </div>
      </div>
    `
    )
    .join("");

  listContainer.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-circle-toggle");
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      btn.setAttribute("aria-expanded", String(!isExpanded));
      answer.classList.toggle("hidden", isExpanded);
      icon.textContent = isExpanded ? "+" : "−";
    });
  });
}

/* =========================================================================
   CONTACT INFORMATION & COLLABORATION BRIEF (11_Contact_Info)
========================================================================= */
function renderContactSection(rows) {
  const allRows = rows || [];
  const settings = {};
  allRows
    .filter((r) => (r.ROW_TYPE || "").toLowerCase() === "setting")
    .forEach((r) => {
      const key = (r.ENTRY_KEY || "").trim();
      if (!key) return;
      settings[key] = isEnabledFlag(r.ENABLED) ? (r.CONTACT_VALUE || "").trim() : "";
    });

  const responseEl = document.getElementById("contact-response-time");
  const headingEl = document.getElementById("contact-heading");
  const descEl = document.getElementById("contact-desc");
  const badge1El = document.getElementById("contact-badge-1");
  const badge2El = document.getElementById("contact-badge-2");
  const checklistTitleEl = document.getElementById("brief-checklist-title");
  const copyTemplateBtn = document.getElementById("copy-template-btn");
  const secondaryCta = document.getElementById("contact-secondary-cta");

  if (responseEl && settings.response_time) responseEl.textContent = settings.response_time;
  if (headingEl && settings.contact_heading) headingEl.textContent = settings.contact_heading;
  if (descEl && settings.contact_description) descEl.textContent = settings.contact_description;
  if (badge1El) {
    badge1El.textContent = settings.track_badge_1 || "";
    badge1El.classList.toggle("hidden", !settings.track_badge_1);
  }
  if (badge2El) {
    badge2El.textContent = settings.track_badge_2 || "";
    badge2El.classList.toggle("hidden", !settings.track_badge_2);
  }
  if (checklistTitleEl && settings.brief_checklist_title) {
    checklistTitleEl.textContent = settings.brief_checklist_title;
  }
  if (copyTemplateBtn && settings.primary_cta_label) {
    copyTemplateBtn.textContent = settings.primary_cta_label;
  }

  if (secondaryCta) {
    const secLabel = settings.secondary_cta_label || "";
    const secUrl = sanitizeUrl(settings.secondary_cta_url, true);
    if (secLabel && secUrl) {
      secondaryCta.textContent = secLabel;
      secondaryCta.setAttribute("href", secUrl);
      secondaryCta.classList.remove("hidden");
    } else {
      secondaryCta.classList.add("hidden");
    }
  }

  // Brief checklist items
  const intakeList = document.getElementById("intake-list");
  const briefItems = [
    settings.brief_item_1,
    settings.brief_item_2,
    settings.brief_item_3,
    settings.brief_item_4
  ].filter(Boolean);

  if (intakeList && briefItems.length > 0) {
    intakeList.innerHTML = briefItems.map((item) => `<li>${escapeHTML(item)}</li>`).join("");
  }

  const introLine =
    settings.brief_template_intro ||
    "Hi OyaLifin! I'd love to discuss a short-form editing collaboration / commission:";
  currentBriefTemplateText = `${introLine}\n\n${briefItems.map((i) => `- ${i}`).join("\n")}`;

  // Contact channel rows
  const methodsList = document.getElementById("contact-methods-list");
  if (!methodsList) return;

  const channels = sortByOrder(
    allRows.filter((r) => (r.ROW_TYPE || "").toLowerCase() === "channel" && isEnabledFlag(r.ENABLED))
  );

  methodsList.innerHTML = channels
    .map((ch) => {
      const platform = escapeHTML(ch.PLATFORM_OR_LABEL || "");
      const displayName = escapeHTML(ch.DISPLAY_NAME || ch.HANDLE || ch.CONTACT_VALUE || "");
      const btnLabel = escapeHTML(ch.BUTTON_LABEL || "OPEN ↗");
      const copyEnabled = isEnabledFlag(ch.COPY_ENABLED);
      const copyValue = escapeHTML(ch.CONTACT_VALUE || ch.HANDLE || ch.DISPLAY_NAME || "");
      const contactUrl = sanitizeUrl(ch.CONTACT_URL, true);

      let actionHTML = "";
      if (copyEnabled) {
        actionHTML = `<button type="button" class="pill-link copy-btn" data-copy-value="${copyValue}">${btnLabel}</button>`;
      } else if (contactUrl) {
        const isExternal = /^https?:\/\//i.test(contactUrl);
        const attrs = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
        actionHTML = `<a href="${escapeHTML(contactUrl)}" ${attrs} class="pill-link">${btnLabel}</a>`;
      } else {
        actionHTML = `<span class="pill-link">${btnLabel}</span>`;
      }

      return `
        <div class="contact-row">
          <div>
            <span class="contact-platform">${platform}</span>
            <strong class="contact-handle">${displayName}</strong>
          </div>
          ${actionHTML}
        </div>
      `;
    })
    .join("");

  methodsList.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const textToCopy = btn.getAttribute("data-copy-value") || "";
      if (!textToCopy) return;
      await navigator.clipboard.writeText(textToCopy);
      const originalLabel = btn.textContent;
      btn.textContent = "COPIED";
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1800);
    });
  });
}

function renderTOS(rows) {
  const grid = document.getElementById("tos-grid");
  if (!grid) return;

  const clauses = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  grid.innerHTML = clauses
    .map((clause, idx) => {
      const rawNum = (clause.CLAUSE_NUMBER || `0${idx + 1}`).trim();
      const numLabel = rawNum.length === 1 ? `0${rawNum}` : rawNum;
      const heading = escapeHTML(clause.HEADING || "");
      const desc = escapeHTML(clause.FULL_DESCRIPTION || "");

      return `
        <article class="tos-clause">
          <div class="tos-clause-head">
            <span class="tos-num">${escapeHTML(numLabel)}</span>
            <h3 class="card-title">${heading}</h3>
          </div>
          <p class="card-copy">${desc}</p>
        </article>
      `;
    })
    .join("");
}

function renderNavigationAndFooter(rows, hiddenSections) {
  const allItems = sortByOrder(rows || []).filter((r) => isEnabledFlag(r.ENABLED));

  const formatDest = (rawDest) => {
    const dest = (rawDest || "").trim();
    if (!dest) return "#identity";
    if (/^(https?:\/\/|mailto:|#)/i.test(dest)) {
      return sanitizeUrl(dest, true) || "#identity";
    }
    return `#${dest.replace(/^#/, "")}`;
  };

  // 1. Top Navigation
  const topNav = document.getElementById("nav-links");
  if (topNav) {
    const topItems = allItems.filter((r) => (r.LOCATION || "").toLowerCase() === "top_nav");
    topNav.innerHTML = topItems
      .filter((item) => {
        const cleanSection = (item.DESTINATION_ID_OR_URL || "").replace(/^#/, "").trim();
        return !hiddenSections.has(cleanSection);
      })
      .map((item) => {
        const href = formatDest(item.DESTINATION_ID_OR_URL);
        const sectionAttr = href.startsWith("#") ? `data-section="${escapeHTML(href.slice(1))}"` : "";
        const targetAttr = isEnabledFlag(item.OPEN_NEW_TAB) ? `target="_blank" rel="noopener noreferrer"` : "";
        return `<a href="${escapeHTML(href)}" class="nav-link" ${sectionAttr} ${targetAttr}>${escapeHTML(item.LABEL || "")}</a>`;
      })
      .join("");

    topNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        topNav.classList.remove("open");
        document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Footer Navigation
  const footerNav = document.getElementById("footer-nav");
  if (footerNav) {
    const fNavItems = allItems.filter((r) => (r.LOCATION || "").toLowerCase() === "footer_nav");
    footerNav.innerHTML = fNavItems
      .filter((item) => {
        const cleanSection = (item.DESTINATION_ID_OR_URL || "").replace(/^#/, "").trim();
        return !hiddenSections.has(cleanSection);
      })
      .map((item) => {
        const href = formatDest(item.DESTINATION_ID_OR_URL);
        const targetAttr = isEnabledFlag(item.OPEN_NEW_TAB) ? `target="_blank" rel="noopener noreferrer"` : "";
        return `<a href="${escapeHTML(href)}" ${targetAttr}>${escapeHTML(item.LABEL || "")}</a>`;
      })
      .join("");
  }

  // 3. Footer Social Links
  const footerSocials = document.getElementById("footer-socials");
  if (footerSocials) {
    const fSocItems = allItems.filter((r) => (r.LOCATION || "").toLowerCase() === "footer_social");
    footerSocials.innerHTML = fSocItems
      .map((item) => {
        const href = formatDest(item.DESTINATION_ID_OR_URL);
        const isExternal = /^https?:\/\//i.test(href) || isEnabledFlag(item.OPEN_NEW_TAB);
        const targetAttr = isExternal ? `target="_blank" rel="noopener noreferrer"` : "";
        return `<a href="${escapeHTML(href)}" ${targetAttr}>${escapeHTML(item.LABEL || "")}</a>`;
      })
      .join("");
  }
}

function applyCompleteCMSState(cmsState) {
  applyThemeSettings(cmsState.theme);
  const { globalMap, hiddenSections } = applyGlobalSettings(cmsState.global);
  applyBrandAssetsAndOverlays(cmsState.brandAssets, globalMap);
  applyHeroIdentity(cmsState.hero, globalMap);
  renderSelectedWork(cmsState.selectedWork);
  renderCapabilities(cmsState.capabilities);
  renderAnalyticsProof(cmsState.analytics);
  renderTestimonialEmbeds(cmsState.embeds);
  renderCreatorNetwork(cmsState.network);
  renderProcessSteps(cmsState.process);
  renderFAQSection(cmsState.faq);
  renderContactSection(cmsState.contact);
  renderTOS(cmsState.tos);
  renderNavigationAndFooter(cmsState.navFooter, hiddenSections);
}

/* =========================================================================
   SHOWREEL VIDEO PREVIEW MODAL
========================================================================= */
function bindVideoTriggers() {
  const modal = document.getElementById("video-modal");
  const stage = document.getElementById("video-modal-stage");
  const titleEl = document.getElementById("video-modal-title");
  const platformEl = document.getElementById("video-modal-platform");
  const descEl = document.getElementById("video-modal-desc");

  document.querySelectorAll(".reel-viewport-btn, .work-media-trigger").forEach((trigger) => {
    trigger.onclick = () => {
      const title = trigger.getAttribute("data-video-title") || "Featured Edit";
      const platform = trigger.getAttribute("data-video-platform") || "YouTube Shorts";
      const desc = trigger.getAttribute("data-video-desc") || "";
      const rawUrl = (trigger.getAttribute("data-video-url") || "").trim();

      titleEl.textContent = title;
      platformEl.textContent = platform;
      descEl.textContent = desc;

      if (rawUrl) {
        if (/\.mp4($|\?)/i.test(rawUrl)) {
          stage.innerHTML = `<video src="${escapeHTML(rawUrl)}" controls autoplay playsinline></video>`;
        } else {
          const videoId = extractYouTubeVideoId(rawUrl);
          const embedSrc = videoId
            ? `https://www.youtube-nocookie.com/embed/${escapeHTML(videoId)}?autoplay=1&rel=0`
            : escapeHTML(rawUrl);
          stage.innerHTML = `<iframe src="${embedSrc}" title="${escapeHTML(title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
        }
      } else {
        stage.innerHTML = `
          <div class="video-fallback-preview">
            <span class="platform-pill">SHOWREEL PREVIEW READY</span>
            <p>Paste a YouTube Shorts, YouTube, or MP4 URL for <strong>${escapeHTML(title)}</strong> in your Google Sheet to play the 9:16 edit directly inside this modal—or watch live releases on @BajiruClips.</p>
            <a href="https://youtube.com/@BajiruClips" target="_blank" rel="noopener noreferrer" class="pill-btn-secondary">
              WATCH ON @BAJIRUCLIPS ↗
            </a>
          </div>
        `;
      }

      modal.classList.remove("hidden");
    };
  });
}

/* =========================================================================
   NEAR-REAL-TIME GOOGLE SHEETS SYNCHRONIZATION ENGINE
========================================================================= */
function formatSyncTime(dateObj) {
  return dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function updateSyncIndicator(statusText, isLive = false) {
  const statusEl = document.getElementById("sheet-sync-status");
  if (!statusEl) return;
  statusEl.textContent = statusText;
  statusEl.classList.toggle("sage-text", isLive);
}

function readCachedSnapshot(sheetId) {
  try {
    const raw = localStorage.getItem(CMS_CONFIG.CACHE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.sheetId === sheetId && parsed.data) {
      return parsed.data;
    }
  } catch {
    return null;
  }
  return null;
}

function writeCachedSnapshot(sheetId, data) {
  try {
    localStorage.setItem(
      CMS_CONFIG.CACHE_STORAGE_KEY,
      JSON.stringify({ sheetId, savedAt: Date.now(), data })
    );
  } catch {
    // Ignore storage quota restrictions
  }
}

async function synchronizeFromGoogleSheets(reason = "initial") {
  const sheetId = extractSpreadsheetId("https://docs.google.com/spreadsheets/d/1ALjNGSXUR0ywTH3eDzfV9xnyJuG6Q4PwKds0ULzdZdk/edit?usp=sharing");

  if (!sheetId) {
    updateSyncIndicator("CMS: LOCAL DEFAULTS (NO SHEET ID SET)", false);
    return;
  }

  if (isSyncing) return;
  isSyncing = true;

  if (reason === "manual") {
    updateSyncIndicator("SYNCING GOOGLE SHEETS...", false);
  }

  try {
    const T = CMS_CONFIG.TABS;
    const [
      globalRows,
      heroRows,
      brandOverlayRows,
      workRows,
      capabilityRows,
      analyticsRows,
      embedRows,
      networkRows,
      processRows,
      faqRows,
      contactRows,
      tosRows,
      navFooterRows,
      themeRows
    ] = await Promise.all([
      fetchSheetTab(sheetId, T.GLOBAL),
      fetchSheetTab(sheetId, T.HERO),
      fetchSheetTab(sheetId, T.BRAND_OVERLAYS),
      fetchSheetTab(sheetId, T.WORK),
      fetchSheetTab(sheetId, T.CAPABILITIES),
      fetchSheetTab(sheetId, T.ANALYTICS),
      fetchSheetTab(sheetId, T.EMBEDS),
      fetchSheetTab(sheetId, T.NETWORK),
      fetchSheetTab(sheetId, T.PROCESS),
      fetchSheetTab(sheetId, T.FAQ),
      fetchSheetTab(sheetId, T.CONTACT),
      fetchSheetTab(sheetId, T.TOS),
      fetchSheetTab(sheetId, T.NAV_FOOTER),
      fetchSheetTab(sheetId, T.THEME)
    ]);

    const nextCMSState = {
      global: rowsToKeyValueMap(globalRows, "SETTING_KEY", "VALUE"),
      hero: rowsToKeyValueMap(heroRows, "FIELD_KEY", "VALUE"),
      brandAssets: brandOverlayRows,
      selectedWork: workRows,
      capabilities: capabilityRows,
      analytics: analyticsRows,
      embeds: embedRows,
      network: networkRows,
      process: processRows,
      faq: faqRows,
      contact: contactRows,
      tos: tosRows,
      navFooter: navFooterRows,
      theme: themeRows
    };

    const nextFingerprint = JSON.stringify(nextCMSState);
    lastSyncTimestamp = Date.now();
    writeCachedSnapshot(sheetId, nextCMSState);

    // Only re-render DOM if spreadsheet data actually changed (prevents video/embed flicker)
    if (nextFingerprint !== lastDataFingerprint) {
      lastDataFingerprint = nextFingerprint;
      applyCompleteCMSState(nextCMSState);
    }

    updateSyncIndicator(`CMS LIVE SYNCED • ${formatSyncTime(new Date(lastSyncTimestamp))}`, true);
  } catch (err) {
    console.warn("Google Sheets sync fallback active:", err);
    const cached = readCachedSnapshot(sheetId);
    if (cached && !lastDataFingerprint) {
      lastDataFingerprint = JSON.stringify(cached);
      applyCompleteCMSState(cached);
      updateSyncIndicator("CMS CACHED SNAPSHOT (OFFLINE FALLBACK)", false);
    } else if (lastDataFingerprint) {
      updateSyncIndicator(
        `CMS RETAINED LAST SYNC • ${formatSyncTime(new Date(lastSyncTimestamp || Date.now()))}`,
        false
      );
    } else {
      updateSyncIndicator("CMS USING DEFAULT CONTENT (CHECK SHEET SHARING)", false);
    }
  } finally {
    isSyncing = false;
  }
}

function setupInteractiveUI() {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Active Section Scroll-Spy
  const sections = document.querySelectorAll(".canvas-band");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          document.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));

  // 3. Collaboration Brief Template Copy
  const copyTemplateBtn = document.getElementById("copy-template-btn");
  if (copyTemplateBtn) {
    copyTemplateBtn.addEventListener("click", async () => {
      if (!currentBriefTemplateText) return;
      await navigator.clipboard.writeText(currentBriefTemplateText);
      const originalLabel = copyTemplateBtn.textContent;
      copyTemplateBtn.textContent = "COLLABORATION BRIEF COPIED";
      setTimeout(() => {
        copyTemplateBtn.textContent = originalLabel;
      }, 2000);
    });
  }

  // 4. Video Modal Close Handlers
  const videoModal = document.getElementById("video-modal");
  const videoStage = document.getElementById("video-modal-stage");
  const closeVideoModal = () => {
    if (!videoModal) return;
    videoModal.classList.add("hidden");
    if (videoStage) videoStage.innerHTML = "";
  };
  document.getElementById("video-modal-close")?.addEventListener("click", closeVideoModal);
  document.getElementById("video-modal-btn")?.addEventListener("click", closeVideoModal);
  document.getElementById("video-modal-cta")?.addEventListener("click", closeVideoModal);

  // 5. Metric Evidence Lightbox Close Handlers
  const proofModal = document.getElementById("proof-modal");
  const closeProofModal = () => proofModal && proofModal.classList.add("hidden");
  document.getElementById("proof-modal-close")?.addEventListener("click", closeProofModal);
  document.getElementById("proof-modal-btn")?.addEventListener("click", closeProofModal);

  // 6. Keyboard Shortcuts (Escape closes modals; Alt + R triggers manual CMS sync)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeVideoModal();
      closeProofModal();
    } else if (e.altKey && e.key.toLowerCase() === "r") {
      e.preventDefault();
      synchronizeFromGoogleSheets("manual");
    }
  });

  // 7. Manual Sync Button in Footer
  document.getElementById("manual-sync-btn")?.addEventListener("click", () => {
    synchronizeFromGoogleSheets("manual");
  });

  // 8. Automatic 60-Second Polling + Tab Visibility Return Refresh
  syncTimerId = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      synchronizeFromGoogleSheets("interval");
    }
  }, CMS_CONFIG.SYNC_INTERVAL_MS);

  document.addEventListener("visibilitychange", () => {
    if (
      document.visibilityState === "visible" &&
      Date.now() - lastSyncTimestamp >= CMS_CONFIG.FOCUS_MIN_GAP_MS
    ) {
      synchronizeFromGoogleSheets("visibility");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Hydrate immediately from cached snapshot or built-in defaults so the page is never blank
  const sheetId = extractSpreadsheetId(CMS_CONFIG.GOOGLE_SHEET_URL);
  const cached = sheetId ? readCachedSnapshot(sheetId) : null;
  const initialState = cached || DEFAULT_CMS_DATA;

  lastDataFingerprint = JSON.stringify(initialState);
  applyCompleteCMSState(initialState);
  setupInteractiveUI();

  // Fetch live updates from Google Sheets immediately on load
  synchronizeFromGoogleSheets("initial");
});