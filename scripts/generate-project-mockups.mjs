import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const projects = [
  { slug: "cadnz", name: "Cadnz", accent: "#6C63FF", device: "web", eyebrow: "Enterprise finance", stat: "$248,420", item: "Portfolio" },
  { slug: "baseball-blitz", name: "Baseball Blitz", accent: "#E84B32", device: "web", eyebrow: "Sports operations", stat: "48", item: "Live matches" },
  { slug: "concidracare", name: "ConcidraCare", accent: "#2B9B83", device: "mobile", eyebrow: "Caregiving", stat: "92%", item: "Daily progress" },
  { slug: "sat-japan", name: "Sat Japan", accent: "#E64A4A", device: "web", eyebrow: "Vehicle marketplace", stat: "12,840", item: "Available vehicles" },
  { slug: "crickslab", name: "Crickslab", accent: "#1B9C73", device: "mobile", eyebrow: "Cricket analytics", stat: "187", item: "Runs scored" },
  { slug: "skyros-logistics", name: "Skyros Logistics", accent: "#3975E7", device: "web", eyebrow: "Car shipping", stat: "98%", item: "On-time delivery" },
  { slug: "safwan-banking", name: "Safwan Banking", accent: "#2874C7", device: "mobile", eyebrow: "Digital banking", stat: "$18,240", item: "Total balance" },
  { slug: "medical-billing", name: "Medical Billing", accent: "#2F9CA6", device: "web", eyebrow: "Healthcare billing", stat: "1,284", item: "Open claims" },
  { slug: "asian-wok", name: "Asianwok", accent: "#C86A32", device: "mobile", eyebrow: "Digital dining", stat: "24", item: "House favourites" },
  { slug: "kharido-farokht", name: "Kharido Farokht", accent: "#A855A0", device: "mobile", eyebrow: "Mobile commerce", stat: "3.2k", item: "New arrivals" },
  { slug: "commerce-fabric", name: "Commerce Fabric", accent: "#8A7D51", device: "web", eyebrow: "Fabric commerce", stat: "450+", item: "Premium fabrics" },
];

const escapeXml = (value) => value.replaceAll("&", "&amp;");

