const svgToDataUri = (svg) =>
  `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const artTemplate = {
  village: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${c.skyA}" />
          <stop offset="100%" stop-color="${c.skyB}" />
        </linearGradient>
      </defs>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="56" width="144" height="36" fill="${c.ground}" />
      <rect x="6" y="52" width="132" height="2" fill="rgba(255,255,255,0.45)" />
      <path d="M16 60h24v18H16zM46 54h34v24H46zM84 58h20v20H84zM104 50h26v28h-26z" fill="${c.wall}" />
      <path d="M16 60 28 48 40 60M46 54 63 41 80 54M104 50 117 38 130 50" fill="${c.roof}" />
      <path d="M16 60 28 48 40 60M46 54 63 41 80 54M104 50 117 38 130 50" fill="none" stroke="${c.roof}" stroke-width="2.5" />
      <rect x="59" y="46" width="8" height="8" fill="${c.tower}" />
      <rect x="58" y="40" width="10" height="6" rx="1" fill="${c.tower}" />
      <circle cx="118" cy="23" r="9" fill="${c.sun}" opacity=".66" />
    </svg>
  `,
  tower: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <path d="M102 12c10 14 15 26 15 37 0 13-8 23-23 30-10-6-15-13-15-21 0-13 8-25 23-46Z" fill="${c.tree}" opacity=".22" />
      <rect y="68" width="144" height="24" fill="${c.ground}" />
      <path d="M72 18h14v50H72zM74 12h10v10H74zM68 22h22v6H68z" fill="${c.tower}" />
      <path d="M36 24c5 2 8 6 9 12M22 39c8 3 13 8 15 16M112 31c9 5 14 12 17 22" stroke="${c.branch}" stroke-width="2" stroke-linecap="round" />
      <path d="M20 20c-4 4-6 7-7 10M27 18c-5 5-8 10-9 15M34 16c-6 7-10 14-11 20M118 15c6 5 9 12 10 20M128 18c4 4 6 10 6 15" stroke="${c.branch}" stroke-width="2" stroke-linecap="round" opacity=".85" />
    </svg>
  `,
  dome: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="70" width="144" height="22" fill="${c.ground}" />
      <rect x="14" y="52" width="116" height="22" fill="${c.base}" />
      <path d="M33 52c0-18 15-30 39-30s39 12 39 30H33Z" fill="${c.dome}" />
      <path d="M68 16h8v10h-8zM60 24h24v4H60z" fill="${c.spire}" />
      <rect x="28" y="58" width="8" height="16" fill="${c.detail}" />
      <rect x="108" y="58" width="8" height="16" fill="${c.detail}" />
    </svg>
  `,
  rainbow: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="60" width="144" height="32" fill="${c.field}" />
      <path d="M12 68c26-6 45-10 56-12 14-2 34-3 62-2v7c-24-2-43-1-58 1-15 2-36 6-60 14Z" fill="${c.road}" />
      <path d="M12 60c10-18 22-27 35-27 10 0 22 7 34 21" stroke="${c.rainbowA}" stroke-width="3" fill="none" opacity=".85" />
      <path d="M12 63c11-17 23-25 36-25 12 0 23 6 34 18" stroke="${c.rainbowB}" stroke-width="3" fill="none" opacity=".85" />
      <path d="M14 66c12-14 24-21 35-21 9 0 18 4 28 12" stroke="${c.rainbowC}" stroke-width="3" fill="none" opacity=".85" />
      <circle cx="114" cy="22" r="12" fill="${c.sun}" opacity=".74" />
    </svg>
  `,
  roof: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <path d="M72 10 136 78H8Z" fill="${c.roofA}" />
      <path d="M72 20 122 76H22Z" fill="${c.roofB}" />
      <path d="M72 30 108 74H36Z" fill="${c.roofC}" />
      <path d="M72 40 94 72H50Z" fill="${c.roofD}" />
      <rect y="74" width="144" height="18" fill="${c.base}" />
    </svg>
  `,
  clocktower: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="70" width="144" height="22" fill="${c.ground}" />
      <path d="M18 62h24V48H18zM44 42h30v26H44zM76 34h20v34H76zM98 46h28v22H98z" fill="${c.walls}" />
      <path d="M64 16h12v32H64zM62 10h16v8H62z" fill="${c.tower}" />
      <circle cx="70" cy="28" r="5.5" fill="${c.clock}" />
      <path d="M70 28V24M70 28l3 2" stroke="${c.hand}" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  `,
  geometry: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect x="74" y="18" width="54" height="58" rx="2" fill="${c.blockA}" />
      <rect x="24" y="42" width="42" height="34" rx="2" fill="${c.blockB}" />
      <rect x="84" y="30" width="18" height="46" fill="${c.blockC}" />
      <path d="M82 18h16v12H82zM104 22h10v6h-10z" fill="${c.accent}" />
      <rect y="76" width="144" height="16" fill="${c.ground}" />
    </svg>
  `,
  spire: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <circle cx="36" cy="28" r="12" fill="${c.cloud}" opacity=".78" />
      <circle cx="56" cy="26" r="9" fill="${c.cloud}" opacity=".78" />
      <circle cx="48" cy="22" r="11" fill="${c.cloud}" opacity=".78" />
      <rect y="68" width="144" height="24" fill="${c.ground}" />
      <path d="M74 16 89 68H59Z" fill="${c.spire}" />
      <path d="M72 10h4v10h-4z" fill="${c.tip}" />
      <rect x="62" y="56" width="24" height="12" fill="${c.base}" />
    </svg>
  `,
  silhouette: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="50%" stop-color="${c.skyB}" />
        <stop offset="100%" stop-color="${c.skyC}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="66" width="144" height="26" fill="${c.ground}" />
      <circle cx="72" cy="28" r="12" fill="${c.sun}" opacity=".88" />
      <path d="M68 50c0-10 4-18 12-24 4 7 6 13 6 20v20H58V54c0-6 2-11 10-4Z" fill="${c.figure}" />
      <path d="M54 66c4-7 10-12 18-12 10 0 16 5 20 12Z" fill="${c.figure}" />
    </svg>
  `,
  mountains: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <path d="M0 58 30 28 56 58H0Z" fill="${c.mountainA}" />
      <path d="M30 58 78 18 122 58H30Z" fill="${c.mountainB}" />
      <path d="M70 58 108 26 144 58H70Z" fill="${c.mountainC}" />
      <path d="M0 58h144v16H0z" fill="${c.lake}" />
      <path d="M0 74h144v18H0z" fill="${c.shore}" />
      <path d="M74 18 90 37H58Z" fill="${c.snow}" opacity=".9" />
    </svg>
  `,
  street: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <rect width="144" height="92" fill="${c.sky}" />
      <rect y="60" width="144" height="32" fill="${c.street}" />
      <path d="M0 20h42v42H0zM40 12h32v50H40zM70 24h26v38H70zM95 10h49v52H95z" fill="${c.building}" />
      <path d="M0 52h144v8H0z" fill="${c.shadow}" opacity=".36" />
      <circle cx="42" cy="61" r="6" fill="${c.personA}" />
      <circle cx="62" cy="63" r="6" fill="${c.personB}" />
      <circle cx="82" cy="64" r="6" fill="${c.personC}" />
      <rect x="36" y="67" width="12" height="18" fill="${c.personA}" />
      <rect x="56" y="69" width="12" height="16" fill="${c.personB}" />
      <rect x="76" y="70" width="12" height="15" fill="${c.personC}" />
    </svg>
  `,
  water: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="wash" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.baseA}" />
        <stop offset="100%" stop-color="${c.baseB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#wash)" />
      <path d="M0 22c18 7 36 11 52 12 28 3 60-4 92-20v18c-16 12-33 19-52 22-31 4-62-3-92-22Z" fill="${c.waveA}" opacity=".6" />
      <path d="M0 54c26 15 53 21 80 18 18-2 39-10 64-24v17c-24 16-45 24-64 25-28 1-55-9-80-30Z" fill="${c.waveB}" opacity=".72" />
      <circle cx="28" cy="24" r="11" fill="${c.light}" opacity=".28" />
      <circle cx="116" cy="70" r="18" fill="${c.light}" opacity=".18" />
    </svg>
  `,
  night: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="70" width="144" height="22" fill="${c.ground}" />
      <path d="M8 44h30v26H8zM36 30h18v40H36zM56 26h40v44H56zM100 38h18v32h-18zM118 28h18v42h-18z" fill="${c.block}" />
      <path d="M14 50h4v4h-4zM22 50h4v4h-4zM62 36h5v5h-5zM70 36h5v5h-5zM62 44h5v5h-5zM108 46h4v4h-4z" fill="${c.light}" opacity=".8" />
    </svg>
  `,
  house: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="100%" stop-color="${c.skyB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <rect y="62" width="144" height="30" fill="${c.ground}" />
      <path d="M18 60h108v20H18z" fill="${c.wall}" />
      <path d="M12 58 72 30l60 28Z" fill="${c.roof}" />
      <rect x="58" y="56" width="18" height="24" fill="${c.door}" />
      <rect x="30" y="56" width="16" height="10" fill="${c.window}" />
      <rect x="98" y="56" width="16" height="10" fill="${c.window}" />
      <path d="M104 28h8v16h-8z" fill="${c.chimney}" />
    </svg>
  `,
  river: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <rect width="144" height="92" fill="${c.landA}" />
      <path d="M102-2c-4 16-7 31-8 43-2 15 3 32 14 51H56C46 78 43 63 46 47c3-17 14-33 34-49Z" fill="${c.river}" />
      <path d="M70 0c18 9 32 21 40 35 7 11 11 30 11 57h-18c-3-14-9-27-16-39-7-12-21-28-40-46Z" fill="${c.landB}" opacity=".56" />
      <path d="M0 50c20-5 37-9 53-13 21-5 36-16 45-33h46v88H0Z" fill="${c.landC}" opacity=".46" />
    </svg>
  `,
  island: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="42%" stop-color="${c.skyB}" />
        <stop offset="43%" stop-color="${c.seaA}" />
        <stop offset="100%" stop-color="${c.seaB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sea)" />
      <path d="M56 50c7-11 16-18 28-18 10 0 20 5 28 16-10 10-19 15-28 15-11 0-20-4-28-13Z" fill="${c.island}" />
      <circle cx="78" cy="22" r="10" fill="${c.sun}" opacity=".88" />
      <path d="M44 68c24 7 44 10 60 8 12-2 26-6 40-14v10c-20 11-40 17-61 18-16 1-36-5-59-18Z" fill="${c.wake}" opacity=".34" />
    </svg>
  `,
  lagoon: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sea" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="36%" stop-color="${c.skyB}" />
        <stop offset="37%" stop-color="${c.seaA}" />
        <stop offset="100%" stop-color="${c.seaB}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sea)" />
      <path d="M12 26c10 7 20 16 30 27 9 11 18 23 26 39H42C34 72 24 57 12 46Z" fill="${c.walkway}" />
      <path d="M20 28c10 8 18 16 25 25 8 9 15 22 23 39" stroke="${c.rail}" stroke-width="2.6" fill="none" />
      <path d="M0 82c22 7 46 10 73 8 24-2 48-10 71-24v26H0Z" fill="${c.foam}" opacity=".4" />
    </svg>
  `,
  horizon: (c) => `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 92">
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c.skyA}" />
        <stop offset="45%" stop-color="${c.skyB}" />
        <stop offset="100%" stop-color="${c.skyC}" />
      </linearGradient>
      <rect width="144" height="92" fill="url(#sky)" />
      <path d="M0 54h144v38H0z" fill="${c.sea}" />
      <path d="M0 60c22-4 40-6 55-5 27 1 57 8 89 22v15H0Z" fill="${c.glow}" opacity=".4" />
      <circle cx="102" cy="28" r="14" fill="${c.sun}" opacity=".6" />
    </svg>
  `,
};

