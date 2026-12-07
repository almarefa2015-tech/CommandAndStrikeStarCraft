(function () {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  if (!canvas || !ctx) return;

  const WORLD_W = 2400;
  const WORLD_H = 1400;

  const HIGH_GROUNDS = [
    { x: 180, y: 160, w: 680, h: 420 },
    { x: 1540, y: 820, w: 680, h: 420 }
  ];

  const RAMPS = [
    { x: 860, y: 310, w: 220, h: 150 },
    { x: 1320, y: 940, w: 220, h: 150 }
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
    'enemy_bomber'
  ];

  const FIRST_ATTACK = 180; // seconds before the first enemy wave
  // which way each sprite faces in its picture (L = left, R = right)
  const FACING = { player_artillery: 'R', enemy_tank: 'R', enemy_artillery: 'R' };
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
      command:  { hp: 2400, radius: 58, range: 240, dmg: 22, cd: 1.05, sprite: faction + '_command',  label: 'القيادة',        weapon: 'bullets' },
      factory:  { hp: 1250, radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_factory',  label: 'مصنع المركبات',  weapon: 'none' },
      hangar:   { hp: 1150, radius: 48, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_hangar',   label: 'الحظيرة الجوية', weapon: 'none' },
      refinery: { hp: 1050, radius: 46, range: 0,   dmg: 0,  cd: 1.0,  sprite: faction + '_refinery', label: 'مصفاة الغاز',    weapon: 'none' },
      turret:   { hp: 920,  radius: 34, range: 310, dmg: 28, cd: 0.72, sprite: faction + '_turret',   label: 'برج صواريخ',     weapon: 'missile' }
    };
    const s = specs[type] || specs.turret;
    state.buildings.push({
      id: uid(), faction, type, x, y,
      hp: s.hp, maxHp: s.hp,
      radius: s.radius, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
      angle: faction === 'player' ? 0 : Math.PI,
      spriteKey: s.sprite, label: s.label, weapon: s.weapon
    });
  }

  function addUnit(faction, type, x, y) {
    const specs = {
      harvester: { hp: 360, speed: 102, range: 0,   dmg: 0,  cd: 1.0,  radius: 22, air: false, sprite: faction + '_harvester', label: 'حاصد موارد',        weapon: 'none' },
      tank:      { hp: 580, speed: 112, range: 225, dmg: 30, cd: 0.75, radius: 26, air: false, sprite: faction + '_tank',      label: 'دبابة قتالية',      weapon: 'bullets' },
      artillery: { hp: 410, speed: 80,  range: 375, dmg: 54, cd: 1.65, radius: 26, air: false, sprite: faction + '_artillery', label: 'قاذفة صواريخ',      weapon: 'missile' },
      fighter:   { hp: 340, speed: 175, range: 245, dmg: 24, cd: 0.55, radius: 24, air: true,  sprite: faction + '_fighter',   label: 'مقاتلة جوية',       weapon: 'bullets' },
      bomber:    { hp: 480, speed: 125, range: 235, dmg: 58, cd: 1.45, radius: 28, air: true,  sprite: faction + '_bomber',    label: 'قاذفة صواريخ جوية', weapon: 'missile' },
      zeppelin:  { hp: 780, speed: 68,  range: 240, dmg: 44, cd: 2.1,  radius: 36, air: true,  sprite: faction + '_zeppelin',  label: 'منطاد قاذف قنابل',  weapon: 'bomb_drop' }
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
  }

  function initResources() {
    state.crystalNodes = [
      { id: uid(), x: 260,  y: 470,  amount: 2600 },
      { id: uid(), x: 320,  y: 530,  amount: 2600 },
      { id: uid(), x: 1160, y: 680,  amount: 3400 },
      { id: uid(), x: 1240, y: 740,  amount: 3400 },
      { id: uid(), x: 2080, y: 920,  amount: 2600 },
      { id: uid(), x: 2140, y: 990,  amount: 2600 }
    ];

    state.gasVents = [
      { id: uid(), x: 540,  y: 500, gasLeft: 2800, hasRefinery: false, owner: null },
      { id: uid(), x: 1200, y: 560, gasLeft: 3600, hasRefinery: false, owner: null },
      { id: uid(), x: 1840, y: 900, gasLeft: 2800, hasRefinery: false, owner: null }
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

    // Player starting base & army
    addBuilding('player', 'command', 420, 340);
    addBuilding('player', 'factory', 620, 290);
    addBuilding('player', 'hangar', 310, 230);
    addBuilding('player', 'turret', 580, 460);
    addUnit('player', 'harvester', 450, 460);
    addUnit('player', 'harvester', 500, 480);
    addUnit('player', 'tank', 640, 430);
    addUnit('player', 'tank', 700, 460);
    addUnit('player', 'fighter', 580, 380);

    // Enemy starting base & balanced patrol
    addBuilding('enemy', 'command', 1940, 1020);
    addBuilding('enemy', 'factory', 1760, 1080);
    addBuilding('enemy', 'refinery', 1840, 900);
    addBuilding('enemy', 'turret', 1650, 960);
    const enemyVent = state.gasVents.find(function (v) { return Math.hypot(v.x - 1840, v.y - 900) < 60; });
    if (enemyVent) { enemyVent.hasRefinery = true; enemyVent.owner = 'enemy'; }

    addUnit('enemy', 'tank', 1760, 1000);
    addUnit('enemy', 'fighter', 1820, 960);

    centerOnPlayerBase();
  }

  const ACTIONS = [
    { label: 'مصفاة على فتحة غاز', costC: 120, costG: 0,   kind: 'build_refinery' },
    { label: 'برج صواريخ',         costC: 110, costG: 30,  kind: 'build', type: 'turret' },
    { label: 'مصنع مركبات',        costC: 180, costG: 60,  kind: 'build', type: 'factory' },
    { label: 'حظيرة جوية',         costC: 220, costG: 90,  kind: 'build', type: 'hangar' },
    { label: 'حاصد موارد',         costC: 75,  costG: 15,  kind: 'unit',  type: 'harvester' },
    { label: 'دبابة قتالية',       costC: 130, costG: 35,  kind: 'unit',  type: 'tank' },
    { label: 'قاذفة صواريخ',       costC: 190, costG: 65,  kind: 'unit',  type: 'artillery' },
    { label: 'مقاتلة جوية',        costC: 150, costG: 45,  kind: 'unit',  type: 'fighter' },
    { label: 'قاذفة صواريخ جوية',  costC: 240, costG: 80,  kind: 'unit',  type: 'bomber' },
    { label: 'منطاد قاذف قنابل',   costC: 340, costG: 140, kind: 'unit',  type: 'zeppelin' }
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
    if (state.gameOver) { initMatch(); return; }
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
    state.time += dt;
    if (state.gameOver) return;

    // Resource gathering every 2s
    state.resourceTimer += dt;
    if (state.resourceTimer >= 2.0) {
      state.resourceTimer = 0;

      const harvesters = state.units.filter(function (u) { return u.faction === 'player' && u.type === 'harvester'; }).length;
      if (harvesters > 0) {
        let minedCrystal = 0;
        for (const node of state.crystalNodes) {
          if (node.amount > 0) {
            const take = Math.min(node.amount, harvesters * 10);
            node.amount -= take;
            minedCrystal += take;
            if (minedCrystal >= harvesters * 20) break;
          }
        }
        state.crystals += minedCrystal;
      }

      for (const vent of state.gasVents) {
        if (vent.hasRefinery && vent.owner === 'player' && vent.gasLeft > 0) {
          const takeGas = Math.min(vent.gasLeft, 18);
          vent.gasLeft -= takeGas;
          state.gas += takeGas;
        }
      }
    }

    if (!state.warned && state.time >= FIRST_ATTACK - 20) { state.warned = true; showBanner('⚠ العدو يستعد للهجوم!'); }
    // Controlled enemy production (capped at 6 active enemy units so player can build & counter)
    const enemyCmd = state.buildings.find(function (b) { return b.faction === 'enemy'; });
    const activeEnemies = state.units.filter(function (u) { return u.faction === 'enemy'; });

    if (enemyCmd) {
      state.enemySpawnTimer += dt;
      if (state.enemySpawnTimer >= 16.0 && activeEnemies.length < 6) {
        state.enemySpawnTimer = 0;
        const pool = ['tank', 'fighter', 'zeppelin'];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const sp = getSpawnPoint('enemy', pick === 'fighter' || pick === 'zeppelin');
        addUnit('enemy', pick, sp.x, sp.y);
      }

      state.enemyWaveTimer += dt;
      if (state.time >= FIRST_ATTACK && state.enemyWaveTimer >= 35.0 && activeEnemies.length >= 2) {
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
    if (!enemyHasCmd) state.gameOver = 'انتصار! تم تدمير قاعدة العدو — انقر لإعادة اللعب';
    else if (!playerHasCmd) state.gameOver = 'سقطت قاعدتك — انقر لإعادة المحاولة';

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
    const sz = u.type === 'zeppelin' ? 104 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 82 : 68);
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
    ctx.translate(-state.camX, -state.camY);

    const mapImg = sprites.map;
    if (mapImg && mapImg.loaded) {
      ctx.drawImage(mapImg, 0, 0, WORLD_W, WORLD_H);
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
    } else {
      drawProceduralMap();
    }

    for (const vent of state.gasVents) {
      drawGasVent(vent.x, vent.y);
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🟢 ' + vent.gasLeft, vent.x, vent.y + 42);
    }

    for (const node of state.crystalNodes) {
      if (node.amount <= 0) continue;
      drawCrystalNode(node.x, node.y);
      ctx.fillStyle = '#67e8f9';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💎 ' + node.amount, node.x, node.y + 38);
    }

    for (const b of state.buildings) {
      const sz = b.type === 'command' ? 140 : 112;
      drawBuildingVector(b);
      drawHpBar(b.x, b.y - sz * 0.44, 68, b.hp, b.maxHp, b.faction);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, b.x, b.y + sz * 0.48);
    }

    const orderedUnits = state.units.slice().sort(function (a, b) { return (a.air ? 1 : 0) - (b.air ? 1 : 0); });
    for (const u of orderedUnits) {
      const sz = u.type === 'zeppelin' ? 104 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 82 : 68);
      if (state.selectedIds.includes(u.id)) {
        ctx.strokeStyle = '#38e8ff';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(u.x, u.y + 4, sz * 0.38, sz * 0.26, 0, 0, Math.PI * 2);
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
    requestAnimationFrame(loop);
  }

  initMatch();
  setTimeout(function () { showBanner('أول هجوم للعدو بعد 3 دقائق — ابنِ قاعدتك!'); }, 800);
  requestAnimationFrame(loop);
})();
