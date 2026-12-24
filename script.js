const projects = [
  {
    id: "ridegood",
    title: "RideGood Dashboard",
    role: "UI/UX + Frontend",
    categories: ["UI Design", "Dashboard / Data Viz", "Frontend Collaboration"],
    mockupType: "ridegood",
    problem: "Drivers needed a clearer way to track rides and earnings.",
    process: ["User flow", "Wireframes", "Dashboard hierarchy", "Prototype", "Feedback"],
    designDecisions: ["Surface ride and earnings data in a scan-friendly hierarchy.", "Use visual status cues rather than dense tables alone.", "Keep dashboard patterns consistent for frontend implementation."],
    outcome: "A dashboard concept that makes ride activity and earnings easier to scan.",
    tools: ["Figma", "React"]
  },
  {
    id: "po-generator",
    title: "PO Generator",
    role: "UI/UX + Frontend",
    categories: ["UX Research", "UI Design", "Prototyping"],
    mockupType: "po",
    problem: "Purchase-order creation needed a faster, less error-prone flow.",
    process: ["Task analysis", "Form flow", "Validation states", "Prototype"],
    designDecisions: ["Break order creation into clear, reviewable steps.", "Add explicit validation and confirmation states.", "Reduce repetitive entry while preserving vendor accuracy."],
    outcome: "A structured order flow with validation and clear approval states.",
    tools: ["Figma", "React"]
  },
  {
    id: "passenger-monitoring",
    title: "Smart Passenger Monitoring System",
    role: "UI/UX + Frontend",
    categories: ["UI Design", "Mobile / Mobility", "Dashboard / Data Viz"],
    mockupType: "passenger",
    problem: "Passengers and operators needed a clearer real-time monitoring view.",
    process: ["Information architecture", "Dashboard layout", "Status states", "Prototype"],
    designDecisions: ["Represent seat and passenger status with a compact occupancy view.", "Pair color with text and symbols for status clarity.", "Prioritize real-time information over decorative dashboard content."],
    outcome: "An occupancy view that pairs live status with a route overview.",
    tools: ["Figma", "React", "IoT"]
  },
  {
    id: "bus-management",
    title: "Bus Management Dashboard",
    role: "UI/UX + Frontend",
    categories: ["UX Research", "UI Design", "Dashboard / Data Viz"],
    mockupType: "bus",
    problem: "Bus operations data was dense and hard to scan.",
    process: ["User flow", "Card sorting", "Hierarchy", "Wireframes", "Prototype"],
    designDecisions: ["Group operational data by monitoring priority.", "Use a schedule view for rapid route scanning.", "Separate high-level status from detailed records."],
    outcome: "An operations view that groups route, schedule, and on-time information.",
    tools: ["Figma", "React"]
  }
];

const skillGroups = [
  { title: "UX Research", items: ["User interviews", "Personas", "Journey maps", "Information architecture", "User flows", "Usability testing"] },
  { title: "UI Design", items: ["Layout", "Typography", "Color", "Responsive design", "Accessibility / WCAG", "Component states"] },
  { title: "Prototyping", items: ["Figma", "FigJam", "Interactive prototypes", "Handoff"] },
  { title: "Design Systems", items: ["Components", "Variants", "Spacing", "Tokens", "Documentation"] },
  { title: "Technical Collaboration", items: ["HTML / CSS / JS", "React", "GitHub", "Vercel", "Work with developers"] },
  { title: "Tools", items: ["Figma", "FigJam", "Notion", "Miro", "GitHub"] }
];

const workbenchSteps = [
  { title: "Discover & Flows", caption: "Listen for friction, map the journey, and make the next step obvious.", canvas: `<div class="wb-personas"><span class="persona-chip">Driver  /  daily user</span><span class="persona-chip">Ops  /  live view</span></div><div class="wb-sticky-row"><i>Too many steps</i><i>Where is my ride?</i><i>Need quick status</i></div><svg class="wb-flow" viewBox="0 0 540 150" role="img" aria-label="Research notes flow into a clear user journey"><path class="flow-messy" d="M25 25 C110 130 90 8 170 76 S250 20 300 88"/><path class="flow-clean" d="M30 78 H500"/></svg><div class="flow-nodes"><span>Request</span><span>Track</span><span>Complete</span></div>` },
  { title: "Wireframe", caption: "Arrange the information first: hierarchy, sequence, and useful states.", canvas: `<div class="wireframe-window"><div class="wireframe-top"><i></i><i></i><i></i><span>Layout exploration</span></div><div class="wireframe-layout"><div class="wireframe-sidebar"><b></b><b></b><b></b><b></b></div><div class="wireframe-main"><div class="skeleton skeleton-title"></div><div class="skeleton-row"><i></i><i></i><i></i></div><div class="skeleton skeleton-chart"></div><div class="skeleton-row lower"><i></i><i></i></div></div></div></div>` },
  { title: "Prototype & Test", caption: "Make the flow tangible, try it with people, and learn what needs to change.", canvas: `<div class="prototype-window"><div class="prototype-top"><span>Interactive prototype</span><b>&#9679; Preview</b></div><div class="prototype-content"><span class="prototype-kicker">RIDE PREVIEW</span><strong>Your next ride<br>is ready.</strong><div class="prototype-mini-card"><i></i><span>Route  /  Next stop</span><b>&#8212;</b></div><span class="prototype-button" aria-hidden="true">View ride</span><span class="prototype-tooltip">That was easy &#10003;</span></div><span class="fake-cursor" aria-hidden="true">&#8598;</span></div>` },
  { title: "Handoff & Build", caption: "Share states, tokens, and behavior so design details survive implementation.", canvas: `<div class="handoff-window"><div class="handoff-browser"><span>Design system / RideGood</span><b>React-ready</b></div><div class="handoff-body"><div class="token-stack"><span><i class="token-swatch accent-swatch"></i>accent / 500</span><span><i class="token-swatch surface-swatch"></i>surface / 01</span><span><i class="token-space"></i>space / 16</span><span>&#10003; Focus states</span><span>&#10003; Responsive rules</span></div><div class="code-card"><small>component.jsx</small><code>&lt;Button<br> &nbsp;variant="primary"<br> &nbsp;state="ready"<br>/&gt;</code><b>&#10003;</b></div></div></div>` }
];