const homeTiles = [
  { type: "village", skyA: "#f5ead7", skyB: "#d4c0a7", ground: "#c7b399", wall: "#f2e7d7", roof: "#8e6443", tower: "#836446", sun: "#f4c98f" },
  { type: "tower", skyA: "#f0f0ee", skyB: "#b9b3a9", ground: "#d2d0ca", tower: "#6f7174", tree: "#7c7b78", branch: "#474747" },
  { type: "tower", skyA: "#a9a9a8", skyB: "#575a60", ground: "#86837e", tower: "#242528", tree: "#32353b", branch: "#1b1c1e" },
  { type: "dome", skyA: "#8dd0ff", skyB: "#4596df", ground: "#c5a57f", base: "#d4c3aa", dome: "#1a89b0", spire: "#8f7a52", detail: "#8d7755" },
  { type: "rainbow", skyA: "#d6edf8", skyB: "#6fbadf", field: "#87b05c", road: "#7da3c8", rainbowA: "#f75b76", rainbowB: "#ffb039", rainbowC: "#7dd2ff", sun: "#fff9cf" },
  { type: "roof", skyA: "#cae7ff", skyB: "#78b6ff", roofA: "#8f552b", roofB: "#b16e39", roofC: "#d39352", roofD: "#f0b567", base: "#5d3a1f" },
  { type: "clocktower", skyA: "#f5efe8", skyB: "#d2cec9", ground: "#cab89d", walls: "#e5d7c5", tower: "#d2b48d", clock: "#f6f1db", hand: "#846433" },
  { type: "geometry", skyA: "#ffd8b5", skyB: "#13273e", blockA: "#161d27", blockB: "#2d2e32", blockC: "#1f3044", accent: "#d7a75b", ground: "#6d4d2a" },
  { type: "spire", skyA: "#d8f1ff", skyB: "#7dd3ff", cloud: "#ffffff", ground: "#b5d7f2", spire: "#7e5b44", tip: "#66442a", base: "#a78367" },
  { type: "night", skyA: "#0f1f28", skyB: "#2b4c5e", ground: "#09121a", block: "#111a22", light: "#f5c96a" },
];

