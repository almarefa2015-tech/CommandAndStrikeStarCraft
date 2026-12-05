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
      command:  { hp: 1700, radius: 56, range: 230, dmg: 24, cd: 1.0,  sprite: faction + '_command',  label: 'القيادة',       weapon: 'bullets' },
      factory:  { hp: 980,  radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_factory',  label: 'مصنع المركبات', weapon: 'none' },
      hangar:   { hp: 920,  radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_hangar',   label: 'الحظيرة الجوية', weapon: 'none' },
      refinery: { hp: 860,  radius: 46, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_refinery', label: 'مصفاة الغاز',   weapon: 'none' },
      turret:   { hp: 680,  radius: 34, range: 300, dmg: 30, cd: 0.65, sprite: faction + '_turret',   label: 'برج صواريخ',   weapon: 'missile' }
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
      tank:      { hp: 480, speed: 108, range: 220, dmg: 28, cd: 0.75, radius: 26, air: false, sprite: faction + '_tank',      label: 'دبابة قتالية',       weapon: 'bullets' },
      artillery: { hp: 340, speed: 76,  range: 370, dmg: 56, cd: 1.65, radius: 26, air: false, sprite: faction + '_artillery', label: 'قاذفة صواريخ',       weapon: 'missile' },
      fighter:   { hp: 300, speed: 170, range: 245, dmg: 24, cd: 0.5,  radius: 24, air: true,  sprite: faction + '_fighter',   label: 'مقاتلة جوية',        weapon: 'bullets' },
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

    state.gasVents = [
      { id: uid(), x: 540,  y: 500, gasLeft: 2400, hasRefinery: false, owner: null },
      { id: uid(), x: 1200, y: 560, gasLeft: 3200, hasRefinery: false, owner: null },
      { id: uid(), x: 1840, y: 900, gasLeft: 2400, hasRefinery: false, owner: null }
    ];
  }

  function centerOnPlayerBase() {
    const cmd = state.buildings.find(function (b) { return b.faction === 'player' && b.type === 'command'; });
    if (cmd) {
      state.camX = Math.max(0, Math.min(WORLD_W - window.innerWidth, cmd.x - window.innerWidth * 0.4));
      state.camY = Math.max(0, Math.min(WORLD_H - window.innerHeight, cmd.y - window.innerHeight * 0.45));
    }
  }

  function initMatch() {
    state.crystals = 500;
    state.gas = 120;
    state.units = [];
    state.buildings = [];
    state.projectiles = [];
    state.bombs = [];
    state.tracers = [];
    state.explosions = [];
    state.selectedIds = [];
    state.gameOver = null;

    initResources();

    addBuilding('player', 'command', 420, 340);
    addBuilding('player', 'factory', 620, 290);
    addUnit('player', 'harvester', 450, 460);
    addUnit('player', 'harvester', 500, 480);
    addUnit('player', 'tank', 640, 430);
    addUnit('player', 'tank', 700, 460);
    addUnit('player', 'fighter', 580, 380);

    addBuilding('enemy', 'command', 1940, 1020);
    addBuilding('enemy', 'factory', 1760, 1080);
    addBuilding('enemy', 'refinery', 1840, 900);
    addBuilding('enemy', 'turret', 1650, 960);
    const enemyVent = state.gasVents.find(function (v) { return Math.hypot(v.x - 1840, v.y - 900) < 60; });
    if (enemyVent) { enemyVent.hasRefinery = true; enemyVent.owner = 'enemy'; }

    addUnit('enemy', 'tank', 1620, 1040);
    addUnit('enemy', 'tank', 1680, 1120);
    addUnit('enemy', 'fighter', 1740, 950);

    centerOnPlayerBase();
  }

  const ACTIONS = [
    { label: 'مصفاة على فتحة غاز', costC: 120, costG: 0,   kind: 'build_refinery' },
    { label: 'برج صواريخ',        costC: 110, costG: 30,  kind: 'build', type: 'turret' },
    { label: 'مصنع مركبات',       costC: 180, costG: 60,  kind: 'build', type: 'factory' },
    { label: 'حظيرة جوية',        costC: 220, costG: 90,  kind: 'build', type: 'hangar' },
    { label: 'حاصد موارد',        costC: 75,  costG: 15,  kind: 'unit',  type: 'harvester' },
    { label: 'دبابة قتالية',       costC: 130, costG: 35,  kind: 'unit',  type: 'tank' },
    { label: 'قاذفة صواريخ',       costC: 190, costG: 65,  kind: 'unit',  type: 'artillery' },
    { label: 'مقاتلة جوية',        costC: 150, costG: 45,  kind: 'unit',  type: 'fighter' },
    { label: 'قاذفة صواريخ جوية', costC: 240, costG: 80,  kind: 'unit',  type: 'bomber' },
    { label: 'منطاد قاذف قنابل',  costC: 340, costG: 140, kind: 'unit',  type: 'zeppelin' }
  ];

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
      showBanner('الجواهر أو الغاز غير كافيين');
      return;
    }

    if (act.kind === 'build_refinery') {
      const freeVent = state.gasVents.find(function (v) { return !v.hasRefinery && v.gasLeft > 0; });
      if (!freeVent) {
        showBanner('لا توجد فتحة غاز فارغة متاحة حالياً');
        return;
      }
      state.crystals -= act.costC;
      freeVent.hasRefinery = true;
      freeVent.owner = 'player';
      addBuilding('player', 'refinery', freeVent.x, freeVent.y);
      showBanner('تم تركيب مصفاة الغاز فوق الفتحة');
      return;
    }

    const cmd = state.buildings.find(function (b) { return b.faction === 'player'; });
    if (!cmd) return;

    if (act.kind === 'build') {
      if (act.type === 'factory' && state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'factory'; })) {
        showBanner('مصنع المركبات مبني بالفعل');
        return;
      }
      if (act.type === 'hangar' && state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'hangar'; })) {
        showBanner('الحظيرة الجوية مبنية بالفعل');
        return;
      }
      state.crystals -= act.costC;
      state.gas -= act.costG;
      const angle = state.buildings.length * 1.15;
      const bx = Math.max(220, Math.min(WORLD_W - 220, cmd.x + Math.cos(angle) * 150));
      const by = Math.max(200, Math.min(WORLD_H - 200, cmd.y + Math.sin(angle) * 140));
      addBuilding('player', act.type, bx, by);
      showBanner('تم بناء ' + act.label);
    } else {
      const isAir = ['fighter', 'bomber', 'zeppelin'].includes(act.type);
      if (isAir && !state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'hangar'; })) {
        showBanner('ابنِ حظيرة جوية أولاً');
        return;
      }
      state.crystals -= act.costC;
      state.gas -= act.costG;
      const sp = getSpawnPoint('player', isAir);
      addUnit('player', act.type, sp.x, sp.y);
      showBanner('تم تجهيز ' + act.label);
    }
  }

  function renderActionBar() {
    const bar = document.getElementById('actionBar');
    if (!bar) return;
    bar.innerHTML = '';
    for (const act of ACTIONS) {
      const btn = document.createElement('button');
      btn.className = 'card-btn';
      btn.innerHTML = '<div class="card-title">' + act.label + '</div><div class="card-cost">💎 ' + act.costC + ' | 🟢 ' + act.costG + '</div>';
      btn.onclick = function () { executeAction(act); };
      bar.appendChild(btn);
    }
  }
  renderActionBar();

  const btnBase = document.getElementById('btnBase');
  if (btnBase) btnBase.onclick = centerOnPlayerBase;

  const btnSelectAll = document.getElementById('btnSelectAll');
  if (btnSelectAll) {
    btnSelectAll.onclick = function () {
      state.selectedIds = state.units.filter(function (u) { return u.faction === 'player'; }).map(function (u) { return u.id; });
      showBanner('تم تحديد ' + state.selectedIds.length + ' وحدة');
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
      showBanner('تحرك هجومي شامل نحو العدو');
    };
  }

  canvas.addEventListener('pointerdown', function (e) {
    if (state.gameOver) {
      initMatch();
      return;
    }
    state.dragging = true;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.movedDuringTouch = false;
  });

  canvas.addEventListener('pointermove', function (e) {
    if (!state.dragging) return;
    const dx = e.clientX - state.dragStartX;
    const dy = e.clientY - state.dragStartY;
    if (Math.hypot(dx, dy) > 8) state.movedDuringTouch = true;
    state.camX = Math.max(0, Math.min(WORLD_W - window.innerWidth, state.camX - dx));
    state.camY = Math.max(0, Math.min(WORLD_H - window.innerHeight, state.camY - dy));
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
  });

  canvas.addEventListener('pointerup', function (e) {
    if (!state.dragging) return;
    state.dragging = false;
    if (state.movedDuringTouch) return;

    const wx = e.clientX + state.camX;
    const wy = e.clientY + state.camY;

    const clickedUnit = state.units.find(function (u) {
      return u.faction === 'player' && Math.hypot(u.x - wx, u.y - wy) <= u.radius + 14;
    });
    if (clickedUnit) {
      state.selectedIds = [clickedUnit.id];
      showBanner('تم تحديد: ' + clickedUnit.label);
      return;
    }

    if (state.selectedIds.length > 0) {
      const selected = state.units.filter(function (u) { return state.selectedIds.includes(u.id) && u.faction === 'player'; });
      selected.forEach(function (u, idx) {
        const a = (idx / Math.max(1, selected.length)) * Math.PI * 2;
        const r = selected.length > 1 ? 34 : 0;
        u.tx = Math.max(60, Math.min(WORLD_W - 60, wx + Math.cos(a) * r));
        u.ty = Math.max(60, Math.min(WORLD_H - 60, wy + Math.sin(a) * r));
      });
    }
  });

  function fireWeapon(attacker, target) {
    const elev = getElevationBonus(attacker.x, attacker.y);
    const dmg = attacker.dmg * elev;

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
    if (state.gameOver) return;

    state.resourceTimer += dt;
    if (state.resourceTimer >= 2.0) {
      state.resourceTimer = 0;

      const harvesters = state.units.filter(function (u) { return u.faction === 'player' && u.type === 'harvester'; }).length;
      if (harvesters > 0) {
        let minedCrystal = 0;
        for (const node of state.crystalNodes) {
          if (node.amount > 0) {
            const take = Math.min(node.amount, harvesters * 7);
            node.amount -= take;
            minedCrystal += take;
            if (minedCrystal >= harvesters * 14) break;
          }
        }
        state.crystals += minedCrystal;
      }

      for (const vent of state.gasVents) {
        if (vent.hasRefinery && vent.owner === 'player' && vent.gasLeft > 0) {
          const takeGas = Math.min(vent.gasLeft, 14);
          vent.gasLeft -= takeGas;
          state.gas += takeGas;
        }
      }
    }

    state.enemyTimer += dt;
    const enemyCmd = state.buildings.find(function (b) { return b.faction === 'enemy'; });
    if (enemyCmd && state.enemyTimer >= 8.0) {
      state.enemyTimer = 0;
      const pool = ['tank', 'tank', 'fighter', 'zeppelin'];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      const sp = getSpawnPoint('enemy', pick === 'fighter' || pick === 'zeppelin');
      addUnit('enemy', pick, sp.x, sp.y);

      const pTarget = state.units.find(function (u) { return u.faction === 'player'; }) || state.buildings.find(function (b) { return b.faction === 'player'; });
      if (pTarget) {
        for (const eu of state.units.filter(function (u) { return u.faction === 'enemy'; })) {
          eu.tx = pTarget.x + (Math.random() - 0.5) * 100;
          eu.ty = pTarget.y + (Math.random() - 0.5) * 100;
        }
      }
    }

    for (const u of state.units) {
      u.timer = Math.max(0, u.timer - dt);
      const dx = u.tx - u.x;
      const dy = u.ty - u.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 6) {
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
      if (b.dmg > 0 && b.timer <= 0) {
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
        state.explosions.push({ x: bm.x, y: bm.y, r: 12, maxR: bm.splashRadius, life: 0.45, color: bm.color });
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
        state.explosions.push({ x: p.x, y: p.y, r: 8, maxR: 44, life: 0.35, color: p.color });
        state.projectiles.splice(i, 1);
      } else {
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
        state.explosions.push({ x: u.x, y: u.y, r: 6, maxR: 38, life: 0.35, color: u.faction === 'player' ? '#38e8ff' : '#ff6a2b' });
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
        state.explosions.push({ x: b.x, y: b.y, r: 10, maxR: 75, life: 0.55, color: b.faction === 'player' ? '#38e8ff' : '#ff6a2b' });
        state.buildings.splice(i, 1);
      }
    }

    const playerHasCmd = state.buildings.some(function (b) { return b.faction === 'player' && b.type === 'command'; });
    const enemyHasCmd = state.buildings.some(function (b) { return b.faction === 'enemy' && b.type === 'command'; });
    if (!enemyHasCmd) state.gameOver = 'انتصار! تم تدمير قاعدة العدو — انقر لإعادة اللعب';
    else if (!playerHasCmd) state.gameOver = 'سقطت قاعدتك — انقر لإعادة المحاولة';

    const cEl = document.getElementById('crystals');
    const gEl = document.getElementById('gas');
    if (cEl) cEl.textContent = String(Math.floor(state.crystals));
    if (gEl) gEl.textContent = String(Math.floor(state.gas));
  }

  function drawEntitySprite(key, x, y, size, faction, label) {
    const img = sprites[key];
    if (img && img.loaded) {
      ctx.save();
      ctx.drawImage(img, x - size / 2, y - size / 2, size, size);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = faction === 'player' ? '#0e7490' : '#9a3412';
      ctx.strokeStyle = faction === 'player' ? '#38e8ff' : '#ff7838';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, size * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(label, x, y + 4);
      ctx.restore();
    }
  }

  function drawHpBar(x, y, w, hp, maxHp, faction) {
    const ratio = Math.max(0, Math.min(1, hp / maxHp));
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.fillRect(x - w / 2, y, w, 5);
    ctx.fillStyle = faction === 'player' ? '#22d3ee' : '#fb7138';
    ctx.fillRect(x - w / 2, y, w * ratio, 5);
  }

  function render() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(-state.camX, -state.camY);

    const mapImg = sprites.map;
    if (mapImg && mapImg.loaded) {
      ctx.drawImage(mapImg, 0, 0, WORLD_W, WORLD_H);
    } else {
      const grad = ctx.createLinearGradient(0, 0, WORLD_W, WORLD_H);
      grad.addColorStop(0, '#09111f');
      grad.addColorStop(0.5, '#131d2e');
      grad.addColorStop(1, '#1d1019');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    }

    for (const hg of HIGH_GROUNDS) {
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.25)';
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(hg.x, hg.y, hg.w, hg.h);
      ctx.setLineDash([]);
    }
    for (const r of RAMPS) {
      ctx.fillStyle = 'rgba(255, 215, 120, 0.12)';
      ctx.fillRect(r.x, r.y, r.w, r.h);
    }

    for (const vent of state.gasVents) {
      drawEntitySprite('gas_vent', vent.x, vent.y, 74, 'player', 'فتحة غاز');
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🟢 ' + vent.gasLeft, vent.x, vent.y + 44);
    }

    for (const node of state.crystalNodes) {
      if (node.amount <= 0) continue;
      drawEntitySprite('crystal_node', node.x, node.y, 64, 'player', 'جواهر');
      ctx.fillStyle = '#67e8f9';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💎 ' + node.amount, node.x, node.y + 38);
    }

    for (const b of state.buildings) {
      const sz = b.type === 'command' ? 132 : 104;
      drawEntitySprite(b.spriteKey, b.x, b.y, sz, b.faction, b.label);
      drawHpBar(b.x, b.y - sz * 0.44, 68, b.hp, b.maxHp, b.faction);
    }

    for (const u of state.units) {
      const sz = u.type === 'zeppelin' ? 98 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 76 : 64);
      if (state.selectedIds.includes(u.id)) {
        ctx.strokeStyle = '#38e8ff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(u.x, u.y + 8, sz * 0.34, sz * 0.2, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      drawEntitySprite(u.spriteKey, u.x, u.y, sz, u.faction, u.label);
      drawHpBar(u.x, u.y - sz * 0.4, 44, u.hp, u.maxHp, u.faction);
    }

    for (const bm of state.bombs) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bm.x, bm.y, 14, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = bm.color;
      ctx.beginPath();
      ctx.arc(bm.x, bm.y - bm.altitude, 7, 0, Math.PI * 2);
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
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const ex of state.explosions) {
      ctx.strokeStyle = ex.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();

    if (state.gameOver) {
      ctx.fillStyle = 'rgba(4, 8, 15, 0.78)';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px sans-serif';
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
    requestAnimationFrame(loop);
  }

  initMatch();
  requestAnimationFrame(loop);
})();