const pipelineStages = [
  { title: "Research", skills: skillGroups[0] },
  { title: "UI Design", skills: skillGroups[1] },
  { title: "Prototyping", skills: skillGroups[2] },
  { title: "Design Systems", skills: skillGroups[3] },
  { title: "Frontend Collaboration", skills: skillGroups[4] }
];

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const projectGrid = document.querySelector("#project-grid");
const filterList = document.querySelector("#filter-list");
const filterEmpty = document.querySelector("#filter-empty");
const mockupObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-in-view", entry.isIntersecting));
  }, { threshold: 0.1 })
  : null;

let comicCoverCount = 0;
function renderComicCover(type) {
  const uid = `comic-${type}-${++comicCoverCount}`;
  const scenes = {
    ridegood: `<rect width="800" height="500" fill="#FFF7E6"/><path d="M0 0H330L190 500H0Z" fill="#7BDFF2"/><circle cx="87" cy="78" r="52" fill="#FFD166"/><path d="M28 104l12-10M45 121l-8 12M115 27l9-13" class="comic-ink comic-line"/><rect x="18" y="18" width="764" height="464" rx="26" fill="url(#${uid}-dots)" opacity=".34"/><g transform="rotate(-2 400 250)"><rect x="20" y="20" width="760" height="460" rx="28" fill="none" class="comic-ink comic-frame"/><text x="52" y="72" class="comic-label">RIDEGOOD / MOVE SMART</text><path d="M-25 416C115 335 192 473 334 392S551 331 828 392" fill="none" stroke="#1F1D1A" stroke-width="92" stroke-linecap="round"/><path d="M-25 416C115 335 192 473 334 392S551 331 828 392" fill="none" stroke="#FFF7E6" stroke-width="5" stroke-dasharray="20 18" stroke-linecap="round"/><g class="comic-speed comic-speed-ride" fill="none" stroke="#1F1D1A" stroke-width="5" stroke-linecap="round"><path d="M48 186h95M25 209h65M85 232h78M554 291h73"/></g><g class="comic-scooter"><circle cx="329" cy="387" r="36" fill="#1F1D1A"/><circle cx="329" cy="387" r="18" fill="#7BDFF2" class="comic-wheel"/><circle cx="497" cy="387" r="36" fill="#1F1D1A"/><circle cx="497" cy="387" r="18" fill="#7BDFF2" class="comic-wheel"/><path d="M329 384l56-60 61 4 51 56H329Z" fill="#FF6B35" class="comic-ink"/><path d="M438 328l18-68h29l8 13h-23l-13 57" fill="#FFD166" class="comic-ink"/><path d="M459 258h34" class="comic-ink comic-line"/><path d="M391 323l-11-55 54-27 35 38-15 58" fill="#2EC4B6" class="comic-ink"/><path d="M396 277c-3-31 18-56 49-54 25 2 38 20 34 47l-6 28-42 9-28-15Z" fill="#FFD166" class="comic-ink"/><path d="M400 256c3-32 31-47 57-31l10 13-65 10Z" fill="#9B5DE5" class="comic-ink"/><ellipse cx="432" cy="277" rx="4" ry="6" fill="#1F1D1A"/><ellipse cx="458" cy="274" rx="4" ry="6" fill="#1F1D1A"/><path d="M432 294q13 13 27-1" fill="none" class="comic-ink comic-line"/><path d="M411 323l-30 26M453 326l25 23" class="comic-ink comic-line"/></g><g class="comic-coin"><ellipse cx="680" cy="324" rx="40" ry="13" fill="#FFD166" class="comic-ink"/><path d="M640 302v22c0 8 18 14 40 14s40-6 40-14v-22" fill="#FFB23E" class="comic-ink"/><ellipse cx="680" cy="302" rx="40" ry="13" fill="#FFD166" class="comic-ink"/><text x="680" y="310" text-anchor="middle" class="comic-coin-mark">$</text><ellipse cx="680" cy="280" rx="33" ry="11" fill="#FFD166" class="comic-ink"/><path d="M647 263v17c0 6 15 11 33 11s33-5 33-11v-17" fill="#FFB23E" class="comic-ink"/><ellipse cx="680" cy="263" rx="33" ry="11" fill="#FFD166" class="comic-ink"/><text x="680" y="270" text-anchor="middle" class="comic-coin-mark">$</text></g><g class="comic-speech comic-speech-ride"><path d="M487 91q0-18 20-18h225q20 0 20 18v70q0 18-20 18H592l-27 24 6-24h-64q-20 0-20-18Z" fill="#FFF" class="comic-ink"/><text x="611" y="119" text-anchor="middle" class="comic-bubble-text">$$$</text><text x="611" y="151" text-anchor="middle" class="comic-bubble-sub">EARNINGS UP!</text></g><g class="comic-pin"><path d="M213 130c-26 0-45 19-45 44 0 31 45 78 45 78s45-47 45-78c0-25-19-44-45-44Z" fill="#D95B26" class="comic-ink"/><circle cx="213" cy="174" r="15" fill="#FFF7E6" class="comic-ink"/><path d="M207 173h12" class="comic-ink comic-line"/></g><path d="M152 95l13-14M175 98l8-21M735 229l19-9M744 249l23-2" class="comic-ink comic-line"/></g>`,
    po: `<rect width="800" height="500" fill="#FFF7E6"/><path d="M0 0h800v500H0z" fill="url(#${uid}-dots)" opacity=".26"/><circle cx="711" cy="81" r="91" fill="#FFD166"/><g transform="rotate(-5 348 260)" class="comic-paper"><rect x="112" y="65" width="410" height="382" rx="17" fill="#FFF" class="comic-ink comic-frame"/><path d="M145 109h170M145 125h245" class="comic-ink comic-line"/><text x="147" y="99" class="comic-label">PURCHASE ORDER</text><rect x="144" y="152" width="340" height="45" rx="5" fill="#7BDFF2" stroke="#1F1D1A" stroke-width="4"/><text x="160" y="181" class="comic-table-text">ITEM</text><text x="376" y="181" class="comic-table-text">QTY</text><text x="440" y="181" class="comic-table-text">COST</text><path d="M144 211h340M144 260h340M144 309h340M144 358h340" class="comic-ink comic-rule"/><text x="159" y="242" class="comic-table-text">Supplies</text><text x="390" y="242" class="comic-table-text">&#8212;</text><text x="453" y="242" class="comic-table-text">&#8212;</text><text x="159" y="291" class="comic-table-text">Materials</text><text x="390" y="291" class="comic-table-text">&#8212;</text><text x="453" y="291" class="comic-table-text">&#8212;</text><g class="comic-paper-face"><circle cx="194" cy="398" r="5" fill="#1F1D1A"/><circle cx="222" cy="398" r="5" fill="#1F1D1A"/><path d="M196 414q13 13 26 0" fill="none" class="comic-ink comic-line"/></g></g><g class="comic-flying-paper comic-fly-one" transform="rotate(13 632 190)"><path d="M582 126h112v105H582z" fill="#7BDFF2" class="comic-ink"/><path d="M598 152h76M598 166h56" class="comic-ink comic-line"/><circle cx="619" cy="191" r="4" fill="#1F1D1A"/><circle cx="652" cy="191" r="4" fill="#1F1D1A"/><path d="M622 207q14 10 27-1" fill="none" class="comic-ink comic-line"/></g><g class="comic-stamp" transform="translate(-250 105) scale(1.4) rotate(10 513 281)"><path d="M469 212h94v52h-94z" fill="#9B5DE5" class="comic-ink"/><path d="M490 211v-50q0-21 25-21t25 21v50" fill="#FFD166" class="comic-ink"/><path d="M470 264h94v47h-94z" fill="#FF6B35" class="comic-ink"/><text x="517" y="294" text-anchor="middle" class="comic-stamp-text">APPROVED!</text><path d="M489 190q25 12 50 0" fill="none" class="comic-ink comic-line"/></g><g class="comic-impact"><path d="M585 274l24-18 10 29 30-7-8 29 27 16-28 11 2 31-25-18-23 20-1-31-30-10 26-17Z" fill="#2EC4B6" class="comic-ink"/><text x="619" y="329" text-anchor="middle" class="comic-check">&#10003;</text><circle cx="618" cy="324" r="28" fill="none" stroke="#1F1D1A" stroke-width="4" class="comic-impact-ring"/></g><g class="comic-speech comic-speech-po"><path d="M42 70q0-17 18-17h244q18 0 18 17v56q0 17-18 17H173l-24 21 4-21H60q-18 0-18-17Z" fill="#FFF" class="comic-ink"/><text x="182" y="96" text-anchor="middle" class="comic-bubble-text">ZAP!</text><text x="182" y="124" text-anchor="middle" class="comic-bubble-sub">PO DONE!</text></g><path d="M556 91l12-22M580 99l22-17M540 111l-23-6M688 370l17 12M703 350l19 2" class="comic-ink comic-line"/></g>`,
    passenger: `<rect width="800" height="500" fill="#7BDFF2"/><path d="M0 0h800v500H0z" fill="url(#${uid}-dots)" opacity=".28"/><circle cx="103" cy="88" r="54" fill="#FFD166"/><g class="comic-radar" fill="none" stroke="#1F1D1A" stroke-width="5"><path d="M555 210a80 80 0 0 1 160 0"/><path d="M578 210a57 57 0 0 1 114 0"/><path d="M602 210a33 33 0 0 1 66 0"/></g><g class="comic-speech comic-live-badge"><path d="M635 45q0-15 16-15h104q16 0 16 15v52q0 16-16 16h-51l-18 16 4-16h-39q-16 0-16-16Z" fill="#FF6B35" class="comic-ink"/><circle cx="668" cy="70" r="6" fill="#FFF7E6"/><text x="709" y="80" text-anchor="middle" class="comic-live-text">LIVE!</text></g><g transform="rotate(-2 400 315)"><rect x="25" y="25" width="750" height="450" rx="30" fill="none" class="comic-ink comic-frame"/><text x="55" y="72" class="comic-label">PASSENGER WATCH / LIVE ROUTE</text><g class="comic-motion-lines" fill="none" stroke="#1F1D1A" stroke-width="5" stroke-linecap="round"><path d="M81 280h94M53 302h75M92 324h51"/></g><path d="M85 404h630" stroke="#1F1D1A" stroke-width="13" stroke-linecap="round"/><path d="M100 432h110m40 0h110m40 0h110m40 0h110" stroke="#FFF7E6" stroke-width="6" stroke-linecap="round"/><g class="comic-bus"><rect x="174" y="215" width="448" height="176" rx="45" fill="#FFD166" class="comic-ink comic-frame"/><path d="M203 255q0-22 22-22h336q22 0 22 22v71H203Z" fill="#FFF7E6" class="comic-ink"/><path d="M319 234v91M438 234v91" stroke="#1F1D1A" stroke-width="5"/><path d="M214 339h355" stroke="#FF6B35" stroke-width="27"/><circle cx="260" cy="389" r="31" fill="#1F1D1A"/><circle cx="260" cy="389" r="13" fill="#FFF7E6"/><circle cx="534" cy="389" r="31" fill="#1F1D1A"/><circle cx="534" cy="389" r="13" fill="#FFF7E6"/><ellipse cx="270" cy="279" rx="15" ry="21" fill="#1F1D1A" class="comic-eye"/><ellipse cx="355" cy="279" rx="15" ry="21" fill="#1F1D1A" class="comic-eye"/><circle cx="265" cy="273" r="5" fill="#FFF7E6"/><circle cx="350" cy="273" r="5" fill="#FFF7E6"/><path d="M292 307q22 22 45 0" fill="none" class="comic-ink comic-line"/><circle cx="197" cy="351" r="13" fill="#FF6B35" class="comic-ink"/><circle cx="588" cy="351" r="13" fill="#FF6B35" class="comic-ink"/><g class="comic-passengers"><circle cx="474" cy="259" r="17" fill="#9B5DE5" class="comic-ink"/><circle cx="514" cy="259" r="17" fill="#2EC4B6" class="comic-ink"/><circle cx="554" cy="259" r="17" fill="#FF6B35" class="comic-ink"/><circle cx="469" cy="255" r="3" fill="#1F1D1A"/><circle cx="479" cy="255" r="3" fill="#1F1D1A"/><circle cx="509" cy="255" r="3" fill="#1F1D1A"/><circle cx="519" cy="255" r="3" fill="#1F1D1A"/><circle cx="549" cy="255" r="3" fill="#1F1D1A"/><circle cx="559" cy="255" r="3" fill="#1F1D1A"/></g></g><g class="comic-map-pin"><path d="M685 205c-21 0-36 15-36 36 0 25 36 63 36 63s36-38 36-63c0-21-15-36-36-36Z" fill="#9B5DE5" class="comic-ink"/><circle cx="685" cy="241" r="11" fill="#FFF7E6" class="comic-ink"/></g><g class="comic-avatar"><circle cx="119" cy="193" r="22" fill="#FF6B35" class="comic-ink"/><circle cx="112" cy="190" r="3" fill="#1F1D1A"/><circle cx="126" cy="190" r="3" fill="#1F1D1A"/><path d="M112 202q7 8 14 0" fill="none" class="comic-ink comic-line"/><path d="M119 215v30m-15-12h30" class="comic-ink comic-line"/></g></g>`,
    bus: `<rect width="800" height="500" fill="#FFF7E6"/><path d="M0 0h800v500H0z" fill="url(#${uid}-dots)" opacity=".28"/><g transform="rotate(2 182 246)"><path d="M18 22h306v456H18z" fill="#7BDFF2" stroke="#1F1D1A" stroke-width="7"/><text x="45" y="70" class="comic-label">ROUTE CONTROL</text><path d="M325 20l-54 460" stroke="#1F1D1A" stroke-width="8"/><g class="comic-traffic"><rect x="104" y="118" width="112" height="248" rx="48" fill="#1F1D1A" stroke="#1F1D1A" stroke-width="7"/><circle cx="160" cy="174" r="35" fill="#FF6B35" stroke="#FFF7E6" stroke-width="5"/><circle cx="160" cy="241" r="35" fill="#FFD166" stroke="#FFF7E6" stroke-width="5"/><circle cx="160" cy="308" r="35" fill="#2EC4B6" stroke="#FFF7E6" stroke-width="5"/><circle cx="150" cy="169" r="4" fill="#1F1D1A"/><circle cx="170" cy="169" r="4" fill="#1F1D1A"/><path d="M150 182q10 8 20 0" fill="none" stroke="#1F1D1A" stroke-width="4" stroke-linecap="round"/><path d="M146 241h28M160 227v28" stroke="#1F1D1A" stroke-width="5" stroke-linecap="round"/><path d="M149 310l8 8 16-20" fill="none" stroke="#1F1D1A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M68 405h204M67 428h155" stroke="#1F1D1A" stroke-width="5" stroke-linecap="round"/></g><g class="comic-controller"><path d="M412 268q3-52 62-55 64 3 65 64l-12 98H420Z" fill="#9B5DE5" class="comic-ink"/><circle cx="475" cy="203" r="42" fill="#FFD166" class="comic-ink"/><path d="M435 192q4-43 46-37 33 4 37 31l-13-5-7-15q-23 15-61 7Z" fill="#FF6B35" class="comic-ink"/><circle cx="461" cy="204" r="4" fill="#1F1D1A"/><circle cx="487" cy="204" r="4" fill="#1F1D1A"/><path d="M462 221q13 12 26 0" fill="none" class="comic-ink comic-line"/><path d="M426 287l-49-33M523 280l43-43M430 325l-38 36M520 330l48 32" fill="none" class="comic-ink comic-line"/><path d="M451 366l-13 58M500 366l18 57" class="comic-ink comic-line"/></g><g class="comic-route-card comic-route-one" transform="rotate(-9 379 142)"><rect x="321" y="97" width="135" height="77" rx="10" fill="#FFD166" class="comic-ink"/><text x="388" y="129" text-anchor="middle" class="comic-route-text">ROUTE A</text><path d="M342 148h90" class="comic-ink comic-line"/></g><g class="comic-route-card comic-route-two" transform="rotate(8 594 179)"><rect x="535" y="139" width="135" height="77" rx="10" fill="#2EC4B6" class="comic-ink"/><text x="602" y="171" text-anchor="middle" class="comic-route-text">ROUTE B</text><path d="M556 190h90" class="comic-ink comic-line"/></g><g class="comic-clock"><circle cx="693" cy="313" r="61" fill="#FFF" class="comic-ink"/><path d="M693 276v39l27 16" fill="none" class="comic-ink comic-line"/><circle cx="693" cy="313" r="5" fill="#D95B26"/></g><g class="comic-speech comic-speech-time"><path d="M536 43q0-17 18-17h215q18 0 18 17v61q0 17-18 17H656l-25 22 5-22h-82q-18 0-18-17Z" fill="#FFF" class="comic-ink"/><text x="657" y="78" text-anchor="middle" class="comic-bubble-text">ON TIME!</text></g><path d="M580 247l18 11-18 11M572 247l-18 11 18 11M738 211l22 10-22 10M741 233l21 8-21 8" fill="none" class="comic-ink comic-line comic-arrows"/><path d="M348 231l13-7 8 13 14 1-8 11 6 13-14-4-10 9-1-14-13-7 13-7Z" fill="#FFD166" class="comic-ink comic-star comic-spark"/>`
  };
  const scene = scenes[type];
  if (!scene) return "";
  const title = {
    ridegood: "RideGood scooter and earnings comic",
    po: "Purchase order approval comic",
    passenger: "Live passenger monitoring bus comic",
    bus: "Bus routes and on-time scheduling comic"
  }[type];
  return `<svg class="comic-svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><defs><pattern id="${uid}-dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2" fill="#1F1D1A" opacity=".22"/></pattern></defs><style>.comic-ink{stroke:#1F1D1A;stroke-width:6;stroke-linecap:round;stroke-linejoin:round}.comic-line{stroke-width:5}.comic-frame{stroke-width:7}.comic-label{font:900 19px Archivo,sans-serif;letter-spacing:2px;fill:#1F1D1A}.comic-bubble-text{font:1000 27px Archivo,sans-serif;letter-spacing:1px;fill:#1F1D1A}.comic-bubble-sub{font:900 17px Archivo,sans-serif;letter-spacing:1px;fill:#D95B26}.comic-coin-mark{font:1000 22px Archivo,sans-serif;fill:#1F1D1A}.comic-table-text{font:900 17px Archivo,sans-serif;fill:#1F1D1A}.comic-stamp-text{font:1000 16px Archivo,sans-serif;letter-spacing:.5px;fill:#FFF7E6}.comic-check{font:1000 45px Archivo,sans-serif;fill:#1F1D1A}.comic-live-text{font:1000 25px Archivo,sans-serif;letter-spacing:2px;fill:#FFF7E6}.comic-route-text{font:1000 17px Archivo,sans-serif;letter-spacing:1px;fill:#1F1D1A}.comic-scooter,.comic-pin,.comic-bus,.comic-traffic,.comic-controller,.comic-clock,.comic-flying-paper,.comic-route-card{transform-box:fill-box;transform-origin:center}.comic-speech{transform-box:fill-box;transform-origin:center;animation:comic-pop 650ms cubic-bezier(.16,1.3,.3,1) both,comic-float 3.8s 700ms ease-in-out infinite}.comic-scooter{animation:comic-bob 1.8s ease-in-out infinite}.comic-wheel{transform-box:fill-box;transform-origin:center;animation:comic-wheel-turn 2.4s linear infinite}.comic-coin{transform-box:fill-box;transform-origin:center;animation:comic-bounce 1.7s ease-in-out infinite}.comic-pin{animation:comic-pin-drop 2.8s ease-in-out infinite}.comic-speed{animation:comic-speed-slide 1.6s linear infinite}.comic-paper{transform-box:fill-box;transform-origin:center;animation:comic-paper-rock 3.2s ease-in-out infinite}.comic-fly-one{animation:comic-paper-fly 3.5s ease-in-out infinite}.comic-stamp{transform-box:fill-box;transform-origin:50% 100%;animation:comic-stamp-hit 2.8s cubic-bezier(.3,.8,.2,1) infinite}.comic-impact-ring{transform-box:fill-box;transform-origin:center;animation:comic-ring 2.8s ease-out infinite}.comic-radar{transform-box:fill-box;transform-origin:center;animation:comic-radar-pulse 2.6s ease-in-out infinite}.comic-bus{animation:comic-bob 2.4s ease-in-out infinite}.comic-eye{transform-box:fill-box;transform-origin:center;animation:comic-blink 4.4s ease-in-out infinite}.comic-motion-lines{animation:comic-speed-slide 1.8s linear infinite}.comic-map-pin{animation:comic-pin-drop 2.5s ease-in-out infinite}.comic-avatar{animation:comic-bob 2s .3s ease-in-out infinite}.comic-traffic{animation:comic-bob 2.4s ease-in-out infinite}.comic-controller{animation:comic-bob 2.1s .2s ease-in-out infinite}.comic-route-one{animation:comic-card-float 2.6s ease-in-out infinite}.comic-route-two{animation:comic-card-float 2.6s .45s ease-in-out infinite}.comic-clock{animation:comic-clock-tick 4s steps(8) infinite}.comic-arrows{animation:comic-arrow-slide 1.5s ease-in-out infinite}.comic-spark{animation:comic-spin 6s linear infinite}</style>${scene}</svg>`;
}