const popularTiles = [
  { type: "silhouette", skyA: "#4a1c18", skyB: "#df6f2c", skyC: "#f9be76", ground: "#1a0d0a", sun: "#ff9a42", figure: "#120d0c" },
  { type: "mountains", skyA: "#fee1ac", skyB: "#7199b5", mountainA: "#667383", mountainB: "#7c6250", mountainC: "#94a8b4", lake: "#688ea7", shore: "#987863", snow: "#f4f4f4" },
  { type: "street", sky: "#5d524b", street: "#b48655", building: "#534338", shadow: "#2b1f18", personA: "#d6b777", personB: "#ac3021", personC: "#545f6c" },
  { type: "water", baseA: "#96efe1", baseB: "#58cbbd", waveA: "#54bcae", waveB: "#7de8dd", light: "#ebfffb" },
  { type: "night", skyA: "#111a20", skyB: "#214053", ground: "#081015", block: "#101b22", light: "#9fd7ff" },
  { type: "house", skyA: "#dad4cb", skyB: "#b3b0ab", ground: "#82694f", wall: "#b9a591", roof: "#4f4540", door: "#6f5740", window: "#ddd3c2", chimney: "#2e2926" },
  { type: "river", landA: "#7db2cc", river: "#5f89a4", landB: "#7ba657", landC: "#2a4c74" },
  { type: "island", skyA: "#7cd4f0", skyB: "#3a87d7", seaA: "#2a7cb8", seaB: "#1c5ea0", island: "#2b674f", sun: "#f4c66e", wake: "#e8fbff" },
  { type: "lagoon", skyA: "#85d3f5", skyB: "#47a8df", seaA: "#3ec1d8", seaB: "#7be9ff", walkway: "#b7a78a", rail: "#8a7a63", foam: "#d9ffff" },
  { type: "horizon", skyA: "#9fd4eb", skyB: "#f4b57c", skyC: "#ef946f", sea: "#547392", glow: "#f7d4b1", sun: "#ffe9c4" },
];

