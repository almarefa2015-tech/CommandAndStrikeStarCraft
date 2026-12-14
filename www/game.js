// ---- language: follows the phone language (Arabic or English) ----
var LANG = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
var I18N_EN = {"سهل": "Easy", "متوسط": "Normal", "صعب": "Hard", "مستوى الصعوبة": "Difficulty", "✉ الدعم والشكاوى": "✉ Support", "قيّمنا في جوجل إذا أعجبتك اللعبة": "Rate us on Google Play if you enjoyed the game", "⭐ قيّم الآن": "⭐ Rate now", "لاحقاً": "Later", "أول هجوم للعدو بعد ": "First enemy attack in ", " دقائق — ابنِ قاعدتك!": " minutes — build your base!", "🏆 انتصار!": "🏆 Victory!", "العب تاني": "Play again", "مركز البلازما": "Plasma Nexus", "مصنع البلازما": "Plasma Forge", "مهبط النجوم": "Star Gate", "مكثّف البلازما": "Plasma Condenser", "برج الطاقة": "Energy Pylon", "معبد التطور البري": "Ground Ascension Temple", "برج البلورة الجوي": "Air Crystal Spire", "جامع البلورات": "Crystal Collector", "جنود البلازما": "Plasma Troopers", "دبابة حوّامة": "Hover Tank", "مدفع العنكبوت": "Spider Cannon", "مقاتلة البلازما": "Plasma Fighter", "البلازما": "Plasma", "دروع طاقة • دبابات حوّامة • عنكبوت مدفعي": "Energy shields • Hover tanks • Spider cannons", "العدو هيكون من الجيشين التانيين": "Your enemy will be one of the other two armies", "عرين التطور البري": "Ground Evolution Den", "برج التطور الجوي": "Air Evolution Spire", " أولاً": " first", " وحدة": " units", " — المس مكان البناء": " — tap where to build", " — جاري البناء ": " — building ", " — سلاح ": " — Weapons ", " • دروع ": " • Armor ", "+10% دروع لكل مستوى": "+10% armor per level", "+15% ضرر لكل مستوى": "+15% damage per level", "</div><p>العدو سيقاتل بالجيش الآخر</p></div>": "</div><p>The enemy will fight with the other army</p></div>", "<br>🎯 مدى ": "<br>🎯 Range ", "<button data-r=\"human\"><img src=\"assets/player_command.png\"><b>البشر</b><span>دبابات • مدفعية • طائرات</span></button>": "<button data-r=\"human\"><img src=\"assets/player_command.png\"><b>Humans</b><span>Tanks • Artillery • Aircraft</span></button>", "<button data-r=\"organic\"><img src=\"assets/org_command.png\"><b>العضويون</b><span>وحوش • مخلوقات حصار • مقاتلات حية</span></button>": "<button data-r=\"organic\"><img src=\"assets/org_command.png\"><b>Organics</b><span>Beasts • Siege creatures • Living fliers</span></button>", "<div class=\"rbox\"><h2>اختر جيشك</h2><div class=\"rrow\">": "<div class=\"rbox\"><h2>Choose your army</h2><div class=\"rrow\">", "أسلحة الوحدات": "Unit Weapons", "أول هجوم للعدو بعد 3 دقائق — ابنِ قاعدتك!": "First enemy attack in 3 minutes — build your base!", "ابنِ ": "Build ", "ابنِ حظيرة جوية أولاً": "Build an Air Hangar first", "ابنِ قريباً من مبانيك": "Build closer to your buildings", "ابنِ مصنع مركبات أولاً": "Build a Vehicle Factory first", "اسحب صباعك حوالين الوحدات لتحديدها": "Drag your finger around units to select them", "اكتمل بناء ": "Construction complete: ", "الجواهر أو الغاز غير كافيين": "Not enough crystals or gas", "الحظيرة الجوية": "Air Hangar", "الحظيرة الجوية لسه بتتبني": "The Air Hangar is still being built", "الحظيرة الجوية مبنية بالفعل": "Air Hangar already built", "الدفاع الشائك": "Spine Defense", "العش": "Hive", "القائمة الرئيسية — اختر مبنى أو وحدة": "Main menu — choose a building or unit", "القيادة": "Command Center", "المدرّع الثقيل": "Heavy Armored Beast", "المس فتحة غاز فاضية": "Tap an empty gas vent", "المس فتحة غاز قريبة من قاعدتك": "Tap a gas vent near your base", "المس مكاناً على المنصة قريباً من مبانيك": "Tap a spot on the platform near your buildings", "المستخرج": "Extractor", "المستخرج على فتحة غاز": "Extractor on gas vent", "المستوى ": "Level ", "المقاتل الجوي": "Sky Flyer", "المكان مشغول بالموارد": "That spot is taken by resources", "المكان مشغول بمبنى آخر": "That spot is taken by another building", "الوحدات الأرضية لا تمشي في الفضاء": "Ground units can't walk into space", "انتصار! تم تدمير قاعدة العدو — انقر لإعادة اللعب": "Victory! Enemy base destroyed — tap to play again", "انتظر حتى يكتمل بناء ": "Wait until construction finishes: ", "برج الحضنة": "Brood Spire", "برج صواريخ": "Missile Turret", "بركة التفريخ": "Spawning Pool", "تحرك هجومي شامل نحو العدو": "All-out attack on the enemy", "تدريع الهياكل": "Hull Plating", "تم بناء ": "Built: ", "تم تجهيز ": "Ready: ", "تم تحديد ": "Selected ", "تم تحديد: ": "Selected: ", "جاري بناء ": "Building ", "جندي مشاة": "Infantry", "حاصد موارد": "Harvester", "حظيرة جوية": "Air Hangar", "دبابة قتالية": "Battle Tank", "دروع الوحدات": "Unit Armor", "سقطت قاعدتك — انقر لإعادة المحاولة": "Your base has fallen — tap to try again", "صواريخ جو-جو": "Air-to-Air Missiles", "عامل جمع": "Drone", "فتحة الغاز بعيدة عن قاعدتك": "That gas vent is too far from your base", "قاذفة جوية": "Bomber", "قاذفة صواريخ": "Missile Launcher", "قاذفة صواريخ جوية": "Missile Bomber", "مخلوق الحصار": "Siege Creature", "مدرّع ثقيل": "Heavy Armor", "مركز الترقية البري": "Ground Upgrade Center", "مركز الترقية الجوي": "Air Upgrade Center", "مصفاة الغاز": "Gas Refinery", "مصفاة على فتحة غاز": "Refinery on gas vent", "مصنع المركبات": "Vehicle Factory", "مصنع المركبات مبني بالفعل": "Vehicle Factory already built", "مصنع مركبات": "Vehicle Factory", "مقاتلة جوية": "Fighter Jet", "منطاد قاذف": "Bomber Zeppelin", "منطاد قاذف قنابل": "Bomber Zeppelin", "هجوم!": "Attack!", "هذا المكان خارج المنصة": "That spot is off the platform", "وحش الهجوم": "Assault Beast", "وضع التحريك": "Move mode", "⚔<div>هجوم</div>": "⚔<div>Attack</div>", "⚠ العدو يستعد للهجوم!": "⚠ The enemy is preparing to attack!", "✈ ترقية القوات الجوية": "✈ Air Forces Upgrades", "✋<div>توقف</div>": "✋<div>Stop</div>", "✖<div>إلغاء البناء</div>": "✖<div>Cancel build</div>", "✖<div>إلغاء التحديد</div>": "✖<div>Deselect</div>", "✖<div>إلغاء</div>": "✖<div>Cancel</div>", "⭐ أقصى مستوى": "⭐ Max level", "🏠<div>رجوع للقاعدة</div>": "🏠<div>Back to base</div>", "🔬<div>شاشة الترقية</div>": "🔬<div>Upgrades</div>", "🛡 ترقية القوات البرية": "🛡 Ground Forces Upgrades", "الجيش": "Army", "قاعدتي": "My Base", "لا يوجد تحديد": "Nothing selected", "هجوم": "Attack", "⬚ تحديد": "⬚ Select"};
function T(s) { return LANG === 'ar' ? s : (I18N_EN[s] !== undefined ? I18N_EN[s] : s); }
(function () {
  var h = document.documentElement; h.lang = LANG; h.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  var ids = { btnBase: 'قاعدتي', btnBox: '⬚ تحديد', btnSelectAll: 'الجيش', btnAttackAll: 'هجوم', selTitle: 'لا يوجد تحديد' };
  for (var k in ids) { var el = document.getElementById(k); if (el) el.textContent = T(ids[k]); }
})();
// ---- Nile Safe Studio intro (video, falls back to the logo) ----
(function () {
  var ov = document.getElementById('nssIntro'), v = document.getElementById('nssVid');
  if (!ov) return;
  var done = false;
  function end() { if (done) return; done = true; try { v.pause(); } catch (e) {} ov.style.transition = 'opacity .5s'; ov.style.opacity = '0'; setTimeout(function () { ov.remove(); }, 520); }
  function logo() { if (done) return; ov.innerHTML = '<img src="assets/nss_logo.jpg">'; setTimeout(end, 2800); }
  ov.addEventListener('click', end);
  v.addEventListener('ended', end);
  v.addEventListener('error', logo);
  var p = v.play();
  if (p && p.catch) p.catch(function () { v.muted = true; var q = v.play(); if (q && q.catch) q.catch(logo); });
  setTimeout(end, 10000);
})();
(function () {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (!canvas || !ctx) return;

  const S = 1.5; // map scale (map is 50% bigger than the original design)
  const WORLD_W = 2400 * S;
  const WORLD_H = 1400 * S;

  const HIGH_GROUNDS = [
    { x: 380 * S, y: 180 * S, w: 600 * S, h: 470 * S },
    { x: 1480 * S, y: 560 * S, w: 680 * S, h: 300 * S }
  ];

  const RAMPS = [
    { x: 820 * S, y: 380 * S, w: 300 * S, h: 280 * S },
    { x: 1200 * S, y: 880 * S, w: 220 * S, h: 280 * S }
  ];

  const STARS = [];
  for (let i = 0; i < 160; i++) {
    STARS.push({
      x: (i * 397) % WORLD_W,
      y: (i * 251) % WORLD_H,
      r: (i % 3 === 0) ? 1.8 : 1.0,
      a: 0.25 + ((i * 17) % 60) / 100
    });
  }

  // Supported sprite keys for custom assets (supports .png, .webp, and .jpg)
  const ASSET_KEYS = [
    'map',
    'crystal_node',
    'gas_vent',
    'player_command',
    'player_factory',
    'player_hangar',
    'player_refinery',
    'player_turret',
    'player_tank',
    'player_artillery',
    'player_harvester',
    'player_fighter',
    'player_bomber',
    'player_zeppelin',
    'player_marine', 'enemy_marine',
    'player_lab_ground', 'player_lab_air', 'enemy_lab_ground', 'enemy_lab_air',
    'org_lab_ground', 'org_lab_air', 'orgE_lab_ground', 'orgE_lab_air',
    'pla_command','pla_factory','pla_hangar','pla_refinery','pla_turret','pla_lab_ground','pla_lab_air','pla_harvester','pla_marine','pla_tank','pla_artillery','pla_fighter','plaE_command','plaE_factory','plaE_hangar','plaE_refinery','plaE_turret','plaE_lab_ground','plaE_lab_air','plaE_harvester','plaE_marine','plaE_tank','plaE_artillery','plaE_fighter',
    'enemy_command',
    'enemy_factory',
    'enemy_turret',
    'enemy_tank',
    'enemy_fighter',
    'enemy_zeppelin',
    'enemy_refinery',
    'enemy_hangar',
    'enemy_artillery',
    'enemy_harvester',
    'enemy_bomber',
    'org_command', 'orgE_command',
    'org_factory', 'orgE_factory',
    'org_hangar', 'orgE_hangar',
    'org_refinery', 'orgE_refinery',
    'org_turret', 'orgE_turret',
    'org_harvester', 'orgE_harvester',
    'org_raptor', 'orgE_raptor',
    'org_armored', 'orgE_armored',
    'org_siege', 'orgE_siege',
    'org_flyer', 'orgE_flyer',
  ];

  // walkable platform mask (60x35 cells of 40px) traced from the map picture
  const MASK = '000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000000000011111111110000000000000000000000000000000000000000000001111111111111111100000000000000000000000000000000000111111111111111111111111111000000000000000000000000000000000111111111111111111111111111100000000000000000000000000000000111111111111111111111111111110000000000000000000000000000111111111111111111111111111111111010000000000000000000000000111111111111111111111111111111111111000000000000110000000000111111111111111111111111111111111111000000000001110000000001111111111111111111111111111111111111101100000011110000000011111111111111111111111111111111111111111111000111110000000011111111111111111111111111111111111111111111111111110000000111111111111111111111111111111111111111111111111111110000011111111111111111111111111111111111111111111111111111100000111111111111111111111111111111111111111111111111111111000000111111111111111111111111111111111111111111111111111111000000111111111111111111111111111111111111111111111111111110000000011111111111111111111111111111111111111111111111111000000000001111111111111111111111111111111111111111111111111000000000000111111111111111111111111111111111111111111111111000000000000001111111111111111111111111111111111111000000000000000000000000111111111111111111111111111111111100000000000000000000000000011111111111111111111111111111000000000000000000000000000000000111111111111111111111111110000000000000000000000000000000000011111111111111111111111100000000000000000000000000000000000001100111111111111111111000000000000000000000000000000000000000000001111111111111111000000000000000000000000000000000000000000000111111111111111100000000000000000000000000000000000000000000001111111111111000000000000000000000000000000000000000000000000011111111100000000000000000000000000000000000000000000000000001101110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
  const MC = 40 * S, MW = 60, MH = 35;
  function onPlatform(x, y) { const cx = Math.floor(x / MC), cy = Math.floor(y / MC); if (cx < 0 || cy < 0 || cx >= MW || cy >= MH) return false; return MASK.charCodeAt(cy * MW + cx) === 49; }
  function areaOnPlatform(x, y, r) { return onPlatform(x, y) && onPlatform(x - r, y) && onPlatform(x + r, y) && onPlatform(x, y - r * 0.6) && onPlatform(x, y + r * 0.6); }
  const BUILD_TIME = { refinery: 8, turret: 7, factory: 12, hangar: 14, command: 20, lab_ground: 13, lab_air: 15 };
  const UPG = { player: { ground: { dmg: 0, arm: 0 }, air: { dmg: 0, arm: 0 } }, enemy: { ground: { dmg: 0, arm: 0 }, air: { dmg: 0, arm: 0 } } };
  const UPG_MAX = 3;
  function upMul(f, air) { return 1 + 0.15 * UPG[f][air ? 'air' : 'ground'].dmg; }
  function armMul(f, air) { return 1 + 0.10 * UPG[f][air ? 'air' : 'ground'].arm; }
  const BUILD_RANGE = 380; // how far from your own buildings you may place a new one
  function canPlace(faction, type, x, y) {
    const r = type === 'turret' ? 34 : 50;
    if (!areaOnPlatform(x, y, r)) return T('هذا المكان خارج المنصة');
    const own = state.buildings.filter(function (b) { return b.faction === faction; });
    if (!own.some(function (b) { return Math.hypot(b.x - x, b.y - y) < BUILD_RANGE; })) return T('ابنِ قريباً من مبانيك');
    if (state.buildings.some(function (b) { return Math.hypot(b.x - x, b.y - y) < b.radius + r + 6; })) return T('المكان مشغول بمبنى آخر');
    if (type !== 'refinery' && state.crystalNodes.concat(state.gasVents).some(function (n) { return Math.hypot(n.x - x, n.y - y) < r + 34; })) return T('المكان مشغول بالموارد');
    return null;
  }
  function findSpot(faction, type, near) {
    for (let ring = 120; ring < 420; ring += 30) {
      for (let k = 0; k < 16; k++) {
        const a = k / 16 * Math.PI * 2 + ring;
        const x = near.x + Math.cos(a) * ring, y = near.y + Math.sin(a) * ring * 0.75;
        if (!canPlace(faction, type, x, y)) return { x: x, y: y };
      }
    }
    return null;
  }
  function consoleH() { return window.innerHeight > window.innerWidth ? Math.round(Math.max(230, Math.min(320, window.innerHeight * 0.31))) : Math.round(Math.max(130, Math.min(190, window.innerHeight * 0.3))); }
  function viewH() { return window.innerHeight - consoleH(); }
  // camera zoom: <1 shows more of the map. Default depends on orientation; pinch / wheel to change.
  let ZOOM = null;
  function Z() { if (ZOOM === null) ZOOM = window.innerHeight > window.innerWidth ? 0.55 : 0.6; return ZOOM; }
  function VW() { return window.innerWidth / Z(); }
  function VH() { return viewH() / Z(); }
  function clampCam() { state.camX = Math.max(0, Math.min(Math.max(0, WORLD_W - VW()), state.camX)); state.camY = Math.max(0, Math.min(Math.max(0, WORLD_H - VH()), state.camY)); }
  function setZoom(nz, sx, sy) {
    const minZ = Math.max(0.35, window.innerWidth / WORLD_W, viewH() / WORLD_H), maxZ = 1.3;
    nz = Math.max(minZ, Math.min(maxZ, nz)); const oz = Z();
    const wx = state.camX + sx / oz, wy = state.camY + sy / oz;
    ZOOM = nz; state.camX = wx - sx / nz; state.camY = wy - sy / nz; clampCam();
  }
  // ===== two races: humans (machines) and organics (creatures) =====
  const RACE = { player: 'human', enemy: 'organic' };
  const ORG_SPRITE = { command: 'command', factory: 'factory', hangar: 'hangar', refinery: 'refinery', turret: 'turret', harvester: 'harvester', tank: 'raptor', armored: 'armored', artillery: 'siege', fighter: 'flyer', lab_ground: 'lab_ground', lab_air: 'lab_air' };
  const ORG_LABEL = { command: T('العش'), factory: T('بركة التفريخ'), hangar: T('برج الحضنة'), refinery: T('المستخرج'), turret: T('الدفاع الشائك'),
    harvester: T('عامل جمع'), tank: T('وحش الهجوم'), armored: T('المدرّع الثقيل'), artillery: T('مخلوق الحصار'), fighter: T('المقاتل الجوي'), lab_ground: T('عرين التطور البري'), lab_air: T('برج التطور الجوي') };
  function spriteFor(faction, type) {
    if (RACE[faction] === 'plasma') return (faction === 'player' ? 'pla_' : 'plaE_') + type;
    if (RACE[faction] === 'organic') return (faction === 'player' ? 'org_' : 'orgE_') + (ORG_SPRITE[type] || 'raptor');
    return faction + '_' + type;
  }
  const PLA_LABEL = { command: T('مركز البلازما'), factory: T('مصنع البلازما'), hangar: T('مهبط النجوم'), refinery: T('مكثّف البلازما'), turret: T('برج الطاقة'),
    lab_ground: T('معبد التطور البري'), lab_air: T('برج البلورة الجوي'), harvester: T('جامع البلورات'), marine: T('جنود البلازما'), tank: T('دبابة حوّامة'), artillery: T('مدفع العنكبوت'), fighter: T('مقاتلة البلازما') };
  function labelFor(faction, type, def) { return RACE[faction] === 'organic' ? (ORG_LABEL[type] || def) : RACE[faction] === 'plasma' ? (PLA_LABEL[type] || def) : def; }
  const HARV_CAP = 50, HARV_RATE = 14; // crystals per trip, crystals per second while mining
  const DIFFS = { easy: { first: 240, spawn: 22, maxE: 4, wave: 46, hp: 0.85, upg: 1.5 }, normal: { first: 180, spawn: 16, maxE: 6, wave: 35, hp: 1, upg: 1 }, hard: { first: 135, spawn: 11, maxE: 9, wave: 26, hp: 1.2, upg: 0.7 } };
  let DIFF = 'normal'; try { DIFF = localStorage.getItem('gw_diff') || 'normal'; } catch (e) {}
  if (!DIFFS[DIFF]) DIFF = 'normal';
  function D() { return DIFFS[DIFF]; }
  const STORE_ID = 'com.nilesafestudio.commandstrike.starfront';
  const SUPPORT_MAIL = 'eng.khaled.musician@gmail.com';
  // which way each sprite faces in its picture (L = left, R = right)
  const FACING = { player_artillery: 'R', player_marine: 'R', enemy_marine: 'R', enemy_artillery: 'R', org_raptor: 'R', org_harvester: 'R', org_flyer: 'R', orgE_armored: 'R', orgE_flyer: 'R' };
  const sprites = {};
  const EXTS = ['png', 'webp', 'jpg'];

  for (const key of ASSET_KEYS) {
    const img = new Image();
    img.loaded = false;
    img.extIndex = 0;
    img.basePrefix = key === 'map' ? 'map_space_platform' : key;

    img.onload = function () {
      img.loaded = true;
    };

    img.onerror = function () {
      img.extIndex += 1;
      if (img.extIndex < EXTS.length) {
        img.src = './assets/' + img.basePrefix + '.' + EXTS[img.extIndex];
      } else if (!img.dataset.relFallback) {
        img.dataset.relFallback = '1';
        img.extIndex = 0;
        img.src = 'assets/' + img.basePrefix + '.' + EXTS[0];
      }
    };

    img.src = './assets/' + img.basePrefix + '.' + EXTS[0];
    sprites[key] = img;
  }

  const state = {
    crystals: 650,
    gas: 180,
    camX: 120,
    camY: 120,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    movedDuringTouch: false,
    selectedIds: [],
    crystalNodes: [],
    gasVents: [],
    units: [],
    buildings: [],
    projectiles: [],
    bombs: [],
    tracers: [],
    explosions: [],
    enemySpawnTimer: -90, // Grace period: enemy starts producing after ~1.5 min
    enemyWaveTimer: 0,
    resourceTimer: 0,
    time: 0,
    gameOver: null
  };

  function resize() {
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  function showBanner(text) {
    const el = document.getElementById('statusBanner');
    if (!el) return;
    el.textContent = text;
    el.style.display = 'block';
    clearTimeout(showBanner._t);
    showBanner._t = setTimeout(function () { el.style.display = 'none'; }, 2400);
  }

  let nextId = 1;
  function uid() { return nextId++; }

  function getElevationBonus(x, y) {
    for (const hg of HIGH_GROUNDS) {
      if (x >= hg.x && x <= hg.x + hg.w && y >= hg.y && y <= hg.y + hg.h) {
        return 1.2;
      }
    }
    return 1.0;
  }

  function addBuilding(faction, type, x, y) {
    const specs = {
      command:  { hp: 2400, radius: 58, range: 240, dmg: 22, cd: 1.05, sprite: faction + '_command',  label: T('القيادة'),        weapon: 'bullets' },
      factory:  { hp: 1250, radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_factory',  label: T('مصنع المركبات'),  weapon: 'none' },
      hangar:   { hp: 1150, radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_hangar',   label: T('الحظيرة الجوية'), weapon: 'none' },
      refinery: { hp: 1050, radius: 46, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_refinery', label: T('مصفاة الغاز'),    weapon: 'none' },
      lab_ground: { hp: 1000, radius: 48, range: 0, dmg: 0, cd: 1.0, sprite: faction + '_lab_ground', label: T('مركز الترقية البري'), weapon: 'none' },
      lab_air:  { hp: 1000, radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_lab_air',  label: T('مركز الترقية الجوي'), weapon: 'none' },
      turret:   { hp: 920,  radius: 34, range: 310, dmg: 28, cd: 0.72, sprite: faction + '_turret',   label: T('برج صواريخ'),     weapon: 'missile' }
    };
    const s = specs[type] || specs.turret;
    state.buildings.push({
      id: uid(), faction, type, x, y,
      hp: s.hp, maxHp: s.hp,
      radius: s.radius, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
      angle: faction === 'player' ? 0 : Math.PI,
      spriteKey: s.sprite, label: s.label, weapon: s.weapon,
      build: 0, buildT: 0
    });
    { const nb0 = state.buildings[state.buildings.length - 1]; nb0.spriteKey = spriteFor(faction, type); nb0.label = labelFor(faction, type, nb0.label); }
    const nb = state.buildings[state.buildings.length - 1];
    if (state.time > 0.5 && BUILD_TIME[type]) { nb.buildT = BUILD_TIME[type]; nb.build = 0; nb.hp = Math.round(nb.maxHp * 0.1); }
    return nb;
  }

  function addUnit(faction, type, x, y) {
    const specs = {
      harvester: { hp: 360, speed: 102, range: 0,   dmg: 0,  cd: 1.0,  radius: 22, air: false, sprite: faction + '_harvester', label: T('حاصد موارد'),        weapon: 'none' },
      marine:    { hp: 230, speed: 96,  range: 190, dmg: 13, cd: 0.45, radius: 16, air: false, sprite: faction + '_marine',    label: T('جندي مشاة'),         weapon: 'bullets' },
      tank:      { hp: 580, speed: 112, range: 225, dmg: 30, cd: 0.75, radius: 26, air: false, sprite: faction + '_tank',      label: T('دبابة قتالية'),      weapon: 'bullets' },
      artillery: { hp: 410, speed: 80,  range: 375, dmg: 54, cd: 1.65, radius: 26, air: false, sprite: faction + '_artillery', label: T('قاذفة صواريخ'),      weapon: 'missile' },
      fighter:   { hp: 340, speed: 175, range: 245, dmg: 24, cd: 0.55, radius: 24, air: true,  sprite: faction + '_fighter',   label: T('مقاتلة جوية'),       weapon: 'bullets' },
      bomber:    { hp: 480, speed: 125, range: 235, dmg: 58, cd: 1.45, radius: 28, air: true,  sprite: faction + '_bomber',    label: T('قاذفة صواريخ جوية'), weapon: 'missile' },
      armored:   { hp: 950, speed: 78,  range: 150, dmg: 46, cd: 1.15, radius: 30, air: false, sprite: faction + '_armored',   label: T('مدرّع ثقيل'),        weapon: 'bullets' },
      zeppelin:  { hp: 780, speed: 68,  range: 240, dmg: 44, cd: 2.1,  radius: 36, air: true,  sprite: faction + '_zeppelin',  label: T('منطاد قاذف قنابل'),  weapon: 'bomb_drop' }
    };
    const s = specs[type] || specs.tank;
    state.units.push({
      id: uid(), faction, type, x, y,
      tx: x, ty: y,
      angle: faction === 'player' ? 0.35 : Math.PI + 0.35,
      hp: s.hp, maxHp: s.hp,
      speed: s.speed, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
      radius: s.radius, air: s.air,
      spriteKey: s.sprite, label: s.label, weapon: s.weapon
    });
    { const nu = state.units[state.units.length - 1]; const hm = armMul(faction, nu.air) * (faction === 'enemy' ? D().hp : 1); nu.maxHp = Math.round(nu.maxHp * hm); nu.hp = nu.maxHp; }
    { const nu = state.units[state.units.length - 1]; nu.spriteKey = spriteFor(faction, type); nu.label = labelFor(faction, type, nu.label); }
  }

  function initResources() {
    // bases sit on the two high plateaus with their resources right next to them
    state.crystalNodes = [
      { id: uid(), x: 480 * S,  y: 330 * S, amount: 3000 },
      { id: uid(), x: 470 * S,  y: 480 * S, amount: 3000 },
      { id: uid(), x: 1150 * S, y: 780 * S, amount: 4000 },
      { id: uid(), x: 1230 * S, y: 840 * S, amount: 4000 },
      { id: uid(), x: 2000 * S, y: 660 * S, amount: 3000 },
      { id: uid(), x: 2050 * S, y: 770 * S, amount: 3000 }
    ];

    state.gasVents = [
      { id: uid(), x: 820 * S,  y: 300 * S, gasLeft: 3000, hasRefinery: false, owner: null },
      { id: uid(), x: 1250 * S, y: 640 * S, gasLeft: 4000, hasRefinery: false, owner: null },
      { id: uid(), x: 1680 * S, y: 780 * S, gasLeft: 3000, hasRefinery: false, owner: null }
    ];
  }

  function centerOnPlayerBase() {
    const cmd = state.buildings.find(function (b) { return b.faction === 'player' && b.type === 'command'; });
    if (cmd) {
      state.camX = cmd.x - VW() * 0.4; state.camY = cmd.y - VH() * 0.5; clampCam();
    }
  }

  function initMatch() {
    state.crystals = 650;
    state.gas = 180;
    state.units = [];
    state.buildings = [];
    state.projectiles = [];
    state.bombs = [];
    state.tracers = [];
    state.explosions = [];
    state.selectedIds = [];
    state.enemySpawnTimer = -90;
    state.time = 0;
    state.warned = false;
    state.enemyWaveTimer = 0;
    state.resourceTimer = 0;
    state.gameOver = null;

    initResources();

    // Each side starts with only its command centre and one harvester (build everything yourself)
    addBuilding('player', 'command', 650 * S, 430 * S);
    addUnit('player', 'harvester', 620 * S, 520 * S);
    addBuilding('enemy', 'command', 1850 * S, 720 * S);
    addUnit('enemy', 'harvester', 1800 * S, 800 * S);
    state.placing = null;
    for (const f of ['player', 'enemy']) for (const k of ['ground', 'air']) { UPG[f][k].dmg = 0; UPG[f][k].arm = 0; } state._eLabs = false; closeUpg();
    state.enemyPlan = [[20, 'refinery'], [45, 'factory'], [75, 'turret'], [110, 'hangar'], [150, 'turret'], [200, 'turret'], [260, 'factory']];

    centerOnPlayerBase();
  }

  const ACTIONS = [
    { label: T('مصفاة على فتحة غاز'), costC: 120, costG: 0,   kind: 'build_refinery' },
    { label: T('برج صواريخ'),         costC: 110, costG: 30,  kind: 'build', type: 'turret' },
    { label: T('مصنع مركبات'),        costC: 180, costG: 60,  kind: 'build', type: 'factory' },
    { label: T('حظيرة جوية'),         costC: 220, costG: 90,  kind: 'build', type: 'hangar' },
    { label: T('مركز الترقية البري'), costC: 160, costG: 80,  kind: 'build', type: 'lab_ground' },
    { label: T('مركز الترقية الجوي'), costC: 200, costG: 100, kind: 'build', type: 'lab_air' },
    { label: T('حاصد موارد'),         costC: 75,  costG: 15,  kind: 'unit',  type: 'harvester' },
    { label: T('جندي مشاة'),          costC: 55,  costG: 0,   kind: 'unit',  type: 'marine' },
    { label: T('دبابة قتالية'),       costC: 130, costG: 35,  kind: 'unit',  type: 'tank' },
    { label: T('قاذفة صواريخ'),       costC: 190, costG: 65,  kind: 'unit',  type: 'artillery' },
    { label: T('مقاتلة جوية'),        costC: 150, costG: 45,  kind: 'unit',  type: 'fighter' },
    { label: T('قاذفة صواريخ جوية'),  costC: 240, costG: 80,  kind: 'unit',  type: 'bomber' },
    { label: T('منطاد قاذف قنابل'),   costC: 340, costG: 140, kind: 'unit',  type: 'zeppelin' }
  ];
  const ACTIONS_HUMAN = ACTIONS.slice();
  const ACTIONS_ORG = [
    { label: T('المستخرج على فتحة غاز'), costC: 120, costG: 0,  kind: 'build_refinery' },
    { label: T('الدفاع الشائك'),  costC: 110, costG: 30,  kind: 'build', type: 'turret' },
    { label: T('بركة التفريخ'),   costC: 180, costG: 60,  kind: 'build', type: 'factory' },
    { label: T('برج الحضنة'),     costC: 220, costG: 90,  kind: 'build', type: 'hangar' },
    { label: T('عامل جمع'),       costC: 75,  costG: 15,  kind: 'unit',  type: 'harvester' },
    { label: T('وحش الهجوم'),     costC: 120, costG: 30,  kind: 'unit',  type: 'tank' },
    { label: T('المدرّع الثقيل'),  costC: 220, costG: 70,  kind: 'unit',  type: 'armored' },
    { label: T('مخلوق الحصار'),   costC: 200, costG: 70,  kind: 'unit',  type: 'artillery' },
    { label: T('عرين التطور البري'), costC: 160, costG: 80,  kind: 'build', type: 'lab_ground' },
    { label: T('برج التطور الجوي'), costC: 200, costG: 100, kind: 'build', type: 'lab_air' },
    { label: T('المقاتل الجوي'),   costC: 160, costG: 50,  kind: 'unit',  type: 'fighter' }
  ];
  const ACTIONS_PLA = [
    { label: T('مكثّف البلازما') , costC: 120, costG: 0,   kind: 'build_refinery' },
    { label: T('برج الطاقة'),     costC: 115, costG: 30,  kind: 'build', type: 'turret' },
    { label: T('مصنع البلازما'),  costC: 185, costG: 60,  kind: 'build', type: 'factory' },
    { label: T('مهبط النجوم'),    costC: 220, costG: 90,  kind: 'build', type: 'hangar' },
    { label: T('جامع البلورات'),  costC: 75,  costG: 15,  kind: 'unit',  type: 'harvester' },
    { label: T('جنود البلازما'),  costC: 65,  costG: 5,   kind: 'unit',  type: 'marine' },
    { label: T('دبابة حوّامة'),   costC: 140, costG: 40,  kind: 'unit',  type: 'tank' },
    { label: T('مدفع العنكبوت'),  costC: 200, costG: 70,  kind: 'unit',  type: 'artillery' },
    { label: T('معبد التطور البري'), costC: 160, costG: 80, kind: 'build', type: 'lab_ground' },
    { label: T('برج البلورة الجوي'), costC: 200, costG: 100, kind: 'build', type: 'lab_air' },
    { label: T('مقاتلة البلازما'), costC: 160, costG: 50,  kind: 'unit',  type: 'fighter' }
  ];
  function setRace(r) {
    RACE.player = r; const others = ['human', 'organic', 'plasma'].filter(function (x) { return x !== r; }); RACE.enemy = others[Math.floor(Math.random() * others.length)];
    ACTIONS.length = 0; (r === 'human' ? ACTIONS_HUMAN : r === 'plasma' ? ACTIONS_PLA : ACTIONS_ORG).forEach(function (a) { ACTIONS.push(a); });
  }

  function getSpawnPoint(faction, preferAir) {
    const hub = state.buildings.find(function (b) {
      return b.faction === faction && (preferAir ? b.type === 'hangar' : b.type === 'factory');
    }) || state.buildings.find(function (b) { return b.faction === faction; });
    if (!hub) return { x: 450, y: 400 };
    const angle = Math.random() * Math.PI * 2;
    return {
      x: Math.max(80, Math.min(WORLD_W - 80, hub.x + Math.cos(angle) * 78)),
      y: Math.max(80, Math.min(WORLD_H - 80, hub.y + Math.sin(angle) * 78))
    };
  }

  function executeAction(act) {
    if (state.gameOver) return;
    if (state.crystals < act.costC || state.gas < act.costG) {
      showBanner(T('الجواهر أو الغاز غير كافيين'));
      return;
    }

    if (act.kind === 'build_refinery' || act.kind === 'build') {
      const mine = state.buildings.filter(function (b) { return b.faction === 'player'; });
      const busy = mine.find(function (b) { return b.buildT > 0; });
      if (busy) { showBanner(T('انتظر حتى يكتمل بناء ') + busy.label + ' (' + Math.round(busy.build * 100) + '%)'); return; }
      const done = function (t) { return mine.some(function (b) { return b.type === t && !b.buildT; }); };
      const NEED = { factory: ['refinery', T('مصفاة الغاز')], hangar: ['factory', T('مصنع المركبات')], turret: ['refinery', T('مصفاة الغاز')], lab_ground: ['factory', T('مصنع المركبات')], lab_air: ['hangar', T('الحظيرة الجوية')] };
      const need = act.type && NEED[act.type];
      if (need && !done(need[0])) { showBanner(T('ابنِ ') + labelFor('player', need[0], need[1]) + T(' أولاً')); return; }
      state.placing = act;
      showBanner(act.kind === 'build_refinery' ? T('المس فتحة غاز قريبة من قاعدتك') : T('المس مكاناً على المنصة قريباً من مبانيك'));
      return;
    }

    const cmd = state.buildings.find(function (b) { return b.faction === 'player'; });
    if (!cmd) return;

    if (false) {
      if (act.type === 'factory' && state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'factory'; })) {
        showBanner(T('مصنع المركبات مبني بالفعل'));
        return;
      }
      if (act.type === 'hangar' && state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'hangar'; })) {
        showBanner(T('الحظيرة الجوية مبنية بالفعل'));
        return;
      }
      state.crystals -= act.costC;
      state.gas -= act.costG;
      const angle = state.buildings.length * 1.15;
      const bx = Math.max(220, Math.min(WORLD_W - 220, cmd.x + Math.cos(angle) * 150));
      const by = Math.max(200, Math.min(WORLD_H - 200, cmd.y + Math.sin(angle) * 140));
      addBuilding('player', act.type, bx, by);
      showBanner(T('تم بناء ') + act.label);
    } else {
      const isAir = ['fighter', 'bomber', 'zeppelin'].includes(act.type);
      if (!isAir && act.type !== 'harvester' && !state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'factory' && !b.buildT; })) {
        showBanner(T('ابنِ مصنع مركبات أولاً'));
        return;
      }
      if (isAir && !state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'hangar'; })) {
        showBanner(T('ابنِ حظيرة جوية أولاً'));
        return;
      }
      state.crystals -= act.costC;
      state.gas -= act.costG;
      const ready = state.buildings.filter(function (b) { return b.faction === 'player' && !b.buildT; });
      if (isAir && !ready.some(function (b) { return b.type === 'hangar'; })) { state.crystals += act.costC; state.gas += act.costG; showBanner(T('الحظيرة الجوية لسه بتتبني')); return; }
      const sp = getSpawnPoint('player', isAir);
      addUnit('player', act.type, sp.x, sp.y);
      showBanner(T('تم تجهيز ') + act.label);
    }
  }

  // ===================== StarCraft-style console =====================
  state.selBld = null; state.boxMode = false; state.box = null;
  const PRODUCE_H = { command: ['harvester'], factory: ['marine', 'tank', 'artillery'], hangar: ['fighter', 'bomber', 'zeppelin'] };
  const PRODUCE_O = { command: ['harvester'], factory: ['tank', 'armored', 'artillery'], hangar: ['fighter'] };
  const PRODUCE_P = { command: ['harvester'], factory: ['marine', 'tank', 'artillery'], hangar: ['fighter'] };
  const PRODUCE = new Proxy({}, { get: function (o, k) { return (RACE.player === 'organic' ? PRODUCE_O : RACE.player === 'plasma' ? PRODUCE_P : PRODUCE_H)[k]; } });
  const actByType = function (t) { return ACTIONS.find(function (a) { return a.type === t; }); };
  function imgSrc(key) { const im = sprites[key]; return im && im.loaded ? im.src : ''; }
  function cmdButton(html, cls, fn) { const b = document.createElement('button'); b.className = 'cb ' + (cls || ''); b.innerHTML = html; b.onclick = function (e) { e.stopPropagation(); fn(); }; return b; }
  function actBtn(act) {
    const key = spriteFor('player', act.kind === 'build_refinery' ? 'refinery' : act.type);
    const poor = state.crystals < act.costC || state.gas < act.costG;
    return cmdButton((imgSrc(key) ? '<img src="' + imgSrc(key) + '">' : '') + '<div>' + act.label + '</div><div class="c">💎' + act.costC + ' 🟢' + act.costG + '</div>',
      (poor ? 'lock ' : '') + (state.placing === act ? 'on' : ''), function () { executeAction(act); renderConsole(true); });
  }
  const UINFO = { marine: [13, 230], tank: [30, 580], armored: [46, 950], artillery: [54, 410], fighter: [24, 340], bomber: [58, 480], zeppelin: [44, 780] };
  const UNAME = { marine: T('جندي مشاة'), tank: T('دبابة قتالية'), artillery: T('قاذفة صواريخ'), fighter: T('مقاتلة جوية'), bomber: T('قاذفة جوية'), zeppelin: T('منطاد قاذف') };
  var upgCat = null; window.__scUpg = function (k) { openUpg(k); };
  function closeUpg() { const o = document.getElementById('upgOv'); if (o) o.style.display = 'none'; if (upgCat) { upgCat = null; state.paused = false; } }
  function openUpg(k) { upgCat = k; state.paused = true; drawUpg(); }
  function buyUpg(k, track) {
    const P = UPG.player[k], lv = P[track]; if (lv >= UPG_MAX) return;
    const cC = 150 * (lv + 1), cG = 100 * (lv + 1);
    if (state.crystals < cC || state.gas < cG) { showBanner(T('الجواهر أو الغاز غير كافيين')); return; }
    state.crystals -= cC; state.gas -= cG; P[track]++;
    if (track === 'arm') state.units.forEach(function (u) { if (u.faction === 'player' && !!u.air === (k === 'air')) { const r = (1 + 0.10 * P.arm) / (1 + 0.10 * (P.arm - 1)); u.maxHp = Math.round(u.maxHp * r); u.hp = Math.min(u.maxHp, u.hp * r); } });
    try { if (typeof sfx === 'function') sfx('upgrade'); } catch (e) {}
    drawUpg(); renderConsole(true);
  }
  function drawUpg() {
    let o = document.getElementById('upgOv');
    if (!o) { o = document.createElement('div'); o.id = 'upgOv'; document.body.appendChild(o); o.addEventListener('click', function (e) { if (e.target === o) closeUpg(); }); }
    const k = upgCat, P = UPG.player[k], air = k === 'air';
    const org = RACE.player === 'organic';
    const pla = RACE.player === 'plasma';
    const list = pla ? (air ? ['fighter'] : ['marine', 'tank', 'artillery']) : org ? (air ? ['fighter'] : ['tank', 'armored', 'artillery']) : (air ? ['fighter', 'bomber', 'zeppelin'] : ['marine', 'tank', 'artillery']);
    const dM = 1 + 0.15 * P.dmg, hM = 1 + 0.10 * P.arm, dN = 1 + 0.15 * Math.min(UPG_MAX, P.dmg + 1), hN = 1 + 0.10 * Math.min(UPG_MAX, P.arm + 1);
    let units = '';
    list.forEach(function (t) {
      const src = imgSrc(spriteFor('player', t)), inf = UINFO[t];
      units += '<div class="uu"><div class="ui">' + (src ? '<img src="' + src + '">' : '') + '</div><b>' + labelFor('player', t, UNAME[t]) + '</b>' +
        '<div class="st">⚔ ' + Math.round(inf[0] * dM) + (P.dmg < UPG_MAX ? ' <i>→ ' + Math.round(inf[0] * dN) + '</i>' : '') + '</div>' +
        '<div class="st">🛡 ' + Math.round(inf[1] * hM) + (P.arm < UPG_MAX ? ' <i>→ ' + Math.round(inf[1] * hN) + '</i>' : '') + '</div></div>';
    });
    function card(track, icon, name, desc) {
      const lv = P[track], max = lv >= UPG_MAX, cC = 150 * (lv + 1), cG = 100 * (lv + 1), poor = state.crystals < cC || state.gas < cG;
      let pips = ''; for (let i = 0; i < UPG_MAX; i++) pips += '<span class="' + (i < lv ? 'on' : '') + '"></span>';
      return '<button class="uc ' + (max ? 'max' : poor ? 'poor' : '') + '" data-t="' + track + '"><div class="ic">' + icon + '</div><div class="nm">' + name + '</div><div class="pp">' + pips + '</div><div class="ds">' + desc + '</div>' +
        '<div class="co">' + (max ? T('⭐ أقصى مستوى') : T('المستوى ') + (lv + 1) + ' — 💎' + cC + ' 🟢' + cG) + '</div></button>';
    }
    o.innerHTML = '<div class="ubox"><button class="ux">✕</button><h2>' + (air ? T('✈ ترقية القوات الجوية') : T('🛡 ترقية القوات البرية')) + '</h2>' +
      '<div class="res">💎 ' + Math.floor(state.crystals) + '   🟢 ' + Math.floor(state.gas) + '</div>' +
      '<div class="urow">' + units + '</div><div class="crow">' +
      card('dmg', '⚔', air ? T('صواريخ جو-جو') : T('أسلحة الوحدات'), T('+15% ضرر لكل مستوى')) +
      card('arm', '🛡', air ? T('تدريع الهياكل') : T('دروع الوحدات'), T('+10% دروع لكل مستوى')) + '</div></div>';
    o.style.display = 'flex';
    o.querySelector('.ux').onclick = function (e) { e.stopPropagation(); closeUpg(); };
    o.querySelectorAll('.uc').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); buyUpg(k, b.dataset.t); }; });
  }
  let lastSig = '';
  function renderConsole(force) {
    const card = document.getElementById('cmdCard'), grid = document.getElementById('selGrid'), title = document.getElementById('selTitle');
    if (!card) return;
    document.documentElement.style.setProperty('--ch', consoleH() + 'px');
    const sel = state.units.filter(function (u) { return state.selectedIds.includes(u.id); });
    if (state.selBld && (state.selBld.hp <= 0 || !state.buildings.includes(state.selBld))) state.selBld = null;
    const sig = sel.map(function (u) { return u.id + ':' + Math.round(u.hp / u.maxHp * 10); }).join(',') + '|' + (state.selBld ? state.selBld.id + ':' + Math.round(state.selBld.hp / state.selBld.maxHp * 10) + ':' + Math.round((state.selBld.build || 0) * 20) : '') + '|' + Math.floor(state.crystals / 10) + ':' + Math.floor(state.gas / 10) + '|' + (state.placing ? state.placing.label : '') + '|' + state.boxMode;
    if (!force && sig === lastSig) return; lastSig = sig;
    card.innerHTML = ''; grid.innerHTML = ''; grid.style.display = '';
    const old = document.getElementById('selBig'); if (old) old.remove();
    if (sel.length) {
      title.textContent = sel.length === 1 ? sel[0].label : (T('تم تحديد ') + sel.length + T(' وحدة'));
      for (const u of sel.slice(0, 18)) {
        const d = document.createElement('div'); d.className = 'sic';
        d.innerHTML = (imgSrc(u.spriteKey) ? '<img src="' + imgSrc(u.spriteKey) + '">' : '') + '<div class="hb"><i style="width:' + Math.round(u.hp / u.maxHp * 100) + '%"></i></div>';
        d.onclick = function (e) { e.stopPropagation(); state.selectedIds = [u.id]; renderConsole(true); };
        grid.appendChild(d);
      }
      card.appendChild(cmdButton(T('⚔<div>هجوم</div>'), 'atk', function () { const t = state.buildings.find(function (b) { return b.faction === 'enemy'; }); if (!t) return; sel.forEach(function (u, k) { u.tx = t.x + (k % 5 - 2) * 40; u.ty = t.y + (Math.floor(k / 5) - 1) * 40; }); showBanner(T('هجوم!')); }));
      card.appendChild(cmdButton(T('✋<div>توقف</div>'), '', function () { sel.forEach(function (u) { u.tx = u.x; u.ty = u.y; }); }));
      card.appendChild(cmdButton(T('🏠<div>رجوع للقاعدة</div>'), '', function () { const c = state.buildings.find(function (b) { return b.faction === 'player' && b.type === 'command'; }); if (!c) return; sel.forEach(function (u, k) { u.tx = c.x + 120 + (k % 4) * 45; u.ty = c.y + 90 + Math.floor(k / 4) * 40; }); }));
      card.appendChild(cmdButton(T('✖<div>إلغاء التحديد</div>'), '', function () { state.selectedIds = []; renderConsole(true); }));
      return;
    }
    if (state.selBld) {
      const b = state.selBld; grid.style.display = 'none';
      title.textContent = b.label + (b.buildT > 0 ? T(' — جاري البناء ') + Math.round(b.build * 100) + '%' : '');
      const big = document.createElement('div'); big.id = 'selBig';
      big.innerHTML = (imgSrc(b.spriteKey) ? '<img src="' + imgSrc(b.spriteKey) + '">' : '') + '<div class="info">❤ ' + Math.round(b.hp) + ' / ' + b.maxHp + (b.range ? T('<br>🎯 مدى ') + b.range : '') + '</div>';
      document.getElementById('selPanel').appendChild(big);
      const list = b.buildT > 0 ? [] : (PRODUCE[b.type] || []);
      list.forEach(function (t) { const a = actByType(t); if (a) card.appendChild(actBtn(a)); });
      if (!b.buildT && (b.type === 'lab_ground' || b.type === 'lab_air')) {
        const k = b.type === 'lab_air' ? 'air' : 'ground', P = UPG.player[k];
        title.textContent = b.label + T(' — سلاح ') + P.dmg + '/' + UPG_MAX + T(' • دروع ') + P.arm + '/' + UPG_MAX;
        card.appendChild(cmdButton(T('🔬<div>شاشة الترقية</div>'), 'on', function () { openUpg(k); }));
      }
      if (b.type === 'command') ACTIONS.filter(function (a) { return a.kind !== 'unit'; }).forEach(function (a) { card.appendChild(actBtn(a)); });
      card.appendChild(cmdButton(T('✖<div>إلغاء</div>'), '', function () { state.selBld = null; renderConsole(true); }));
      return;
    }
    title.textContent = state.placing ? ('📍 ' + state.placing.label + T(' — المس مكان البناء')) : T('القائمة الرئيسية — اختر مبنى أو وحدة');
    card.appendChild(actBtn(actByType('harvester')));
    const doneP = function (t) { return state.buildings.some(function (b) { return b.faction === 'player' && b.type === t && !b.buildT; }); };
    ACTIONS.filter(function (a) { return a.kind !== 'unit' && (a.type !== 'lab_ground' || doneP('factory')) && (a.type !== 'lab_air' || doneP('hangar')); }).forEach(function (a) { card.appendChild(actBtn(a)); });
    if (state.placing) card.appendChild(cmdButton(T('✖<div>إلغاء البناء</div>'), 'atk', function () { state.placing = null; renderConsole(true); }));
  }
  // minimap
  const miniCv = document.getElementById('miniCv'), mctx = miniCv ? miniCv.getContext('2d') : null;
  function drawMini() {
    if (!mctx) return;
    const W = miniCv.width, H = miniCv.height, k = Math.min(W / WORLD_W, H / WORLD_H), ox = (W - WORLD_W * k) / 2, oy = (H - WORLD_H * k) / 2;
    mctx.fillStyle = '#02060c'; mctx.fillRect(0, 0, W, H);
    if (sprites.map && sprites.map.loaded) mctx.drawImage(sprites.map, ox, oy, WORLD_W * k, WORLD_H * k);
    mctx.fillStyle = 'rgba(2,8,16,.25)'; mctx.fillRect(0, 0, W, H);
    for (const n of state.crystalNodes) { if (n.amount > 0) { mctx.fillStyle = '#67e8f9'; mctx.fillRect(ox + n.x * k - 2, oy + n.y * k - 2, 4, 4); } }
    for (const b of state.buildings) { mctx.fillStyle = b.faction === 'player' ? '#29e6ff' : '#ff5a2a'; mctx.fillRect(ox + b.x * k - 4, oy + b.y * k - 4, 8, 8); }
    for (const u of state.units) { mctx.fillStyle = u.faction === 'player' ? '#7cf3ff' : '#ffab7a'; mctx.fillRect(ox + u.x * k - 1.5, oy + u.y * k - 1.5, 3, 3); }
    mctx.strokeStyle = '#fff'; mctx.lineWidth = 1.5; mctx.strokeRect(ox + state.camX * k, oy + state.camY * k, VW() * k, VH() * k);
    miniCv._k = k; miniCv._ox = ox; miniCv._oy = oy;
  }
  if (miniCv) {
    const go = function (e) { const r = miniCv.getBoundingClientRect(); const sx = (e.clientX - r.left) * miniCv.width / r.width, sy = (e.clientY - r.top) * miniCv.height / r.height; const wx = (sx - miniCv._ox) / miniCv._k, wy = (sy - miniCv._oy) / miniCv._k;
      state.camX = wx - VW() / 2; state.camY = wy - VH() / 2; clampCam(); };
    miniCv.addEventListener('pointerdown', function (e) { e.stopPropagation(); miniCv._drag = true; go(e); });
    miniCv.addEventListener('pointermove', function (e) { if (miniCv._drag) go(e); });
    window.addEventListener('pointerup', function () { miniCv._drag = false; });
  }
  const btnBox = document.getElementById('btnBox');
  if (btnBox) btnBox.onclick = function () { state.boxMode = !state.boxMode; btnBox.style.borderColor = state.boxMode ? '#3dff7a' : ''; btnBox.style.color = state.boxMode ? '#3dff7a' : ''; showBanner(state.boxMode ? T('اسحب صباعك حوالين الوحدات لتحديدها') : T('وضع التحريك')); };
  renderConsole(true);

  const btnBase = document.getElementById('btnBase');
  if (btnBase) btnBase.onclick = centerOnPlayerBase;

  const btnSelectAll = document.getElementById('btnSelectAll');
  if (btnSelectAll) {
    btnSelectAll.onclick = function () {
      state.selectedIds = state.units.filter(function (u) { return u.faction === 'player'; }).map(function (u) { return u.id; });
      showBanner(T('تم تحديد ') + state.selectedIds.length + T(' وحدة'));
    };
  }

  const btnAttackAll = document.getElementById('btnAttackAll');
  if (btnAttackAll) {
    btnAttackAll.onclick = function () {
      const enemyCmd = state.buildings.find(function (b) { return b.faction === 'enemy'; });
      const target = enemyCmd || state.units.find(function (u) { return u.faction === 'enemy'; });
      if (!target) return;
      const army = state.units.filter(function (u) { return u.faction === 'player' && u.type !== 'harvester'; });
      for (const u of army) {
        u.tx = target.x + (Math.random() - 0.5) * 90;
        u.ty = target.y + (Math.random() - 0.5) * 90;
      }
      state.selectedIds = army.map(function (u) { return u.id; });
      showBanner(T('تحرك هجومي شامل نحو العدو'));
    };
  }

  const ptrs = new Map(); let pinch = null;
  function pinchInfo() { const a = Array.from(ptrs.values()); return { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y), x: (a[0].x + a[1].x) / 2, y: (a[0].y + a[1].y) / 2 }; }
  canvas.addEventListener('wheel', function (e) { e.preventDefault(); setZoom(Z() * (e.deltaY < 0 ? 1.1 : 0.9), e.clientX, e.clientY); }, { passive: false });
  canvas.addEventListener('pointercancel', function (e) { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; state.dragging = false; state.box = null; });
  canvas.addEventListener('pointerdown', function (e) {
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 2) { pinch = pinchInfo(); pinch.z = Z(); state.box = null; state.movedDuringTouch = true; return; }
    if (state.gameOver) { initMatch(); return; }
    state.dragging = true;
    if (state.boxMode) state.box = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.movedDuringTouch = false;
  });

  canvas.addEventListener('pointermove', function (e) {
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && ptrs.size >= 2) { const p = pinchInfo(); setZoom(pinch.z * p.d / Math.max(1, pinch.d), p.x, p.y); return; }
    if (!state.dragging) return;
    const dx = e.clientX - state.dragStartX;
    const dy = e.clientY - state.dragStartY;
    if (Math.hypot(dx, dy) > 8) state.movedDuringTouch = true;
    if (state.box) { state.box.x1 = e.clientX; state.box.y1 = e.clientY; return; }
    state.camX -= dx / Z(); state.camY -= dy / Z(); clampCam();
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
  });

  canvas.addEventListener('pointerup', function (e) {
    ptrs.delete(e.pointerId);
    if (pinch) { if (ptrs.size < 2) { pinch = null; state.dragging = false; } return; }
    if (!state.dragging) return;
    state.dragging = false;
    if (state.box) {
      const bx = state.box; state.box = null;
      if (state.movedDuringTouch) {
        const x0 = Math.min(bx.x0, bx.x1) / Z() + state.camX, x1 = Math.max(bx.x0, bx.x1) / Z() + state.camX, y0 = Math.min(bx.y0, bx.y1) / Z() + state.camY, y1 = Math.max(bx.y0, bx.y1) / Z() + state.camY;
        state.selectedIds = state.units.filter(function (u) { return u.faction === 'player' && u.x >= x0 && u.x <= x1 && u.y >= y0 && u.y <= y1; }).map(function (u) { return u.id; });
        state.selBld = null; renderConsole(true);
        if (state.selectedIds.length) showBanner(T('تم تحديد ') + state.selectedIds.length + T(' وحدة'));
        return;
      }
    }
    if (state.movedDuringTouch) return;

    const wx = e.clientX / Z() + state.camX;
    const wy = e.clientY / Z() + state.camY;
    if (state.placing) {
      const act = state.placing;
      if (state.crystals < act.costC || state.gas < act.costG) { state.placing = null; showBanner(T('الجواهر أو الغاز غير كافيين')); return; }
      if (act.kind === 'build_refinery') {
        const vent = state.gasVents.find(function (v) { return !v.hasRefinery && v.gasLeft > 0 && Math.hypot(v.x - wx, v.y - wy) < 70; });
        if (!vent) { showBanner(T('المس فتحة غاز فاضية')); return; }
        if (!state.buildings.some(function (b) { return b.faction === 'player' && Math.hypot(b.x - vent.x, b.y - vent.y) < BUILD_RANGE + 80; })) { showBanner(T('فتحة الغاز بعيدة عن قاعدتك')); return; }
        state.crystals -= act.costC; state.gas -= act.costG;
        vent.hasRefinery = true; vent.owner = 'player';
        addBuilding('player', 'refinery', vent.x, vent.y);
      } else {
        const why = canPlace('player', act.type, wx, wy);
        if (why) { showBanner(why); return; }
        state.crystals -= act.costC; state.gas -= act.costG;
        addBuilding('player', act.type, wx, wy);
      }
      state.placing = null;
      renderConsole(true);
      showBanner(T('جاري بناء ') + act.label + '...');
      return;
    }

    const clickedUnit = state.units.find(function (u) {
      return u.faction === 'player' && Math.hypot(u.x - wx, u.y - wy) <= u.radius + 14;
    });
    const clickedBld = !clickedUnit && state.selectedIds.length === 0 && state.buildings.find(function (b) { return b.faction === 'player' && Math.hypot(b.x - wx, b.y - wy) <= b.radius + 20; });
    if (clickedBld) { state.selBld = clickedBld; renderConsole(true); if (clickedBld.faction === 'player' && !clickedBld.buildT && (clickedBld.type === 'lab_ground' || clickedBld.type === 'lab_air')) openUpg(clickedBld.type === 'lab_air' ? 'air' : 'ground'); return; }
    if (!clickedUnit && state.selectedIds.length === 0 && state.selBld) { state.selBld = null; renderConsole(true); }
    if (clickedUnit) {
      state.selBld = null;
      state.selectedIds = [clickedUnit.id];
      showBanner(T('تم تحديد: ') + clickedUnit.label);
      return;
    }

    if (state.selectedIds.length > 0) {
      const selected = state.units.filter(function (u) { return state.selectedIds.includes(u.id) && u.faction === 'player'; });
      if (!onPlatform(wx, wy) && selected.some(function (u) { return !u.air; })) { showBanner(T('الوحدات الأرضية لا تمشي في الفضاء')); }
      selected.forEach(function (u, idx) {
        if (!u.air && !onPlatform(wx, wy)) return;
        const a = (idx / Math.max(1, selected.length)) * Math.PI * 2;
        const r = selected.length > 1 ? 34 : 0;
        u.tx = Math.max(60, Math.min(WORLD_W - 60, wx + Math.cos(a) * r));
        u.ty = Math.max(60, Math.min(WORLD_H - 60, wy + Math.sin(a) * r));
        if (u.type === 'harvester') { u.manual = true; u.mining = null; }
      });
    }
  });

  function fireWeapon(attacker, target) {
    const elev = getElevationBonus(attacker.x, attacker.y);
    const dmg = attacker.dmg * elev * (attacker.speed !== undefined ? upMul(attacker.faction, attacker.air) : 1);
    attacker.angle = Math.atan2(target.y - attacker.y, target.x - attacker.x);

    if (attacker.weapon === 'bomb_drop') {
      state.bombs.push({
        x: target.x, y: target.y,
        altitude: 145, fallSpeed: 290, splashRadius: 68,
        dmg, faction: attacker.faction,
        color: attacker.faction === 'player' ? '#fbbf24' : '#ff6a2b'
      });
      return;
    }

    if (attacker.weapon === 'missile') {
      state.projectiles.push({
        x: attacker.x, y: attacker.y,
        tx: target.x, ty: target.y,
        target, dmg,
        angle: attacker.angle,
        color: attacker.faction === 'player' ? '#f59e0b' : '#ff5522'
      });
      return;
    }

    state.tracers.push({
      x1: attacker.x, y1: attacker.y,
      x2: target.x + (Math.random() - 0.5) * 8,
      y2: target.y + (Math.random() - 0.5) * 8,
      life: 0.11,
      color: attacker.faction === 'player' ? '#fde047' : '#fb7185'
    });
    target.hp -= dmg;
  }

  function update(dt) {
    if (state.paused) return;
    state.time += dt;
    if (state.gameOver) return;

    // Resource gathering every 2s
    state.resourceTimer += dt;
    if (state.resourceTimer >= 2.0) {
      state.resourceTimer = 0;


      for (const vent of state.gasVents) {
        if (vent.hasRefinery && vent.owner === 'player' && vent.gasLeft > 0) {
          const takeGas = Math.min(vent.gasLeft, 18);
          vent.gasLeft -= takeGas;
          state.gas += takeGas;
        }
      }
    }

    for (const b of state.buildings) {
      if (b.buildT > 0) {
        b.build += dt / b.buildT;
        b.hp = Math.min(b.maxHp, Math.round(b.maxHp * (0.1 + 0.9 * b.build)));
        if (b.build >= 1) { b.buildT = 0; b.build = 1; b.hp = b.maxHp; if (b.faction === 'player') showBanner(T('اكتمل بناء ') + b.label); }
      }
    }
    const eCmdAI = state.buildings.find(function (b) { return b.faction === 'enemy' && b.type === 'command'; });
    if (eCmdAI && state.enemyPlan && state.enemyPlan.length && state.time >= state.enemyPlan[0][0]) {
      const t = state.enemyPlan.shift()[1];
      if (t === 'refinery') {
        const v = state.gasVents.filter(function (v) { return !v.hasRefinery; }).sort(function (a, b) { return Math.hypot(a.x - eCmdAI.x, a.y - eCmdAI.y) - Math.hypot(b.x - eCmdAI.x, b.y - eCmdAI.y); })[0];
        if (v && Math.hypot(v.x - eCmdAI.x, v.y - eCmdAI.y) < 700) { v.hasRefinery = true; v.owner = 'enemy'; addBuilding('enemy', 'refinery', v.x, v.y); }
      } else {
        const sp = findSpot('enemy', t, eCmdAI);
        if (sp) addBuilding('enemy', t, sp.x, sp.y);
      }
    }
    if (eCmdAI && !state._eLabs) { state._eLabs = true; state.enemyPlan.push([300, 'lab_ground'], [380, 'lab_air']); state.enemyPlan.sort(function (a, b) { return a[0] - b[0]; }); }
    if (state.time > 420) { for (const k of ['ground', 'air']) { const t = 'lab_' + k; const E = UPG.enemy[k], n = E.dmg + E.arm; const nt = (420 + 110 * n + (k === 'air' ? 60 : 0)) * D().upg; if (n < UPG_MAX * 2 && state.time >= nt && state.buildings.some(function (b) { return b.faction === 'enemy' && b.type === t && !b.buildT; })) { if (E.dmg <= E.arm) E.dmg++; else E.arm++; } } }
    if (!state.warned && state.time >= D().first - 20) { state.warned = true; showBanner(T('⚠ العدو يستعد للهجوم!')); }
    // Controlled enemy production (capped at 6 active enemy units so player can build & counter)
    const enemyCmd = state.buildings.find(function (b) { return b.faction === 'enemy'; });
    const activeEnemies = state.units.filter(function (u) { return u.faction === 'enemy'; });

    if (enemyCmd) {
      state.enemySpawnTimer += dt;
      if (state.enemySpawnTimer >= D().spawn && activeEnemies.length < D().maxE) {
        state.enemySpawnTimer = 0;
        const eReady = state.buildings.filter(function (b) { return b.faction === 'enemy' && !b.buildT; });
        const pool = [];
        const eOrg = RACE.enemy === 'organic';
        const ePla = RACE.enemy === 'plasma';
        if (eReady.some(function (b) { return b.type === 'factory'; })) { if (ePla) pool.push('marine', 'tank', 'tank', 'artillery'); else if (eOrg) pool.push('tank', 'tank', 'armored', 'artillery'); else pool.push('marine', 'marine', 'tank', 'tank', 'artillery'); }
        if (eReady.some(function (b) { return b.type === 'hangar'; })) { if (ePla) pool.push('fighter', 'fighter'); else if (eOrg) pool.push('fighter', 'fighter'); else pool.push('fighter', 'zeppelin', 'bomber'); }
        if (pool.length) {
          const pick = pool[Math.floor(Math.random() * pool.length)];
          const sp = getSpawnPoint('enemy', pick === 'fighter' || pick === 'zeppelin' || pick === 'bomber');
          addUnit('enemy', pick, sp.x, sp.y);
        }
      }

      state.enemyWaveTimer += dt;
      if (state.time >= D().first && state.enemyWaveTimer >= D().wave && activeEnemies.length >= 2) {
        state.enemyWaveTimer = 0;
        const pTarget = state.units.find(function (u) { return u.faction === 'player'; }) || state.buildings.find(function (b) { return b.faction === 'player'; });
        if (pTarget) {
          for (const eu of activeEnemies) {
            eu.tx = pTarget.x + (Math.random() - 0.5) * 110;
            eu.ty = pTarget.y + (Math.random() - 0.5) * 110;
          }
        }
      }
    }

    // ---- real harvesting: go to the nearest crystals, mine, carry back to the command center ----
    for (const u of state.units) {
      if (u.type !== 'harvester') continue;
      if (u.manual) { if (Math.hypot(u.tx - u.x, u.ty - u.y) < 10) u.manual = false; else continue; }
      const home = state.buildings.filter(function (b) { return b.faction === u.faction && b.type === 'command' && !b.buildT; })
        .sort(function (a, b) { return Math.hypot(a.x - u.x, a.y - u.y) - Math.hypot(b.x - u.x, b.y - u.y); })[0];
      if (!home) continue;
      u.carry = u.carry || 0;
      if (u.carry >= HARV_CAP || (u.carry > 0 && !state.crystalNodes.some(function (n) { return n.amount > 0; }))) {
        u.tx = home.x; u.ty = home.y + 40; u.mining = null;
        if (Math.hypot(u.x - home.x, u.y - (home.y + 40)) < 55) {
          if (u.faction === 'player') state.crystals += u.carry;
          u.carry = 0;
        }
        continue;
      }
      let node = state.crystalNodes.find(function (n) { return n.id === u.mining && n.amount > 0; });
      if (!node) {
        node = state.crystalNodes.filter(function (n) { return n.amount > 0; })
          .sort(function (a, b) { return Math.hypot(a.x - home.x, a.y - home.y) - Math.hypot(b.x - home.x, b.y - home.y); })[0];
        u.mining = node ? node.id : null;
      }
      if (!node) continue;
      const ang = ((u.id * 47) % 360) * Math.PI / 180;
      u.tx = node.x + Math.cos(ang) * 36; u.ty = node.y + Math.sin(ang) * 22;
      if (Math.hypot(u.x - node.x, u.y - node.y) < 52) {
        const take = Math.min(node.amount, HARV_RATE * dt, HARV_CAP - u.carry);
        node.amount = Math.max(0, node.amount - take); u.carry += take;
        if (node.amount < 1) node.amount = 0;
      }
    }

    for (const u of state.units) {
      u.timer = Math.max(0, u.timer - dt);
      const dx = u.tx - u.x;
      const dy = u.ty - u.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
        u.angle = Math.atan2(dy, dx);
        const step = Math.min(dist, u.speed * dt);
        u.x += (dx / dist) * step;
        u.y += (dy / dist) * step;
      }

      if (u.dmg > 0 && u.timer <= 0) {
        const elev = getElevationBonus(u.x, u.y);
        const effRange = u.range * elev;
        const enemyUnit = state.units.find(function (o) { return o.faction !== u.faction && Math.hypot(o.x - u.x, o.y - u.y) <= effRange; });
        const enemyBldg = !enemyUnit && state.buildings.find(function (b) { return b.faction !== u.faction && Math.hypot(b.x - u.x, b.y - u.y) <= effRange; });
        const target = enemyUnit || enemyBldg;
        if (target) {
          u.timer = u.cd;
          fireWeapon(u, target);
        }
      }
    }

    for (const b of state.buildings) {
      b.timer = Math.max(0, b.timer - dt);
      if (b.dmg > 0 && b.timer <= 0 && !b.buildT) {
        const target = state.units.find(function (u) { return u.faction !== b.faction && Math.hypot(u.x - b.x, u.y - b.y) <= b.range; });
        if (target) {
          b.timer = b.cd;
          fireWeapon(b, target);
        }
      }
    }

    for (let i = state.bombs.length - 1; i >= 0; i--) {
      const bm = state.bombs[i];
      bm.altitude -= bm.fallSpeed * dt;
      if (bm.altitude <= 0) {
        for (const u of state.units) {
          if (u.faction !== bm.faction && Math.hypot(u.x - bm.x, u.y - bm.y) <= bm.splashRadius) u.hp -= bm.dmg;
        }
        for (const b of state.buildings) {
          if (b.faction !== bm.faction && Math.hypot(b.x - bm.x, b.y - bm.y) <= bm.splashRadius) b.hp -= bm.dmg;
        }
        state.explosions.push({ x: bm.x, y: bm.y, r: 12, maxR: bm.splashRadius, life: 0.45, maxLife: 0.45, color: bm.color });
        state.bombs.splice(i, 1);
      }
    }

    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      const tx = p.target && p.target.hp > 0 ? p.target.x : p.tx;
      const ty = p.target && p.target.hp > 0 ? p.target.y : p.ty;
      const dx = tx - p.x;
      const dy = ty - p.y;
      const d = Math.hypot(dx, dy);
      if (d < 16) {
        if (p.target && p.target.hp > 0) p.target.hp -= p.dmg;
        state.explosions.push({ x: p.x, y: p.y, r: 8, maxR: 44, life: 0.35, maxLife: 0.35, color: p.color });
        state.projectiles.splice(i, 1);
      } else {
        p.angle = Math.atan2(dy, dx);
        const spd = 440 * dt;
        p.x += (dx / d) * spd;
        p.y += (dy / d) * spd;
      }
    }

    for (let i = state.tracers.length - 1; i >= 0; i--) {
      state.tracers[i].life -= dt;
      if (state.tracers[i].life <= 0) state.tracers.splice(i, 1);
    }

    for (let i = state.explosions.length - 1; i >= 0; i--) {
      const ex = state.explosions[i];
      ex.life -= dt;
      ex.r += 120 * dt;
      if (ex.life <= 0) state.explosions.splice(i, 1);
    }

    for (let i = state.units.length - 1; i >= 0; i--) {
      if (state.units[i].hp <= 0) {
        const u = state.units[i];
        state.explosions.push({ x: u.x, y: u.y, r: 6, maxR: 38, life: 0.35, maxLife: 0.35, color: u.faction === 'player' ? '#38e8ff' : '#ff6a2b' });
        state.units.splice(i, 1);
      }
    }

    for (let i = state.buildings.length - 1; i >= 0; i--) {
      if (state.buildings[i].hp <= 0) {
        const b = state.buildings[i];
        if (b.type === 'refinery') {
          const vent = state.gasVents.find(function (v) { return Math.hypot(v.x - b.x, v.y - b.y) < 35; });
          if (vent) { vent.hasRefinery = false; vent.owner = null; }
        }
        state.explosions.push({ x: b.x, y: b.y, r: 10, maxR: 75, life: 0.55, maxLife: 0.55, color: b.faction === 'player' ? '#38e8ff' : '#ff6a2b' });
        state.buildings.splice(i, 1);
      }
    }

    const playerHasCmd = state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'command'; });
    const enemyHasCmd = state.buildings.some(function (b) { return b.faction === 'enemy' && b.type === 'command'; });
    if (!enemyHasCmd) { if (!state.gameOver) setTimeout(showRate, 1200); state.gameOver = T('انتصار! تم تدمير قاعدة العدو — انقر لإعادة اللعب'); }
    else if (!playerHasCmd) state.gameOver = T('سقطت قاعدتك — انقر لإعادة المحاولة');

    const cEl = document.getElementById('crystals');
    const gEl = document.getElementById('gas');
    if (cEl) cEl.textContent = String(Math.floor(state.crystals));
    if (gEl) gEl.textContent = String(Math.floor(state.gas));
  }

  function getPalette(faction) {
    if (faction === 'player') {
      return {
        dark: '#0c233a',
        mid: '#155e75',
        main: '#0284c7',
        light: '#38bdf8',
        glow: '#67e8f9',
        metal: '#334155',
        metalHi: '#64748b'
      };
    }
    return {
      dark: '#3b1008',
      mid: '#9a3412',
      main: '#ea580c',
      light: '#fb923c',
      glow: '#fdba74',
      metal: '#3f302c',
      metalHi: '#785a50'
    };
  }

  function drawProceduralMap() {
    const grad = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
    grad.addColorStop(0, '#070e1c');
    grad.addColorStop(0.5, '#0f172a');
    grad.addColorStop(1, '#1c0f16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    for (const s of STARS) {
      ctx.fillStyle = 'rgba(200, 230, 255, ' + s.a + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(100, 140, 185, 0.08)';
    ctx.lineWidth = 1;
    const tile = 100;
    for (let x = 0; x <= WORLD_W; x += tile) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, WORLD_H); ctx.stroke();
    }
    for (let y = 0; y <= WORLD_H; y += tile) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WORLD_W, y); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(860, 385);
    ctx.lineTo(1540, 1015);
    ctx.stroke();

    for (let idx = 0; idx < HIGH_GROUNDS.length; idx++) {
      const hg = HIGH_GROUNDS[idx];
      const isP = idx === 0;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(hg.x + 10, hg.y + 12, hg.w, hg.h);

      ctx.fillStyle = isP ? '#132238' : '#26151c';
      ctx.fillRect(hg.x, hg.y, hg.w, hg.h);

      ctx.strokeStyle = isP ? 'rgba(56, 189, 248, 0.14)' : 'rgba(251, 146, 60, 0.14)';
      ctx.lineWidth = 1;
      for (let gx = hg.x + 60; gx < hg.x + hg.w; gx += 60) {
        ctx.beginPath(); ctx.moveTo(gx, hg.y); ctx.lineTo(gx, hg.y + hg.h); ctx.stroke();
      }

      ctx.strokeStyle = isP ? 'rgba(56, 189, 248, 0.45)' : 'rgba(251, 146, 60, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect(hg.x, hg.y, hg.w, hg.h);

      ctx.fillStyle = isP ? '#38bdf8' : '#fb923c';
      const csz = 12;
      ctx.fillRect(hg.x, hg.y, csz, 3); ctx.fillRect(hg.x, hg.y, 3, csz);
      ctx.fillRect(hg.x + hg.w - csz, hg.y, csz, 3); ctx.fillRect(hg.x + hg.w - 3, hg.y, 3, csz);
      ctx.fillRect(hg.x, hg.y + hg.h - 3, csz, 3); ctx.fillRect(hg.x, hg.y + hg.h - csz, 3, csz);
      ctx.fillRect(hg.x + hg.w - csz, hg.y + hg.h - 3, csz, 3); ctx.fillRect(hg.x + hg.w - 3, hg.y + hg.h - csz, 3, csz);
    }

    for (const r of RAMPS) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.2)';
      for (let sx = r.x + 24; sx < r.x + r.w - 10; sx += 28) {
        ctx.beginPath();
        ctx.moveTo(sx, r.y + 10);
        ctx.lineTo(sx, r.y + r.h - 10);
        ctx.stroke();
      }
    }
  }

  function drawCrystalNode(x, y) {
    const img = sprites.crystal_node;
    if (img && img.loaded) {
      ctx.drawImage(img, x - 34, y - 34, 68, 68);
      return;
    }
    const pulse = 0.85 + Math.sin(state.time * 3 + x) * 0.15;
    ctx.save();
    ctx.translate(x, y);

    const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 32);
    g.addColorStop(0, 'rgba(34, 211, 238, ' + (0.45 * pulse) + ')');
    g.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();

    const shards = [
      { ang: -0.45, len: 24, w: 9, col: '#06b6d4' },
      { ang: 0.4,   len: 22, w: 8, col: '#0891b2' },
      { ang: -0.95, len: 17, w: 7, col: '#22d3ee' },
      { ang: 0.95,  len: 16, w: 7, col: '#0ea5e9' },
      { ang: 0.0,   len: 28, w: 10, col: '#67e8f9' }
    ];
    for (const sh of shards) {
      ctx.save();
      ctx.rotate(sh.ang);
      ctx.fillStyle = sh.col;
      ctx.strokeStyle = '#cffafe';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -sh.len);
      ctx.lineTo(sh.w / 2, -sh.len * 0.25);
      ctx.lineTo(sh.w * 0.35, 6);
      ctx.lineTo(-sh.w * 0.35, 6);
      ctx.lineTo(-sh.w / 2, -sh.len * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawGasVent(x, y) {
    const img = sprites.gas_vent;
    if (img && img.loaded) {
      ctx.drawImage(img, x - 38, y - 38, 76, 76);
      return;
    }
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = '#1e293b';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 28, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const g = ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
    g.addColorStop(0, '#4ade80');
    g.addColorStop(0.55, 'rgba(34, 197, 94, 0.6)');
    g.addColorStop(1, 'rgba(22, 163, 74, 0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 15, 0, 0, Math.PI * 2); ctx.fill();

    for (let i = 0; i < 3; i++) {
      const t = (state.time * 0.9 + i * 0.33) % 1;
      const py = -4 - t * 26;
      const px = Math.sin(state.time * 3 + i * 2) * 6;
      ctx.fillStyle = 'rgba(134, 239, 172, ' + ((1 - t) * 0.55) + ')';
      ctx.beginPath();
      ctx.arc(px, py, 4 + t * 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBuildingVector(b) {
    const img = sprites[b.spriteKey];
    const sz = b.type === 'command' ? 140 : 112;
    if (img && img.loaded) {
      const k = sz / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
      const w = (img.naturalWidth || img.width) * k * 1.1, h = (img.naturalHeight || img.height) * k * 1.1;
      ctx.drawImage(img, b.x - w / 2, b.y - h / 2, w, h);
      return;
    }

    const p = getPalette(b.faction);
    ctx.save();
    ctx.translate(b.x, b.y);

    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(4, 8, b.radius * 0.95, b.radius * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    if (b.type === 'command') {
      ctx.fillStyle = p.metal;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const r = 46;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();

      ctx.fillStyle = p.dark;
      ctx.fillRect(-26, -24, 52, 48);
      ctx.strokeStyle = p.main;
      ctx.lineWidth = 2;
      ctx.strokeRect(-26, -24, 52, 48);

      const pulse = 0.7 + Math.sin(state.time * 4) * 0.3;
      ctx.fillStyle = p.glow;
      ctx.globalAlpha = pulse;
      ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.rotate(state.time * 1.4);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, 18, -0.7, 0.7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 0); ctx.stroke();
      ctx.restore();
    } else if (b.type === 'factory') {
      ctx.fillStyle = p.metal;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 2;
      ctx.fillRect(-38, -30, 76, 60);
      ctx.strokeRect(-38, -30, 76, 60);

      ctx.fillStyle = p.dark;
      ctx.fillRect(-32, -24, 42, 48);
      ctx.fillStyle = p.main;
      for (let y = -18; y <= 14; y += 12) {
        ctx.fillRect(-28, y, 34, 6);
      }

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(14, -18, 22, 36);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.strokeRect(14, -18, 22, 36);
    } else if (b.type === 'hangar') {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 2;
      ctx.fillRect(-40, -32, 80, 64);
      ctx.strokeRect(-40, -32, 80, 64);

      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-6, 0, 20, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = p.glow;
      ctx.fillRect(-14, -10, 4, 20);
      ctx.fillRect(-2, -10, 4, 20);
      ctx.fillRect(-14, -2, 16, 4);

      ctx.fillStyle = p.main;
      ctx.fillRect(20, -24, 14, 48);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(27, -14, 3, 0, Math.PI * 2); ctx.fill();
    } else if (b.type === 'refinery') {
      ctx.fillStyle = p.metal;
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      ctx.fillRect(-34, -26, 68, 52);
      ctx.strokeRect(-34, -26, 68, 52);

      ctx.fillStyle = '#15803d';
      ctx.beginPath(); ctx.arc(-14, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(14, 0, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-14, 0, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, 0, 13, 0, Math.PI * 2); ctx.stroke();

      ctx.fillStyle = p.light;
      ctx.fillRect(-14, -4, 28, 8);
    } else {
      ctx.fillStyle = p.metal;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.rotate(b.angle || 0);
      ctx.fillStyle = p.main;
      ctx.fillRect(-10, -14, 20, 28);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(4, -12, 18, 7);
      ctx.fillRect(4, 5, 18, 7);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(19, -11, 4, 5);
      ctx.fillRect(19, 6, 4, 5);
    }

    ctx.restore();
  }

  function drawUnitVector(u) {
    const img = sprites[u.spriteKey];
    const sz = u.type === 'zeppelin' ? 104 : (u.type === 'marine' ? 50 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 82 : 68));
    if (img && img.loaded) {
      const k = sz / Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
      const w = (img.naturalWidth || img.width) * k * 1.15, h = (img.naturalHeight || img.height) * k * 1.15;
      const wantRight = Math.cos(u.angle || 0) > 0.05 ? true : (Math.cos(u.angle || 0) < -0.05 ? false : !!u._right);
      u._right = wantRight;
      const facesRight = FACING[u.spriteKey] === 'R';
      ctx.save();
      ctx.translate(u.x, u.y);
      if (wantRight !== facesRight) ctx.scale(-1, 1);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
      return;
    }

    const p = getPalette(u.faction);
    ctx.save();
    ctx.translate(u.x, u.y);

    ctx.fillStyle = u.air ? 'rgba(0,0,0,0.32)' : 'rgba(0,0,0,0.45)';
    ctx.beginPath();
    ctx.ellipse(u.air ? 12 : 3, u.air ? 22 : 5, u.radius * 0.85, u.radius * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.rotate(u.angle || 0);

    if (u.type === 'tank') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-20, -16, 40, 7);
      ctx.fillRect(-20, 9, 40, 7);
      ctx.fillStyle = p.dark;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 1.8;
      ctx.fillRect(-17, -11, 34, 22);
      ctx.strokeRect(-17, -11, 34, 22);
      ctx.fillStyle = p.main;
      ctx.beginPath(); ctx.arc(-2, 0, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(4, -2.5, 22, 5);
    } else if (u.type === 'artillery') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-22, -16, 44, 7);
      ctx.fillRect(-22, 9, 44, 7);
      ctx.fillStyle = p.metal;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 1.8;
      ctx.fillRect(-19, -11, 38, 22);
      ctx.strokeRect(-19, -11, 38, 22);
      ctx.fillStyle = p.main;
      ctx.fillRect(-12, -10, 22, 20);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(8, -8, 12, 4);
      ctx.fillRect(8, -2, 12, 4);
      ctx.fillRect(8, 4, 12, 4);
    } else if (u.type === 'harvester') {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-16, -14, 32, 28);
      ctx.fillStyle = '#d97706';
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.fillRect(-14, -10, 24, 20);
      ctx.strokeRect(-14, -10, 24, 20);
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.moveTo(10, -8); ctx.lineTo(21, -4); ctx.lineTo(10, 0);
      ctx.moveTo(10, 0); ctx.lineTo(21, 4); ctx.lineTo(10, 8);
      ctx.fill();
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(-10, -6, 12, 12);
    } else if (u.type === 'fighter') {
      ctx.fillStyle = p.main;
      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(-10, -20);
      ctx.lineTo(-4, -5);
      ctx.lineTo(-16, -8);
      ctx.lineTo(-14, 0);
      ctx.lineTo(-16, 8);
      ctx.lineTo(-4, 5);
      ctx.lineTo(-10, 20);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.ellipse(5, 0, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(-16, 0, 3.5, 0, Math.PI * 2); ctx.fill();
    } else if (u.type === 'bomber') {
      ctx.fillStyle = p.dark;
      ctx.strokeStyle = p.light;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.lineTo(0, -26);
      ctx.lineTo(-14, -22);
      ctx.lineTo(-8, -7);
      ctx.lineTo(-20, -9);
      ctx.lineTo(-16, 0);
      ctx.lineTo(-20, 9);
      ctx.lineTo(-8, 7);
      ctx.lineTo(-14, 22);
      ctx.lineTo(0, 26);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = p.glow;
      ctx.beginPath(); ctx.ellipse(8, 0, 7, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    } else if (u.type === 'zeppelin') {
      ctx.fillStyle = p.main;
      ctx.strokeStyle = p.glow;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 18, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = p.dark;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(-12, 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, -17); ctx.lineTo(8, 17); ctx.stroke();
      ctx.fillStyle = p.dark;
      ctx.fillRect(-38, -14, 10, 28);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath(); ctx.arc(24, 0, 5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
  }

  function drawHpBar(x, y, w, hp, maxHp, faction) {
    const ratio = Math.max(0, Math.min(1, hp / maxHp));
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(x - w / 2, y, w, 5);
    ctx.fillStyle = faction === 'player' ? '#22d3ee' : '#fb7138';
    ctx.fillRect(x - w / 2, y, w * ratio, 5);
  }

  function render() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.scale(Z(), Z());
    ctx.translate(-state.camX, -state.camY);

    const mapImg = sprites.map;
    if (mapImg && mapImg.loaded) {
      ctx.drawImage(mapImg, 0, 0, WORLD_W, WORLD_H);

    } else {
      drawProceduralMap();
    }

    for (const vent of state.gasVents) {
      drawGasVent(vent.x, vent.y);
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold ' + Math.round(11 / Math.min(1, Z())) + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🟢 ' + vent.gasLeft, vent.x, vent.y + 42);
    }

    for (const node of state.crystalNodes) {
      if (node.amount <= 0) continue;
      drawCrystalNode(node.x, node.y);
      ctx.fillStyle = '#67e8f9';
      ctx.font = 'bold ' + Math.round(11 / Math.min(1, Z())) + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💎 ' + Math.ceil(node.amount), node.x, node.y + 38);
    }

    if (state.placing) {
      ctx.save();
      ctx.setLineDash([10, 8]);
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(56, 232, 255, 0.85)';
      ctx.fillStyle = 'rgba(56, 232, 255, 0.08)';
      for (const b of state.buildings) {
        if (b.faction !== 'player') continue;
        ctx.beginPath(); ctx.ellipse(b.x, b.y, BUILD_RANGE, BUILD_RANGE * 0.75, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      if (state.placing.kind === 'build_refinery') {
        ctx.strokeStyle = 'rgba(134, 239, 172, 0.95)';
        for (const v of state.gasVents) { if (v.hasRefinery) continue; ctx.beginPath(); ctx.arc(v.x, v.y, 52, 0, Math.PI * 2); ctx.stroke(); }
      }
      ctx.restore();
    }
    for (const b of state.buildings.slice().sort(function (a, c) { return a.y - c.y; })) {
      const sz = b.type === 'command' ? 140 : 112;
      if (b.buildT > 0) {
        ctx.save();
        ctx.globalAlpha = 0.35 + 0.65 * b.build;
        drawBuildingVector(b);
        ctx.restore();
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(b.x - 40, b.y + 8, 80, 9);
        ctx.fillStyle = b.faction === 'player' ? '#38e8ff' : '#ff7038'; ctx.fillRect(b.x - 39, b.y + 9, 78 * b.build, 7);
        ctx.fillStyle = '#fff'; ctx.font = 'bold ' + Math.round(10 / Math.min(1, Z())) + 'px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🔧 ' + Math.round(b.build * 100) + '%', b.x, b.y + 30);
        continue;
      }
      if (state.selBld === b) { ctx.save(); ctx.strokeStyle = '#3dff7a'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(b.x, b.y + sz * 0.22, sz * 0.5, sz * 0.22, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
      drawBuildingVector(b);
      drawHpBar(b.x, b.y - sz * 0.44, 68, b.hp, b.maxHp, b.faction);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = 'bold ' + Math.round(10 / Math.min(1, Z())) + 'px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, b.x, b.y + sz * 0.48);
    }

    const orderedUnits = state.units.slice().sort(function (a, b) { return (a.air ? 1 : 0) - (b.air ? 1 : 0); });
    for (const u of orderedUnits) {
      const sz = u.type === 'zeppelin' ? 104 : (u.type === 'marine' ? 50 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 82 : 68));
      if (state.selectedIds.includes(u.id)) {
        ctx.strokeStyle = '#3dff7a';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(u.x, u.y + sz * 0.22, sz * 0.4, sz * 0.18, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawUnitVector(u);
      drawHpBar(u.x, u.y - sz * 0.42, 44, u.hp, u.maxHp, u.faction);
    }

    for (const bm of state.bombs) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.8)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bm.x, bm.y, 16, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = bm.color;
      ctx.beginPath();
      ctx.ellipse(bm.x, bm.y - bm.altitude, 5, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const tr of state.tracers) {
      ctx.strokeStyle = tr.color;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(tr.x1, tr.y1);
      ctx.lineTo(tr.x2, tr.y2);
      ctx.stroke();
    }

    for (const p of state.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle || 0);
      ctx.fillStyle = p.color;
      ctx.fillRect(-8, -2.5, 14, 5);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath(); ctx.arc(-9, 0, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    for (const ex of state.explosions) {
      const alpha = Math.max(0, ex.life / (ex.maxLife || 0.45));
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = ex.color;
      ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r * 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    if (state.gameOver) {
      ctx.fillStyle = 'rgba(4, 8, 15, 0.78)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state.gameOver, w / 2, h / 2);
    }
  }

  let lastTime = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    if (state.box) { ctx.save(); ctx.strokeStyle = '#3dff7a'; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.fillStyle = 'rgba(61,255,122,.10)';
      const bx = state.box; ctx.fillRect(Math.min(bx.x0, bx.x1), Math.min(bx.y0, bx.y1), Math.abs(bx.x1 - bx.x0), Math.abs(bx.y1 - bx.y0)); ctx.strokeRect(Math.min(bx.x0, bx.x1), Math.min(bx.y0, bx.y1), Math.abs(bx.x1 - bx.x0), Math.abs(bx.y1 - bx.y0)); ctx.restore(); }
    renderConsole(false);
    drawMini();
    requestAnimationFrame(loop);
  }

  function pickRace(r) {
    setRace(r); initMatch(); renderConsole(true);
    const ov = document.getElementById('raceOv'); if (ov) ov.remove();
    state.paused = false;
    setTimeout(function () { showBanner(T('أول هجوم للعدو بعد ') + (Math.round(D().first / 30) / 2) + T(' دقائق — ابنِ قاعدتك!')); }, 600);
  }
  function openExt(url) { try { window.open(url, '_system'); } catch (e) { location.href = url; } }
  function openSupport() { location.href = 'mailto:' + SUPPORT_MAIL + '?subject=' + encodeURIComponent('Galaxy War - Support'); }
  window.__scRate = function () { showRate(); };
  window.__scDbg = function () { return { c: Math.floor(state.crystals), n: state.crystalNodes.map(function (n) { return Math.round(n.amount); }), h: state.units.filter(function (u) { return u.type === "harvester"; }).map(function (u) { return u.faction[0] + Math.round(u.carry || 0); }) }; };
  function showRate() {
    let rated = false; try { rated = localStorage.getItem('gw_rated') === '1'; } catch (e) {}
    if (rated || document.getElementById('rateOv')) return;
    const o = document.createElement('div'); o.id = 'rateOv';
    o.innerHTML = '<div class="rb"><h2>' + T('🏆 انتصار!') + '</h2><div class="stars">★★★★★</div><p>' + T('قيّمنا في جوجل إذا أعجبتك اللعبة') + '</p>' +
      '<button class="go">' + T('⭐ قيّم الآن') + '</button><button class="later">' + T('لاحقاً') + '</button></div>';
    document.body.appendChild(o);
    o.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    o.querySelector('.go').onclick = function () { try { localStorage.setItem('gw_rated', '1'); } catch (e) {}
      location.href = 'market://details?id=' + STORE_ID; setTimeout(function () { openExt('https://play.google.com/store/apps/details?id=' + STORE_ID); }, 700); o.remove(); };
    o.querySelector('.later').onclick = function () { o.remove(); };
  }
  (function raceMenu() {
    const ov = document.createElement('div'); ov.id = 'raceOv';
    ov.innerHTML = T('<div class="rbox"><h2>اختر جيشك</h2><div class="rrow">') +
      T('<button data-r="human"><img src="assets/player_command.png"><b>البشر</b><span>دبابات • مدفعية • طائرات</span></button>') +
      T('<button data-r="organic"><img src="assets/org_command.png"><b>العضويون</b><span>وحوش • مخلوقات حصار • مقاتلات حية</span></button>') +
      '<button data-r="plasma" class="pl"><img src="assets/pla_command.png"><b>' + T('البلازما') + '</b><span>' + T('دروع طاقة • دبابات حوّامة • عنكبوت مدفعي') + '</span></button>' +
      '</div><p>' + T('العدو هيكون من الجيشين التانيين') + '</p>' +
      '<div class="drow"><span>' + T('مستوى الصعوبة') + '</span>' + ['easy', 'normal', 'hard'].map(function (d) { return '<button class="dbtn' + (d === DIFF ? ' on' : '') + '" data-d="' + d + '">' + T({ easy: 'سهل', normal: 'متوسط', hard: 'صعب' }[d]) + '</button>'; }).join('') + '</div>' +
      '<button class="sup">' + T('✉ الدعم والشكاوى') + '</button></div>';
    document.body.appendChild(ov);
    ov.querySelectorAll('button[data-r]').forEach(function (b) { b.onclick = function () { pickRace(b.dataset.r); }; });
    ov.querySelectorAll('.dbtn').forEach(function (b) { b.onclick = function () { DIFF = b.dataset.d; try { localStorage.setItem('gw_diff', DIFF); } catch (e) {} ov.querySelectorAll('.dbtn').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    ov.querySelector('.sup').onclick = openSupport;
  })();
  state.paused = true;
  initMatch();
  requestAnimationFrame(loop);
})();