const heroPreviews = [
  { type: "ridegood", title: "RideGood Dashboard", caption: "Mobility data, made easier to scan." },
  { type: "po", title: "PO Generator", caption: "A clearer path from order details to approval." },
  { type: "passenger", title: "Passenger watch", caption: "Live occupancy at a glance." }
];

function showHeroPreview(index, announce) {
  const preview = heroPreviews[index];
  if (!preview) return;
  const art = document.querySelector("#hero-preview-art");
  art.innerHTML = renderComicCover(preview.type);
  document.querySelector("#hero-preview-title").textContent = preview.title;
  document.querySelector("#hero-preview-caption").textContent = preview.caption;
  document.querySelectorAll(".hero-preview-choice").forEach((button, buttonIndex) => {
    const active = buttonIndex === index;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector(".showcase-index").textContent = `0${index + 1} / 03`;
  if (announce) document.querySelector("#hero-preview-status").textContent = `Showing ${preview.title}. ${preview.caption}`;
  if (!reducedMotion.matches && art.animate) {
    art.animate([{ opacity: 0.35, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 220, easing: "ease-out" });
  }
}

document.querySelectorAll(".hero-preview-choice").forEach((button) => {
  button.addEventListener("click", () => showHeroPreview(Number(button.dataset.preview), true));
});

function createChip(text) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = text;
  return chip;
}

function makeProjectCover(project, className) {
  const cover = document.createElement("div");
  cover.className = className;
  const mockup = document.createElement("div");
  mockup.className = `mockup mockup-${project.mockupType}`;
  mockup.innerHTML = renderComicCover(project.mockupType);
  cover.append(mockup);
  if (mockupObserver) mockupObserver.observe(mockup);
  else mockup.classList.add("is-in-view");
  return cover;
}

function renderProjects() {
  projectGrid.replaceChildren();
  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.dataset.categories = project.categories.join("|");

    const chips = document.createElement("div");
    chips.className = "chip-list";
    project.categories.slice(0, 3).forEach((category) => {
      const chip = createChip(category);
      chip.classList.add("comic-chip");
      chips.append(chip);
    });

    const title = document.createElement("h3");
    title.textContent = project.title;
    const role = document.createElement("p");
    role.className = "project-role";
    role.textContent = `Role: ${project.role}`;
    const problem = document.createElement("p");
    problem.className = "project-problem";
    problem.textContent = project.problem;

    const process = document.createElement("div");
    process.className = "process-tags";
    project.process.forEach((step) => {
      const tag = document.createElement("span");
      tag.textContent = step;
      process.append(tag);
    });

    const open = document.createElement("button");
    open.className = "case-link";
    open.type = "button";
    open.textContent = "Read case study";
    open.setAttribute("aria-label", `Read case study: ${project.title}`);
    open.dataset.projectId = project.id;

    card.append(makeProjectCover(project, "project-cover"), chips, title, role, problem, process, open);
    projectGrid.append(card);
  });
}