const recentTiles = [
  { type: "village", skyA: "#ffeccc", skyB: "#e5c17e", ground: "#8a7b67", wall: "#f5d8c1", roof: "#a55e3f", tower: "#7f5235", sun: "#fff1b6" },
  { type: "mountains", skyA: "#f8f3cf", skyB: "#91b8e6", mountainA: "#7f98af", mountainB: "#536f7b", mountainC: "#aec0ca", lake: "#55788b", shore: "#6b604b", snow: "#fffef6" },
  { type: "water", baseA: "#ccb8ff", baseB: "#7d8ff9", waveA: "#4b68dd", waveB: "#b1c7ff", light: "#ffffff" },
  { type: "geometry", skyA: "#ecf5ff", skyB: "#afcbef", blockA: "#a7c0d9", blockB: "#69849d", blockC: "#3d5366", accent: "#f1d08d", ground: "#c8d6de" },
  { type: "horizon", skyA: "#ffe8c4", skyB: "#ffb191", skyC: "#8072a3", sea: "#475f82", glow: "#ffdba5", sun: "#fff3ca" },
  { type: "roof", skyA: "#c6e7ff", skyB: "#82b6ff", roofA: "#743e1d", roofB: "#915124", roofC: "#b76e33", roofD: "#d19049", base: "#4d2813" },
  { type: "street", sky: "#72655d", street: "#96816b", building: "#59473a", shadow: "#2f241d", personA: "#d6a95d", personB: "#6da0cb", personC: "#8d3f35" },
  { type: "lagoon", skyA: "#84dff2", skyB: "#5ec4f6", seaA: "#56dccb", seaB: "#4dd0ff", walkway: "#d6c19e", rail: "#8f7758", foam: "#ffffff" },
  { type: "spire", skyA: "#f0f6ff", skyB: "#9ad7ff", cloud: "#ffffff", ground: "#d2e7f7", spire: "#5e5146", tip: "#302521", base: "#9d8a7c" },
  { type: "night", skyA: "#211c40", skyB: "#474b8d", ground: "#0c1023", block: "#18203b", light: "#ffe88f" },
];

