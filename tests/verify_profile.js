const fs = require("fs");

const HERO_BANNER = "assets/hero-ascii.svg";

const REMOVED_LEGACY_SVGS = [
  "assets/hero.svg",
  "assets/activity_card.svg",
  "assets/divider_grunge.svg",
  "assets/card_portfolio.svg",
  "assets/card_linkedin.svg",
  "assets/card_email.svg",
  "header.svg",
  "footer.svg",
  "divider.svg",
  "card_portfolio.svg",
  "card_linkedin.svg",
  "card_email.svg",
];

const REQUIRED_SNIPPETS = [
  HERO_BANNER,
  "SECTOR 01 // Hacks & Wins",
  "SECTOR 02 // Projects",
  "SECTOR 03 // Tech Stack",
  "https://skillicons.dev/icons?i=go,rust,ts,python,js,solidity,react&theme=dark",
  "https://skillicons.dev/icons?i=nextjs,tailwind,vite,nodejs,fastapi,postgres,redis&theme=dark",
  "https://skillicons.dev/icons?i=docker,linux,githubactions,git,github,vercel,vscode&theme=dark",
  "CHECKERED FINISH // Contact Me",
  "https://github.com/Team-Managed/AirLink",
  "https://github.com/tyraakj/torrentia",
  "https://github.com/Team-Managed/fheENV",
  "https://github.com/Team-Managed/MelodyPay",
  "https://github.com/tyraakj/Vaulted",
  "https://github.com/tyraakj/Caliper",
  "[IN PROGRESS]",
  "ugdvt36h2M0",
  "Mmmnd_X7pFs",
  "https://tyrakj.vercel.app",
  "https://tyrakj.vercel.app/?view=agent",
  "https://linkedin.com/in/tyraakj",
  "https://x.com/tyraaakj",
  "mailto:tyra191712@gmail.com",
  "HTTP 200 OK // <EOF>",
];

function testHeroBannerSvg() {
  if (!fs.existsSync(HERO_BANNER)) {
    throw new Error(`Missing hero banner SVG: ${HERO_BANNER}`);
  }
  const svg = fs.readFileSync(HERO_BANNER, "utf8").trim();
  if (!svg.startsWith("<svg") || !svg.endsWith("</svg>")) {
    throw new Error(`Invalid SVG root in ${HERO_BANNER}`);
  }
  const vbMatch = svg.match(/viewBox\s*=\s*["']([^"']+)["']/i);
  if (!vbMatch) {
    throw new Error(`Missing viewBox in ${HERO_BANNER}`);
  }
  const parts = vbMatch[1].trim().split(/\s+/).map(Number);
  if (parts.length !== 4 || parts[2] !== 900 || parts[3] !== 380) {
    throw new Error(`Unexpected viewBox in ${HERO_BANNER}: ${vbMatch[1]}`);
  }
  if (!svg.includes("<animateMotion") || !svg.includes("asciiShimmer") || !svg.includes("tileIgnite")) {
    throw new Error(`Missing expected car/wave/tile animations in ${HERO_BANNER}`);
  }
}

function testLegacySvgsRemoved() {
  for (const relPath of REMOVED_LEGACY_SVGS) {
    if (fs.existsSync(relPath)) {
      throw new Error(`Legacy SVG should have been removed: ${relPath}`);
    }
  }
}

function testReadmeSyncedToPortfolio() {
  if (!fs.existsSync("README.md")) {
    throw new Error("README.md is missing");
  }
  const readme = fs.readFileSync("README.md", "utf8");

  for (const legacyRef of REMOVED_LEGACY_SVGS) {
    if (readme.includes(legacyRef)) {
      throw new Error(`Legacy SVG reference still in README.md: ${legacyRef}`);
    }
  }

  if (readme.includes("Astryx.ai") || readme.includes("GarunaCDX") || readme.includes("Zeu at riidl")) {
    throw new Error("Experience entries should not be present in README.md");
  }

  for (const snippet of REQUIRED_SNIPPETS) {
    if (!readme.includes(snippet)) {
      throw new Error(`Missing required synced content in README.md: ${snippet}`);
    }
  }

  if (readme.indexOf("SECTOR 01 // Hacks & Wins") > readme.indexOf("SECTOR 02 // Projects")) {
    throw new Error("Expected Hacks & Wins to appear before Projects");
  }
}

try {
  testHeroBannerSvg();
  testLegacySvgsRemoved();
  testReadmeSyncedToPortfolio();
  console.log("All profile verification tests passed!");
} catch (err) {
  console.error("VERIFICATION FAILED:", err.message);
  process.exit(1);
}