function updateFilterIndicator(button) {
  const indicator = filterList.querySelector(".filter-indicator");
  if (!indicator || !button) return;
  indicator.style.width = `${button.offsetWidth}px`;
  indicator.style.height = `${button.offsetHeight}px`;
  indicator.style.transform = `translate(${button.offsetLeft}px, ${button.offsetTop}px)`;
}

function filterProjects(filter) {
  const cards = [...projectGrid.querySelectorAll(".project-card")];
  cards.forEach((card, index) => {
    const visible = filter === "All" || card.dataset.categories.split("|").includes(filter);
    card.hidden = !visible;
    if (visible && !reducedMotion.matches && card.animate) {
      card.animate([
        { opacity: 0, transform: "translateY(14px) scale(.98)" },
        { opacity: 1, transform: "translateY(0) scale(1)" }
      ], { duration: 360, delay: Math.min(index * 45, 180), easing: "cubic-bezier(.2,.8,.2,1)" });
    }
  });
  filterEmpty.hidden = cards.some((card) => !card.hidden);
}

filterList.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  filterList.querySelectorAll(".filter-button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  updateFilterIndicator(button);
  filterProjects(button.dataset.filter);
});

function renderSkills() {
  const grid = document.querySelector("#skills-grid");
  const nodes = document.querySelector("#pipeline-nodes");
  skillGroups.forEach((group, index) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.dataset.skillGroup = group.title;
    const title = document.createElement("h3");
    title.textContent = group.title;
    const list = document.createElement("ul");
    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    card.append(title, list);
    grid.append(card);
  });

  pipelineStages.forEach((stage, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pipeline-node";
    button.dataset.stage = String(index);
    button.setAttribute("aria-pressed", String(index === 0));
    button.innerHTML = `<span class="pipeline-node-number">0${index + 1}</span><span>${stage.title}</span>`;
    button.addEventListener("pointerenter", () => setPipelineStage(index));
    button.addEventListener("focus", () => setPipelineStage(index));
    nodes.append(button);
  });
  setPipelineStage(0);
}