const tabs = ["Homepage", "Popular", "Recent"];
const gallerySets = {
  Homepage: homeTiles,
  Popular: popularTiles,
  Recent: recentTiles,
};

const tablist = document.querySelector("#tablist");
const gallery = document.querySelector("#gallery");
const galleryFrame = document.querySelector("#gallery-frame");
const status = document.querySelector("#status");
const replayButton = document.querySelector("#replay-button");

const state = {
  activeTab: "Homepage",
  displayedTab: "Homepage",
  timerId: null,
  kickoffId: null,
  loadingDelayMs: 1100,
};

const createTile = (tileConfig) => {
  const tile = document.createElement("div");
  tile.className = "tile";

  if (!tileConfig) {
    tile.classList.add("tile--skeleton");
    return tile;
  }

  tile.style.backgroundImage = svgToDataUri(
    artTemplate[tileConfig.type](tileConfig)
      .replace(/\n\s+/g, " ")
      .trim(),
  );

  return tile;
};

const createTiles = (items, { loading = false } = {}) => {
  const tileCount = 10;
  const source = loading ? Array(tileCount).fill(null) : items;

  return source.map((item, index) => {
    const tile = createTile(item);
    if (!loading) {
      tile.classList.add("tile--content");
      tile.style.setProperty("--index", String(index));
    }
    return tile;
  });
};

const setStatus = (message) => {
  status.textContent = message;
};

const renderTabs = () => {
  tablist.replaceChildren();

  tabs.forEach((tab) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tab";
    button.textContent = tab;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", String(tab === state.activeTab));
    button.addEventListener("click", () => transitionTo(tab));
    tablist.append(button);
  });
};

const renderGallery = (tab, { loading = false } = {}) => {
  galleryFrame.dataset.busy = String(loading);
  gallery.replaceChildren(...createTiles(gallerySets[tab], { loading }));
};

const completeTransition = (tab) => {
  state.displayedTab = tab;
  renderGallery(tab);
  setStatus(`Showing ${tab.toLowerCase()} results.`);
};

const clearPendingTransition = () => {
  if (state.timerId) {
    window.clearTimeout(state.timerId);
    state.timerId = null;
  }

  if (state.kickoffId) {
    window.clearTimeout(state.kickoffId);
    state.kickoffId = null;
  }
};

const transitionTo = (tab, { instant = false } = {}) => {
  if (!instant && tab === state.activeTab && tab === state.displayedTab) {
    return;
  }

  clearPendingTransition();
  state.activeTab = tab;
  renderTabs();

  if (instant) {
    completeTransition(tab);
    return;
  }

  renderGallery(tab, { loading: true });
  setStatus(`Loading ${tab.toLowerCase()} results...`);
  state.timerId = window.setTimeout(() => {
    completeTransition(tab);
    state.timerId = null;
  }, state.loadingDelayMs);
};

const replayTransition = () => {
  clearPendingTransition();
  transitionTo("Homepage", { instant: true });
  setStatus("Replaying transition...");
  state.kickoffId = window.setTimeout(() => {
    transitionTo("Popular");
    state.kickoffId = null;
  }, 260);
};

renderTabs();
transitionTo("Homepage", { instant: true });
state.kickoffId = window.setTimeout(() => {
  transitionTo("Popular");
  state.kickoffId = null;
}, 500);
replayButton.addEventListener("click", replayTransition);