function browserFrame(project, x, y, w, h, variant = 0) {
  const sidebar = 220;
  const innerX = x + sidebar;
  const chart = variant % 2 === 0
    ? `<path d="M${innerX + 60} ${y + h - 86} C ${innerX + 180} ${y + h - 130}, ${innerX + 260} ${y + h - 60}, ${innerX + 350} ${y + h - 104} S ${innerX + 520} ${y + h - 146}, ${innerX + 620} ${y + h - 112}" fill="none" stroke="${project.accent}" stroke-width="10" stroke-linecap="round"/>`
    : `<rect x="${innerX + 90}" y="${y + h - 170}" width="48" height="94" rx="8" fill="${project.accent}" opacity=".42"/><rect x="${innerX + 180}" y="${y + h - 210}" width="48" height="134" rx="8" fill="${project.accent}" opacity=".72"/><rect x="${innerX + 270}" y="${y + h - 150}" width="48" height="74" rx="8" fill="${project.accent}" opacity=".55"/><rect x="${innerX + 360}" y="${y + h - 235}" width="48" height="159" rx="8" fill="${project.accent}"/>`;

  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28" fill="#fff" stroke="#DBDDE4" stroke-width="3"/>
  <rect x="${x}" y="${y}" width="${w}" height="54" rx="28" fill="#F7F7F9"/>
  <rect x="${x}" y="${y + 26}" width="${w}" height="28" fill="#F7F7F9"/>
  <circle cx="${x + 28}" cy="${y + 27}" r="7" fill="#F0A9A2"/><circle cx="${x + 50}" cy="${y + 27}" r="7" fill="#F5CA78"/><circle cx="${x + 72}" cy="${y + 27}" r="7" fill="#98CBAA"/>
  <rect x="${x}" y="${y + 54}" width="${sidebar}" height="${h - 54}" fill="#F5F6F8"/>
  <text x="${x + 30}" y="${y + 100}" fill="#17181C" font-size="23" font-weight="700" font-family="Arial">${escapeXml(project.name)}</text>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="${x + 30}" y="${y + 138 + i * 54}" width="${i === 0 ? 145 : 118 - i * 8}" height="18" rx="9" fill="${i === 0 ? project.accent : "#CDD1DA"}" opacity="${i === 0 ? 1 : .72}"/>`).join("")}
  <text x="${innerX + 48}" y="${y + 112}" fill="#17181C" font-size="25" font-weight="700" font-family="Arial">${escapeXml(project.eyebrow)}</text>
  <rect x="${innerX + 48}" y="${y + 140}" width="${w - sidebar - 96}" height="125" rx="18" fill="#F7F8FA"/>
  <text x="${innerX + 78}" y="${y + 190}" fill="#777C87" font-size="16" font-family="Arial">${escapeXml(project.item)}</text>
  <text x="${innerX + 78}" y="${y + 235}" fill="#17181C" font-size="48" font-weight="700" font-family="Arial">${escapeXml(project.stat)}</text>
  ${chart}`;
}

function phoneFrame(project, x, y, w, h, variant = 0) {
  const radius = 38;
  const accent = project.accent;
  const screen = variant % 2 === 0
    ? `<rect x="${x + 34}" y="${y + 125}" width="${w - 68}" height="${h * .24}" rx="24" fill="${accent}" opacity=".96"/>
       <text x="${x + 58}" y="${y + 164}" fill="#fff" font-size="15" font-family="Arial">${escapeXml(project.eyebrow)}</text>
       <text x="${x + 58}" y="${y + 205}" fill="#fff" font-size="38" font-weight="700" font-family="Arial">${escapeXml(project.stat)}</text>`
    : `<rect x="${x + 34}" y="${y + 125}" width="${w - 68}" height="${h * .24}" rx="24" fill="#F1F2F5"/>
       <circle cx="${x + w / 2}" cy="${y + 170}" r="38" fill="${accent}" opacity=".15"/>
       <text x="${x + 58}" y="${y + 238}" fill="#17181C" font-size="21" font-weight="700" font-family="Arial">${escapeXml(project.item)}</text>`;

  return `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="#17181C"/>
  <rect x="${x + 10}" y="${y + 10}" width="${w - 20}" height="${h - 20}" rx="${radius - 8}" fill="#FBFBFC"/>
  <rect x="${x + w / 2 - 52}" y="${y + 20}" width="104" height="20" rx="10" fill="#17181C"/>
  <circle cx="${x + 42}" cy="${y + 74}" r="18" fill="${accent}" opacity=".14"/>
  <text x="${x + 70}" y="${y + 82}" fill="#17181C" font-size="20" font-weight="700" font-family="Arial">${escapeXml(project.name)}</text>
  ${screen}
  ${[0, 1, 2].map((i) => `<rect x="${x + 34}" y="${y + h * (.46 + i * .12)}" width="${w - 68}" height="62" rx="16" fill="${i === 0 ? "#F1F2F5" : "#FFFFFF"}" stroke="#E7E8EC" stroke-width="2"/><circle cx="${x + 62}" cy="${y + h * (.46 + i * .12) + 31}" r="16" fill="${accent}" opacity="${.28 + i * .22}"/><rect x="${x + 92}" y="${y + h * (.46 + i * .12) + 20}" width="${w - 132}" height="12" rx="6" fill="#C8CBD2"/><rect x="${x + 92}" y="${y + h * (.46 + i * .12) + 39}" width="${w * .34}" height="8" rx="4" fill="#E2E3E7"/>`).join("")}`;
}

function base(project) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#F3F1EA"/><stop offset="1" stop-color="#E6E1D6"/></linearGradient><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="28" stdDeviation="30" flood-color="#17181C" flood-opacity=".16"/></filter></defs>
  <rect width="1600" height="900" fill="url(#bg)"/>
  <circle cx="1450" cy="100" r="260" fill="${project.accent}" opacity=".08"/>
  <circle cx="120" cy="860" r="320" fill="${project.accent}" opacity=".06"/>`;
}

function hero(project) {
  const body = project.device === "web"
    ? `<g filter="url(#shadow)">${browserFrame(project, 110, 110, 1380, 680, 0)}</g>`
    : `<g filter="url(#shadow)">${phoneFrame(project, 370, 75, 330, 700, 0)}${phoneFrame(project, 900, 75, 330, 700, 1)}</g>`;
  return `${base(project)}${body}<text x="110" y="70" fill="#777C87" font-size="18" font-family="Arial" letter-spacing="2">CASE STUDY · FINAL INTERFACE</text></svg>`;
}

