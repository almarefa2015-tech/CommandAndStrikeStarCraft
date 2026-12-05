(function () {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (!canvas || !ctx) return;

  const WORLD_W = 2400;
  const WORLD_H = 1400;

  const state = {
    crystals: 500,
    gas: 120,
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
    enemyTimer: 0,
    resourceTimer: 0,
    gameOver: null
  };

  const HIGH_GROUNDS = [
    { x: 180, y: 160, w: 680, h: 420 },
    { x: 1540, y: 820, w: 680, h: 420 }
  ];

  const RAMPS = [
    { x: 860, y: 310, w: 220, h: 150 },
    { x: 1320, y: 940, w: 220, h: 150 }
  ];

  const ASSET_PATHS = {
    map: './assets/map_space_platform.jpg',
    crystal_node: './assets/crystal_node.jpg',
    gas_vent: './assets/gas_vent.jpg',
    player_command: './assets/player_command.jpg',
    player_factory: './assets/player_factory.jpg',
    player_hangar: './assets/player_hangar.jpg',
    player_refinery: './assets/player_refinery.jpg',
    player_turret: './assets/player_turret.jpg',
    player_tank: './assets/player_tank.jpg',
    player_artillery: './assets/player_artillery.jpg',
    player_harvester: './assets/player_harvester.jpg',
    player_fighter: './assets/player_fighter.jpg',
    player_bomber: './assets/player_bomber.jpg',
    player_zeppelin: './assets/player_zeppelin.jpg',
    enemy_command: './assets/enemy_command.jpg',
    enemy_factory: './assets/enemy_factory.jpg',
    enemy_turret: './assets/enemy_turret.jpg',
    enemy_tank: './assets/enemy_tank.jpg',
    enemy_fighter: './assets/enemy_fighter.jpg',
    enemy_zeppelin: './assets/enemy_zeppelin.jpg'
  };

  const sprites = {};
  for (const [key, src] of Object.entries(ASSET_PATHS)) {
    const img = new Image();
    img.loaded = false;
    img.onload = function () { img.loaded = true; };
    img.onerror = function () {
      if (!img.dataset.retried) {
        img.dataset.retried = '1';
        img.src = src.replace('./assets/', 'assets/');
      }
    };
    img.src = src;
    sprites[key] = img;
  }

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
      command:  { hp: 1700, radius: 56, range: 230, dmg: 24, cd: 1.0,  sprite: faction + '_command',  label: 'القيادة',        weapon: 'bullets' },
      factory:  { hp: 980,  radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_factory',  label: 'مصنع المركبات',  weapon: 'none' },
      hangar:   { hp: 920,  radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_hangar',   label: 'الحظيرة الجوية', weapon: 'none' },
      refinery: { hp: 860,  radius: 46, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_refinery', label: 'مصفاة الغاز',    weapon: 'none' },
      turret:   { hp: 680,  radius: 34, range: 300, dmg: 30, cd: 0.65, sprite: faction + '_turret',   label: 'برج صواريخ',     weapon: 'missile' }
    };
    const s = specs[type] || specs.turret;
    state.buildings.push({
      id: uid(), faction, type, x, y,
      hp: s.hp, maxHp: s.hp,
      radius: s.radius, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
      spriteKey: s.sprite, label: s.label, weapon: s.weapon
    });
  }

  function addUnit(faction, type, x, y) {
    const specs = {
      harvester: { hp: 280, speed: 98,  range: 0,   dmg: 0,  cd: 1.0,  radius: 22, air: false, sprite: faction + '_harvester', label: 'حاصد موارد',        weapon: 'none' },
      tank:      { hp: 480, speed: 108, range: 220, dmg: 28, cd: 0.75, radius: 26, air: false, sprite: faction + '_tank',      label: 'دبابة قتالية',      weapon: 'bullets' },
      artillery: { hp: 340, speed: 76,  range: 370, dmg: 56, cd: 1.65, radius: 26, air: false, sprite: faction + '_artillery', label: 'قاذفة صواريخ',      weapon: 'missile' },
      fighter:   { hp: 300, speed: 170, range: 245, dmg: 24, cd: 0.5,  radius: 24, air: true,  sprite: faction + '_fighter',   label: 'مقاتلة جوية',       weapon: 'bullets' },
      bomber:    { hp: 450, speed: 122, range: 235, dmg: 64, cd: 1.4,  radius: 28, air: true,  sprite: faction + '_bomber',    label: 'قاذفة صواريخ جوية', weapon: 'missile' },
      zeppelin:  { hp: 960, speed: 72,  range: 250, dmg: 78, cd: 1.7,  radius: 36, air: true,  sprite: faction + '_zeppelin',  label: 'منطاد قاذف قنابل',  weapon: 'bomb_drop' }
    };
    const s = specs[type] || specs.tank;
    state.units.push({
      id: uid(), faction, type, x, y,
      tx: x, ty: y,
      hp: s.hp, maxHp: s.hp,
      speed: s.speed, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
      radius: s.radius, air: s.air,
      spriteKey: s.sprite, label: s.label, weapon: s.weapon
    });
  }

  function initResources() {
    state.crystalNodes = [
      { id: uid(), x: 260,  y: 470,  amount: 2200 },
      { id: uid(), x: 320,  y: 530,  amount: 2200 },
      { id: uid(), x: 1160, y: 680,  amount: 3000 },
      { id: uid(), x: 1240, y: 740,  amount: 3000 },
      { id: uid(), x: 2080, y: 920,  amount: 2200 },
      { id: uid(), x: 2140, y: 990,  amount: 2200 }
    ];

    state.gasVents =