function setPipelineStage(index) {
  const stage = pipelineStages[index];
  if (!stage) return;
  document.querySelectorAll(".pipeline-node").forEach((node) => {
    const selected = Number(node.dataset.stage) === index;
    node.classList.toggle("is-active", selected);
    node.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#pipeline-label").textContent = `Stage 0${index + 1}`;
  document.querySelector("#pipeline-title").textContent = stage.title;
  const chips = document.querySelector("#pipeline-chips");
  chips.replaceChildren(...stage.skills.items.map((item, chipIndex) => {
    const chip = createChip(item);
    chip.classList.add("pipeline-skill-chip");
    if (!reducedMotion.matches) chip.style.animationDelay = `${chipIndex * 35}ms`;
    return chip;
  }));
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.classList.toggle("is-highlighted", card.dataset.skillGroup === stage.skills.title);
  });
}

document.querySelector("#pipeline-nodes").addEventListener("click", (event) => {
  const node = event.target.closest(".pipeline-node");
  if (node) setPipelineStage(Number(node.dataset.stage));
});

function setWorkbenchStep(index) {
  const step = workbenchSteps[index];
  if (!step) return;
  const tabs = [...document.querySelectorAll(".workbench-tab")];
  tabs.forEach((tab, tabIndex) => {
    const selected = tabIndex === index;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  const panel = document.querySelector("#workbench-canvas");
  panel.setAttribute("aria-labelledby", `workbench-tab-${index}`);
  panel.classList.remove("canvas-enter");
  panel.innerHTML = step.canvas;
  requestAnimationFrame(() => panel.classList.add("canvas-enter"));
  document.querySelector("#workbench-caption").textContent = step.caption;
}

document.querySelectorAll(".workbench-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    setWorkbenchStep(Number(tab.dataset.step));
  });
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const current = Number(tab.dataset.step);
    const next = event.key === "Home" ? 0 : event.key === "End" ? workbenchSteps.length - 1 :
      (current + (["ArrowDown", "ArrowRight"].includes(event.key) ? 1 : -1) + workbenchSteps.length) % workbenchSteps.length;
    setWorkbenchStep(next);
    document.querySelector(`#workbench-tab-${next}`).focus();
  });
});
setWorkbenchStep(0);

