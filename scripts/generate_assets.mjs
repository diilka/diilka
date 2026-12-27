#!/usr/bin/env node
/**
 * Deterministic Liquid Glass SVG asset compiler for diilka/diilka.
 * Zero external runtime dependencies; fetches live GitHub contributions via GraphQL when GH_TOKEN is set.
 */

import fs from 'node:fs';
import path from 'node:path';

const USERNAME = process.env.GITHUB_REPOSITORY_OWNER || 'diilka';
const TOKEN = process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '';
const ASSETS_DIR = path.resolve(process.cwd(), 'assets');

fs.mkdirSync(ASSETS_DIR, { recursive: true });

async function fetchContributions(username, token) {
  if (!token) return null;
  const query = `
    query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'diilka-profile-generator',
      },
      body: JSON.stringify({ query, variables: { login: username } }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data?.user?.contributionsCollection?.contributionCalendar || null;
  } catch {
    return null;
  }
}

function writeAsset(filename, content) {
  const outPath = path.join(ASSETS_DIR, filename);
  fs.writeFileSync(outPath, content.trim() + '\n', 'utf8');
  console.log(`Generated ${filename} (${Buffer.byteLength(content, 'utf8')} bytes)`);
}

function buildHeroSvg() {
  return `<svg viewBox="0 0 900 200" width="900" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DIILKA — Senior Threat Intelligence Specialist &amp; Autonomous AI Tooling">
  <defs>
    <linearGradient id="heroBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d14"/>
      <stop offset="50%" stop-color="#0e1522"/>
      <stop offset="100%" stop-color="#09131e"/>
    </linearGradient>
    <linearGradient id="glassBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.24"/>
      <stop offset="45%" stop-color="#38bdf8" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="wordmark" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="55%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#34d399"/>
    </linearGradient>
    <linearGradient id="waveCyan" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
      <stop offset="40%" stop-color="#38bdf8" stop-opacity="0.65"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="waveIndigo" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0"/>
      <stop offset="50%" stop-color="#818cf8" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.6"/>
    </linearGradient>
    <pattern id="cyberGrid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1e293b" stroke-width="0.6"/>
    </pattern>
    <clipPath id="heroClip">
      <rect width="900" height="200" rx="16"/>
    </clipPath>
  </defs>

  <style>
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
    .sans { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>

  <g clip-path="url(#heroClip)">
    <rect width="900" height="200" fill="url(#heroBg)"/>
    <rect width="900" height="200" fill="url(#cyberGrid)" opacity="0.5"/>

    <!-- Aurora glows -->
    <ellipse cx="180" cy="30" rx="220" ry="90" fill="#38bdf8" opacity="0.08"/>
    <ellipse cx="760" cy="120" rx="180" ry="100" fill="#34d399" opacity="0.07"/>

    <!-- Liquid Glass specular layer -->
    <rect x="1" y="1" width="898" height="198" rx="15" fill="#ffffff" fill-opacity="0.02"/>

    <!-- Telemetry sine waves -->
    <path d="M 480 175 C 540 120, 600 190, 670 135 C 740 80, 810 170, 895 110" fill="none" stroke="url(#waveIndigo)" stroke-width="1.5"/>
    <path d="M 460 185 C 530 155, 610 110, 690 150 C 770 190, 830 115, 898 145" fill="none" stroke="url(#waveCyan)" stroke-width="1.8"/>

    <!-- Radar on the right -->
    <g transform="translate(788, 96)">
      <circle r="84" fill="#38bdf8" opacity="0.04">
        <animate attributeName="r" values="78;92;78" dur="5s" repeatCount="indefinite"/>
      </circle>
      <circle r="68" fill="none" stroke="#38bdf8" stroke-width="0.8" stroke-opacity="0.22"/>
      <circle r="48" fill="none" stroke="#34d399" stroke-width="1" stroke-dasharray="6 6" stroke-opacity="0.45">
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="18s" repeatCount="indefinite"/>
      </circle>
      <circle r="28" fill="none" stroke="#818cf8" stroke-width="1" stroke-dasharray="3 5" stroke-opacity="0.45">
        <animateTransform attributeName="transform" type="rotate" from="360 0 0" to="0 0 0" dur="12s" repeatCount="indefinite"/>
      </circle>
      <line x1="0" y1="0" x2="48" y2="-48" stroke="#34d399" stroke-width="1.4" stroke-opacity="0.7">
        <animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="6s" repeatCount="indefinite"/>
      </line>
      <circle cx="24" cy="-22" r="3" fill="#34d399">
        <animate attributeName="opacity" values="1;0.2;1" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="-30" cy="18" r="2.5" fill="#38bdf8">
        <animate attributeName="opacity" values="0.2;1;0.2" dur="2.8s" repeatCount="indefinite"/>
      </circle>
      <circle cx="0" cy="0" r="3.5" fill="#f8fafc"/>
    </g>

    <!-- Status line -->
    <circle cx="42" cy="40" r="4.5" fill="#34d399">
      <animate attributeName="opacity" values="1;0.35;1" dur="2s" repeatCount="indefinite"/>
    </circle>
    <text x="56" y="44" fill="#94a3b8" class="mono" font-size="12" letter-spacing="1.8">ONLINE // THREAT INTEL × AI SYSTEMS</text>

    <!-- Wordmark & Positioning -->
    <text x="38" y="104" fill="url(#wordmark)" class="sans" font-size="48" font-weight="800" letter-spacing="-1">DIILKA</text>
    <text x="40" y="136" fill="#f1f5f9" class="sans" font-size="16" font-weight="500">Senior Threat Intelligence Specialist · Building Autonomous AI Workbenches</text>
    <text x="40" y="164" fill="#6ee7b7" class="mono" font-size="12.5">Threat Intelligence  ·  OSINT &amp; DDoS Telemetry  ·  Autonomous AI Tooling</text>

    <rect x="0.75" y="0.75" width="898.5" height="198.5" rx="15.25" fill="none" stroke="url(#glassBorder)" stroke-width="1.5"/>
  </g>
</svg>`;
}

function buildTerminalSvg() {
  return `<svg viewBox="0 0 520 270" width="520" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="diilka@ops zsh telemetry">
  <defs>
    <linearGradient id="termBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d131d"/>
      <stop offset="100%" stop-color="#111824"/>
    </linearGradient>
    <linearGradient id="termBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.14"/>
    </linearGradient>
  </defs>

  <style>
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12px; font-variant-numeric: tabular-nums; }
    .line { opacity: 0; animation: fadeIn 0.35s ease-out forwards; }
    .l1 { animation-delay: 0.1s; }
    .l2 { animation-delay: 0.35s; }
    .l3 { animation-delay: 0.6s; }
    .l4 { animation-delay: 0.85s; }
    .l5 { animation-delay: 1.1s; }
    .l6 { animation-delay: 1.35s; }
    .l7 { animation-delay: 1.6s; }
    .l8 { animation-delay: 1.85s; }
    .cursor { animation: blink 1.1s step-end infinite; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(2px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .line { opacity: 1 !important; animation: none !important; }
      .cursor { animation: none !important; }
    }
  </style>

  <rect x="0.75" y="0.75" width="518.5" height="268.5" rx="14" fill="url(#termBg)" stroke="url(#termBorder)" stroke-width="1.5"/>
  <rect x="1" y="1" width="518" height="36" rx="14" fill="#ffffff" fill-opacity="0.03"/>
  <line x1="1" y1="37" x2="519" y2="37" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>

  <circle cx="22" cy="19" r="5.5" fill="#ff5f56"/>
  <circle cx="40" cy="19" r="5.5" fill="#ffbd2e"/>
  <circle cx="58" cy="19" r="5.5" fill="#27c93f"/>
  <text x="82" y="23" fill="#94a3b8" class="mono">diilka@ops — zsh</text>

  <g class="mono">
    <g class="line l1">
      <text x="20" y="66" fill="#34d399">&gt;</text>
      <text x="34" y="66" fill="#7dd3fc">whoami</text>
    </g>
    <g class="line l2">
      <text x="34" y="88" fill="#f1f5f9">Senior Threat Intelligence Specialist · Moscow / Remote</text>
    </g>

    <g class="line l3">
      <text x="20" y="118" fill="#34d399">&gt;</text>
      <text x="34" y="118" fill="#7dd3fc">cat</text>
      <text x="62" y="118" fill="#cbd5e1">current_focus.yml</text>
    </g>
    <g class="line l4">
      <text x="34" y="142" fill="#c4b5fd">security:</text>
      <text x="108" y="142" fill="#e2e8f0">IOC enrichment, KATA / TIP, OSINT telemetry</text>
    </g>
    <g class="line l5">
      <text x="34" y="164" fill="#c4b5fd">ai_build:</text>
      <text x="108" y="164" fill="#e2e8f0">PerKilo (macOS Electron AI Coding Workbench)</text>
    </g>
    <g class="line l6">
      <text x="34" y="186" fill="#c4b5fd">systems:</text>
      <text x="108" y="186" fill="#e2e8f0">MCP servers, local LLMs, multi-agent flows</text>
    </g>
    <g class="line l7">
      <text x="34" y="208" fill="#c4b5fd">mindset:</text>
      <text x="108" y="208" fill="#6ee7b7">Security-first · High-signal · Zero bloat</text>
    </g>

    <g class="line l8">
      <text x="20" y="240" fill="#34d399">&gt;</text>
      <rect x="34" y="228" width="8" height="14" rx="1.5" fill="#38bdf8" class="cursor"/>
    </g>
  </g>
</svg>`;
}

function buildFlagshipSvg() {
  return `<svg viewBox="0 0 380 270" width="380" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flagship Build: PerKilo">
  <defs>
    <linearGradient id="fgBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0e1420"/>
      <stop offset="100%" stop-color="#121a2a"/>
    </linearGradient>
    <linearGradient id="fgBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.38"/>
      <stop offset="50%" stop-color="#818cf8" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="sparkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="55%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
  </defs>

  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>

  <rect x="0.75" y="0.75" width="378.5" height="268.5" rx="14" fill="url(#fgBg)" stroke="url(#fgBorder)" stroke-width="1.5"/>
  <ellipse cx="300" cy="40" rx="120" ry="60" fill="#818cf8" opacity="0.08"/>

  <text x="22" y="34" fill="#94a3b8" class="mono" font-size="11.5" font-weight="700" letter-spacing="1.4">FLAGSHIP BUILD</text>
  <rect x="268" y="18" width="90" height="22" rx="11" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.18"/>
  <text x="281" y="33" fill="#e2e8f0" class="mono" font-size="11">WIP · macOS</text>

  <text x="22" y="72" fill="#f8fafc" class="sans" font-size="25" font-weight="700">PerKilo</text>
  <text x="22" y="98" fill="#cbd5e1" class="sans" font-size="13">Isolated macOS Electron AI Coding Workbench</text>
  <text x="22" y="116" fill="#94a3b8" class="sans" font-size="13">(Obsidian &amp; Opal Liquid Glass)</text>

  <g class="mono" font-size="11.5">
    <rect x="22" y="138" width="96" height="24" rx="12" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="34" y="154" fill="#e2e8f0">TypeScript</text>

    <rect x="126" y="138" width="80" height="24" rx="12" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="139" y="154" fill="#e2e8f0">Electron</text>

    <rect x="214" y="138" width="106" height="24" rx="12" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="226" y="154" fill="#7dd3fc">MCP / Agents</text>

    <rect x="22" y="170" width="104" height="24" rx="12" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="35" y="186" fill="#e2e8f0">File Broker</text>

    <rect x="134" y="170" width="110" height="24" rx="12" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="147" y="186" fill="#c4b5fd">Remote Core</text>
  </g>

  <line x1="22" y1="212" x2="358" y2="212" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>
  <path d="M 22 246 C 90 250, 140 222, 200 236 C 260 250, 310 222, 358 228" fill="none" stroke="url(#sparkGrad)" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="22" cy="246" r="3.5" fill="#34d399"/>
  <circle cx="200" cy="236" r="3" fill="#38bdf8">
    <animate attributeName="opacity" values="1;0.35;1" dur="2.5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="358" cy="228" r="3.5" fill="#818cf8"/>
</svg>`;
}

function buildOsintStackSvg() {
  return `<svg viewBox="0 0 360 220" width="360" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OSINT &amp; Automation Stack">
  <defs>
    <linearGradient id="osBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d131d"/>
      <stop offset="100%" stop-color="#111826"/>
    </linearGradient>
    <linearGradient id="osBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#34d399" stop-opacity="0.16"/>
    </linearGradient>
  </defs>

  <style>
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
  </style>

  <rect x="0.75" y="0.75" width="358.5" height="218.5" rx="14" fill="url(#osBg)" stroke="url(#osBorder)" stroke-width="1.5"/>

  <text x="20" y="30" fill="#94a3b8" class="mono" font-size="11.5" font-weight="700" letter-spacing="1.2">OSINT &amp; AUTOMATION STACK</text>

  <!-- Tech pills -->
  <g class="mono" font-size="11">
    <rect x="20" y="44" width="66" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="33" y="59" fill="#e2e8f0">Python</text>

    <rect x="93" y="44" width="70" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="105" y="59" fill="#e2e8f0">FastAPI</text>

    <rect x="170" y="44" width="90" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="182" y="59" fill="#7dd3fc">ClickHouse</text>

    <rect x="267" y="44" width="74" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="279" y="59" fill="#e2e8f0">Postgres</text>

    <rect x="20" y="74" width="48" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="34" y="89" fill="#6ee7b7">MCP</text>

    <rect x="75" y="74" width="92" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="87" y="89" fill="#c4b5fd">Local LLMs</text>

    <rect x="174" y="74" width="118" height="23" rx="11.5" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.15"/>
    <text x="186" y="89" fill="#e2e8f0">Threat Hunting</text>
  </g>

  <!-- Pipeline diagram -->
  <line x1="20" y1="112" x2="340" y2="112" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>

  <!-- Connectors -->
  <path d="M 98 138 C 122 138, 122 162, 144 162" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 3" stroke-opacity="0.7">
    <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="2.2s" repeatCount="indefinite"/>
  </path>
  <path d="M 98 186 C 122 186, 122 162, 144 162" fill="none" stroke="#818cf8" stroke-width="1.3" stroke-dasharray="4 3" stroke-opacity="0.7">
    <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="2.2s" repeatCount="indefinite"/>
  </path>
  <path d="M 218 162 C 240 162, 240 138, 262 138" fill="none" stroke="#34d399" stroke-width="1.3" stroke-dasharray="4 3" stroke-opacity="0.75">
    <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="2.2s" repeatCount="indefinite"/>
  </path>
  <path d="M 218 162 C 240 162, 240 186, 262 186" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 3" stroke-opacity="0.75">
    <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="2.2s" repeatCount="indefinite"/>
  </path>

  <!-- Left source nodes -->
  <rect x="20" y="124" width="78" height="28" rx="7" fill="#090d14" stroke="#38bdf8" stroke-opacity="0.4"/>
  <text x="30" y="142" fill="#7dd3fc" class="mono" font-size="10.5">IOC Feeds</text>

  <rect x="20" y="172" width="78" height="28" rx="7" fill="#090d14" stroke="#818cf8" stroke-opacity="0.4"/>
  <text x="30" y="190" fill="#c4b5fd" class="mono" font-size="10.5">DDoS / Net</text>

  <!-- Center orchestrator -->
  <rect x="144" y="146" width="74" height="32" rx="8" fill="#131e30" stroke="#34d399" stroke-opacity="0.55"/>
  <text x="155" y="166" fill="#6ee7b7" class="mono" font-size="10.5" font-weight="700">Py · MCP</text>

  <!-- Right sink nodes -->
  <rect x="262" y="124" width="78" height="28" rx="7" fill="#090d14" stroke="#34d399" stroke-opacity="0.4"/>
  <text x="272" y="142" fill="#6ee7b7" class="mono" font-size="10.5">KATA / TIP</text>

  <rect x="262" y="172" width="78" height="28" rx="7" fill="#090d14" stroke="#38bdf8" stroke-opacity="0.4"/>
  <text x="271" y="190" fill="#7dd3fc" class="mono" font-size="10.5">ClickHouse</text>
</svg>`;
}

function buildActivitySvg(calendar) {
  const cols = 28;
  const rows = 7;
  const cellSize = 14;
  const gap = 4;
  const startX = 22;
  const startY = 48;

  const palette = {
    NONE: '#161f2e',
    FIRST_QUARTILE: '#0e4429',
    SECOND_QUARTILE: '#006d32',
    THIRD_QUARTILE: '#26a641',
    FOURTH_QUARTILE: '#34d399',
  };

  let total = calendar?.totalContributions ?? 0;
  let weeks = calendar?.weeks?.slice(-cols) || [];

  // Fallback deterministic subtle pattern if API unavailable
  if (weeks.length === 0) {
    weeks = Array.from({ length: cols }, (_, w) => ({
      contributionDays: Array.from({ length: rows }, (__, d) => {
        const v = (w * 7 + d) % 5;
        const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];
        return { contributionLevel: levels[v], contributionCount: v };
      }),
    }));
  }

  let cellsMarkup = '';
  weeks.forEach((week, colIdx) => {
    const days = week.contributionDays || [];
    for (let rowIdx = 0; rowIdx < rows; rowIdx++) {
      const day = days[rowIdx];
      const level = day?.contributionLevel || 'NONE';
      const fill = palette[level] || palette.NONE;
      const x = startX + colIdx * (cellSize + gap);
      const y = startY + rowIdx * (cellSize + gap);
      cellsMarkup += `<rect x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="3" fill="${fill}" stroke="#ffffff" stroke-opacity="0.04"/>`;
    }
  });

  const totalLabel = total > 0
    ? `${total.toLocaleString('en-US')} contributions in the last year`
    : 'Live contribution telemetry';

  return `<svg viewBox="0 0 540 220" width="540" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contribution Activity">
  <defs>
    <linearGradient id="actBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d131d"/>
      <stop offset="100%" stop-color="#0f1724"/>
    </linearGradient>
    <linearGradient id="actBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.16"/>
    </linearGradient>
  </defs>

  <style>
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-variant-numeric: tabular-nums; }
  </style>

  <rect x="0.75" y="0.75" width="538.5" height="218.5" rx="14" fill="url(#actBg)" stroke="url(#actBorder)" stroke-width="1.5"/>

  <text x="22" y="30" fill="#94a3b8" class="mono" font-size="11.5" font-weight="700" letter-spacing="1.2">CONTRIBUTION ACTIVITY</text>

  <g>${cellsMarkup}</g>

  <!-- Summary & Legend -->
  <text x="22" y="188" fill="#cbd5e1" class="mono" font-size="11.5">${totalLabel}</text>

  <g transform="translate(382, 177)" class="mono" font-size="10.5">
    <text x="0" y="10" fill="#94a3b8">Low</text>
    <rect x="28" y="0" width="11" height="11" rx="2.5" fill="#161f2e"/>
    <rect x="43" y="0" width="11" height="11" rx="2.5" fill="#0e4429"/>
    <rect x="58" y="0" width="11" height="11" rx="2.5" fill="#006d32"/>
    <rect x="73" y="0" width="11" height="11" rx="2.5" fill="#26a641"/>
    <rect x="88" y="0" width="11" height="11" rx="2.5" fill="#34d399"/>
    <text x="106" y="10" fill="#94a3b8">High</text>
  </g>

  <line x1="22" y1="198" x2="518" y2="198" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1"/>
  <text x="22" y="212" fill="#94a3b8" class="mono" font-size="10.5">TELEMETRY // <tspan fill="#6ee7b7">Active</tspan> · Threat Intel Lead · Open to High-Signal</text>
</svg>`;
}

async function main() {
  const calendar = await fetchContributions(USERNAME, TOKEN);
  writeAsset('hero.svg', buildHeroSvg());
  writeAsset('terminal.svg', buildTerminalSvg());
  writeAsset('flagship.svg', buildFlagshipSvg());
  writeAsset('osint-stack.svg', buildOsintStackSvg());
  writeAsset('activity.svg', buildActivitySvg(calendar));
}

main();