function flows(project) {
  const nodes = [
    [100, 330, "Discover"],
    [420, 220, "Explore"],
    [420, 440, "Compare"],
    [740, 220, "Select"],
    [740, 440, "Review"],
    [1060, 330, "Complete"],
  ];
  const lines = [
    "M270 370 C330 370 345 260 420 260", "M270 370 C330 370 345 480 420 480",
    "M590 260 C650 260 680 260 740 260", "M590 480 C650 480 680 480 740 480",
    "M910 260 C990 260 1000 370 1060 370", "M910 480 C990 480 1000 370 1060 370",
  ];
  return `${base(project)}<text x="100" y="145" fill="#17181C" font-size="48" font-weight="700" font-family="Arial">Primary user journey</text><text x="100" y="185" fill="#777C87" font-size="20" font-family="Arial">From intent to successful completion</text>
  ${lines.map((d) => `<path d="${d}" fill="none" stroke="${project.accent}" stroke-width="5" stroke-dasharray="12 12"/>`).join("")}
  ${nodes.map(([x, y, label], i) => `<rect x="${x}" y="${y}" width="170" height="80" rx="18" fill="${i === nodes.length - 1 ? project.accent : "#FFFFFF"}" stroke="${i === nodes.length - 1 ? project.accent : "#D9DBE2"}" stroke-width="3"/><text x="${x + 85}" y="${y + 48}" text-anchor="middle" fill="${i === nodes.length - 1 ? "#FFFFFF" : "#17181C"}" font-size="20" font-weight="700" font-family="Arial">${label}</text>`).join("")}
  </svg>`;
}

function wireframes(project) {
  const cards = [180, 590, 1000];
  return `${base(project)}<text x="100" y="145" fill="#17181C" font-size="48" font-weight="700" font-family="Arial">Wireframe exploration</text><text x="100" y="185" fill="#777C87" font-size="20" font-family="Arial">Testing hierarchy, structure and information density</text>
  ${cards.map((x, i) => `<rect x="${x}" y="240" width="350" height="500" rx="24" fill="#FAFAF8" stroke="#AEB1BA" stroke-width="3" stroke-dasharray="12 10"/>
    <rect x="${x + 28}" y="270" width="294" height="28" rx="14" fill="#D8DAE0"/>
    <rect x="${x + 28}" y="318" width="${i === 1 ? 220 : 270}" height="150" rx="12" fill="#ECEEF2"/>
    <path d="M${x + 28} 438 L${x + 322} 438" stroke="#C9CBD2" stroke-width="3"/>
    <rect x="${x + 28}" y="500" width="210" height="18" rx="9" fill="#BFC2CA"/>
    <rect x="${x + 28}" y="536" width="270" height="12" rx="6" fill="#D1D3D8"/>
    <rect x="${x + 28}" y="562" width="240" height="12" rx="6" fill="#D1D3D8"/>
    <rect x="${x + 28}" y="648" width="145" height="48" rx="24" fill="${project.accent}" opacity=".25"/>`).join("")}
  </svg>`;
}

function system(project) {
  return `${base(project)}<text x="100" y="145" fill="#17181C" font-size="48" font-weight="700" font-family="Arial">Design system</text><text x="100" y="185" fill="#777C87" font-size="20" font-family="Arial">A flexible foundation for consistent product decisions</text>
  <rect x="100" y="240" width="390" height="500" rx="28" fill="#FFFFFF" stroke="#DDDFE5" stroke-width="3"/>
  <text x="140" y="330" fill="#17181C" font-size="92" font-weight="700" font-family="Arial">Aa</text>
  <rect x="140" y="390" width="260" height="18" rx="9" fill="#17181C"/><rect x="140" y="430" width="210" height="12" rx="6" fill="#BFC2CA"/><rect x="140" y="458" width="230" height="12" rx="6" fill="#D1D3D8"/>
  <rect x="140" y="590" width="150" height="54" rx="27" fill="${project.accent}"/><rect x="140" y="662" width="190" height="54" rx="27" fill="#FFFFFF" stroke="#D5D7DD" stroke-width="3"/>
  <rect x="530" y="240" width="970" height="500" rx="28" fill="#FFFFFF" stroke="#DDDFE5" stroke-width="3"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="${570 + i * 178}" y="300" width="150" height="150" rx="24" fill="${project.accent}" opacity="${.18 + i * .16}"/><text x="${645 + i * 178}" y="420" text-anchor="middle" fill="${i > 2 ? "#fff" : "#17181C"}" font-size="18" font-family="Arial">${i * 20}%</text>`).join("")}
  ${[0, 1, 2, 3].map((i) => `<rect x="${570 + i * 222}" y="510" width="194" height="150" rx="18" fill="#F5F6F8"/><rect x="${600 + i * 222}" y="548" width="78" height="78" rx="39" fill="${project.accent}" opacity="${.25 + i * .2}"/>`).join("")}
  </svg>`;
}

function screens(project) {
  const body = project.device === "web"
    ? `<g filter="url(#shadow)">${browserFrame(project, 90, 170, 820, 560, 0)}${browserFrame(project, 960, 170, 550, 560, 1)}</g>`
    : `<g filter="url(#shadow)">${phoneFrame(project, 120, 80, 300, 660, 0)}${phoneFrame(project, 650, 80, 300, 660, 1)}${phoneFrame(project, 1180, 80, 300, 660, 0)}</g>`;
  return `${base(project)}<text x="100" y="145" fill="#17181C" font-size="48" font-weight="700" font-family="Arial">The finished interface</text>${body}</svg>`;
}

const makers = { hero, flows, wireframes, system, screens };

for (const project of projects) {
  const dir = path.join("public", "projects", project.slug);
  await mkdir(dir, { recursive: true });
  for (const [slot, maker] of Object.entries(makers)) {
    const filename = slot === "hero" ? "hero.svg" : slot === "flows" ? "flows.svg" : slot === "wireframes" ? "wireframes.svg" : slot === "system" ? "design-system.svg" : "final-ui.svg";
    await writeFile(path.join(dir, filename), maker(project), "utf8");
  }
}