const modal = document.querySelector("#case-modal");
const modalClose = document.querySelector(".modal-close");
const modalTabs = document.querySelector("#modal-tabs");
let lastFocusedElement = null;
let activeModalProject = null;
const modalSections = ["Problem", "Process", "Design decisions", "Outcome"];

function renderModalSection(sectionName) {
  if (!activeModalProject) return;
  const index = modalSections.indexOf(sectionName);
  const panel = document.querySelector("#modal-panel");
  panel.setAttribute("aria-labelledby", `modal-tab-${index}`);
  const values = {
    Problem: [activeModalProject.problem],
    Process: activeModalProject.process,
    "Design decisions": activeModalProject.designDecisions,
    Outcome: [activeModalProject.outcome]
  }[sectionName];
  panel.innerHTML = "";
  const heading = document.createElement("h3");
  heading.textContent = sectionName;
  panel.append(heading);
  if (values.length > 1) {
    const list = document.createElement("ul");
    values.forEach((value) => {
      const item = document.createElement("li");
      item.textContent = value;
      list.append(item);
    });
    panel.append(list);
  } else {
    const paragraph = document.createElement("p");
    paragraph.textContent = values[0];
    panel.append(paragraph);
  }
  modalTabs.querySelectorAll("[role='tab']").forEach((tab, tabIndex) => {
    const selected = tabIndex === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  if (!reducedMotion.matches && panel.animate) {
    panel.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
  }
}

function openProject(projectId, trigger) {
  const project = projects.find((item) => item.id === projectId);
  if (!project || modal.open) return;
  lastFocusedElement = trigger;
  activeModalProject = project;
  document.querySelector("#modal-title").textContent = project.title;
  document.querySelector("#modal-role").textContent = `Role: ${project.role}`;
  const chips = document.querySelector("#modal-chips");
  chips.replaceChildren(...project.categories.map(createChip));
  const coverHost = document.querySelector("#modal-cover");
  coverHost.replaceChildren(makeProjectCover(project, "modal-cover"));
  modalTabs.replaceChildren(...modalSections.map((sectionName, index) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "modal-tab";
    tab.setAttribute("role", "tab");
    tab.id = `modal-tab-${index}`;
    tab.setAttribute("aria-controls", "modal-panel");
    tab.setAttribute("aria-selected", String(index === 0));
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.textContent = sectionName;
    tab.addEventListener("click", () => renderModalSection(sectionName));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? modalSections.length - 1 :
        (index + (event.key === "ArrowRight" ? 1 : -1) + modalSections.length) % modalSections.length;
      const nextTab = modalTabs.querySelectorAll("[role='tab']")[next];
      nextTab.focus();
      nextTab.click();
    });
    return tab;
  }));
  document.querySelector("#modal-tools").textContent = `Tools  /  ${project.tools.join("  /  ")}`;
  renderModalSection(modalSections[0]);
  modal.showModal();
  document.body.classList.add("modal-open");
  modalClose.focus();
  if (!reducedMotion.matches && modal.animate) {
    modal.animate([{ opacity: 0, transform: "translateY(16px) scale(.96)", filter: "blur(5px)" },
      { opacity: 1, transform: "translateY(0) scale(1)", filter: "blur(0)" }],
    { duration: 360, easing: "cubic-bezier(.16,1.15,.3,1)" });
  }
}

function closeProject() {
  if (modal.open) modal.close();
}

projectGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".case-link");
  if (button) openProject(button.dataset.projectId, button);
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (projects.some((project) => location.hash === `#${project.id}`)) {
    history.replaceState(null, "", `${location.pathname}${location.search}`);
  }
  if (lastFocusedElement) lastFocusedElement.focus();
});
modal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeProject();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [...modal.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")]
    .filter((element) => !element.disabled);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  navLinks.classList.toggle("is-open", open);
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenu(false);
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav")) setMenu(false);
});

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeColor = document.querySelector('meta[name="theme-color"]');
let savedTheme = null;
try { savedTheme = localStorage.getItem("portfolio-theme"); } catch {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
if (savedTheme === "dark" || (!savedTheme && prefersDark)) document.documentElement.dataset.theme = "dark";
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeIcon.textContent = dark ? "Light" : "Dark";
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  themeColor.setAttribute("content", dark ? "#142421" : "#F1F4ED");
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  if (!dark) delete document.documentElement.dataset.theme;
  try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch {}
  updateThemeButton();
});

const navSectionLinks = [...document.querySelectorAll(".nav-links a[href^='#']:not(.nav-resume)")];
const observedSections = navSectionLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    navSectionLinks.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`));
  }, { rootMargin: "-25% 0px -65%", threshold: [0.1, 0.25] });
  observedSections.forEach((section) => observer.observe(section));
}

renderProjects();
renderSkills();
showHeroPreview(0, false);
const activeFilter = filterList.querySelector(".filter-button.is-active");
updateFilterIndicator(activeFilter);
window.addEventListener("resize", () => updateFilterIndicator(filterList.querySelector(".filter-button.is-active")));
