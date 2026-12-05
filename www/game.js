const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const WORLD_W = 2400;
const WORLD_H = 1400;

const state = {
  crystals: 500,
  energy: 150,
  camX: 120,
  camY: 120,
  dragging: false,
  dragStartX: 0,
  dragStartY: 0,
  movedDuringTouch: false,
  selectedIds: [],
  units: [],
  buildings: [],
  projectiles: [],
  lasers: [],
  explosions: [],
  enemyTimer: 0,
  incomeTimer: 0,
  gameOver: null
};

const HIGH_GROUNDS = [
  { x: 180, y: 160, w: 680, h: 420, label: 'هضبة القيادة' },
  { x: 1540, y: 820, w: 680, h: 420, label: 'مرتفع العدو' }
];

const RAMPS = [
  { x: 860, y: 310, w: 220, h: 150 },
  { x: 1320, y: 940, w: 220, h: 150 }
];

const ASSET_PATHS = {
  map: 'assets/map_space_platform.jpg',
  player_command: 'assets/player_command.jpg',
  player_factory: 'assets/player_factory.jpg',
  player_hangar: 'assets/player_hangar.jpg',
  player_refinery: 'assets/player_refinery.jpg',
  player_turret: 'assets/player_turret.jpg',
  player_tank: 'assets/player_tank.jpg',
  player_artillery: 'assets/player_artillery.jpg',
  player_harvester: 'assets/player_harvester.jpg',
  player_fighter: 'assets/player_fighter.jpg',
  player_bomber: 'assets/player_bomber.jpg',
  player_zeppelin: 'assets/player_zeppelin.jpg',
  enemy_command: 'assets/enemy_command.jpg',
  enemy_factory: 'assets/enemy_factory.jpg',
  enemy_turret: 'assets/enemy_turret.jpg',
  enemy_tank: 'assets/enemy_tank.jpg',
  enemy_fighter: 'assets/enemy_fighter.jpg',
  enemy_zeppelin: 'assets/enemy_zeppelin.jpg'
};

const sprites = {};
for (const [key, src] of Object.entries(ASSET_PATHS)) {
  const img = new Image();
  img.src = src;
  img.loaded = false;
  img.onload = () => { img.loaded = true; };
  sprites[key] = img;
}

function resize() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function showBanner(text) {
  const el = document.getElementById('statusBanner');
  el.textContent = text;
  el.style.display = 'block';
  clearTimeout(showBanner._t);
  showBanner._t = setTimeout(() => { el.style.display = 'none'; }, 2200);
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
    command:  { hp: 1600, radius: 56, range: 230, dmg: 22, cd: 1.1, sprite: `${faction}_command`, label: 'القيادة' },
    factory:  { hp: 950,  radius: 48, range: 0,   dmg: 0,  cd: 1.0, sprite: `${faction}_factory`, label: 'مصنع المركبات' },
    hangar:   { hp: 900,  radius: 48, range: 0,   dmg: 0,  cd: 1.0, sprite: `${faction}_hangar`,  label: 'الحظيرة الجوية' },
    refinery: { hp: 850,  radius: 46, range: 0,   dmg: 0,  cd: 1.0, sprite: `${faction}_refinery`,label: 'مصفاة البلورات' },
    turret:   { hp: 650,  radius: 34, range: 290, dmg: 28, cd: 0.75,sprite: `${faction}_turret`,  label: 'برج ليزر' }
  };
  const s = specs[type] || specs.turret;
  state.buildings.push({
    id: uid(), faction, type, x, y,
    hp: s.hp, maxHp: s.hp,
    radius: s.radius, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
    spriteKey: s.sprite, label: s.label
  });
}

function addUnit(faction, type, x, y) {
  const specs = {
    harvester: { hp: 260, speed: 95,  range: 0,   dmg: 0,  cd: 1.0, radius: 22, air: false, sprite: `${faction}_harvester`, label: 'حاصد موارد' },
    tank:      { hp: 460, speed: 105, range: 210, dmg: 26, cd: 0.9, radius: 26, air: false, sprite: `${faction}_tank`,      label: 'دبابة حوامة' },
    artillery: { hp: 320, speed: 75,  range: 360, dmg: 52, cd: 1.8, radius: 26, air: false, sprite: `${faction}_artillery`, label: 'مدفعية بلازما' },
    fighter:   { hp: 280, speed: 165, range: 240, dmg: 22, cd: 0.55,radius: 24, air: true,  sprite: `${faction}_fighter`,   label: 'مقاتلة نجمية' },
    bomber:    { hp: 440, speed: 120, range: 230, dmg: 60, cd: 1.5, radius: 28, air: true,  sprite: `${faction}_bomber`,    label: 'قاذفة ثقيلة' },
    zeppelin:  { hp: 900, speed: 70,  range: 270, dmg: 42, cd: 1.0, radius: 36, air: true,  sprite: `${faction}_zeppelin`,  label: 'منطاد حربي' }
  };
  const s = specs[type] || specs.tank;
  state.units.push({
    id: uid(), faction, type, x, y,
    tx: x, ty: y,
    hp: s.hp, maxHp: s.hp,
    speed: s.speed, range: s.range, dmg: s.dmg, cd: s.cd, timer: 0,
    radius: s.radius, air: s.air,
    spriteKey: s.sprite, label: s.label
  });
}

function initMatch() {
  state.crystals = 500;
  state.energy = 150;
  state.units = [];
  state.buildings = [];
  state.projectiles = [];
  state.lasers = [];
  state.explosions = [];
  state.selectedIds = [];
  state.gameOver = null;

  addBuilding('player', 'command', 420, 340);
  addBuilding('player', 'factory', 620, 290);
  addBuilding('player', 'refinery', 340, 480);
  addUnit('player', 'harvester', 460, 490);
  addUnit('player', 'tank', 640, 430);
  addUnit('player', 'tank', 700, 460);
  addUnit('player', 'fighter', 580, 380);

  addBuilding('enemy', 'command', 1940, 1020);
  addBuilding('enemy', 'factory', 1760, 1080);
  addBuilding('enemy', 'turret', 1650, 960);
  addUnit('enemy', 'tank', 1620, 1040);
  addUnit('enemy', 'tank', 1680, 1120);
  addUnit('enemy', 'fighter', 1740, 950);

  centerOnPlayerBase();
}

function centerOnPlayerBase() {
  const cmd = state.buildings.find(b => b.faction === 'player' && b.type === 'command');
  if (cmd) {
    state.camX = Math.max(0, Math.min(WORLD_W - window.innerWidth, cmd.x - window.innerWidth * 0.4));
    state.camY = Math.max(0, Math.min(WORLD_H - window.innerHeight, cmd.y - window.innerHeight * 0.45));
  }
}

const ACTIONS = [
  { label: 'برج ليزر', costC: 100, costE: 40, kind: 'build', type: 'turret' },
  { label: 'مصفاة بلورات', costC: 140, costE: 50, kind: 'build', type: 'refinery' },
  { label: 'مصنع مركبات', costC: 180, costE: 80, kind: 'build', type: 'factory' },
  { label: 'حظيرة جوية', costC: 220, costE: 100, kind: 'build', type: 'hangar' },
  { label: 'حاصد موارد', costC: 75, costE: 20, kind: 'unit', type: 'harvester' },
  { label: 'دبابة حوامة', costC: 130, costE: 40, kind: 'unit', type: 'tank' },
  { label: 'مدفعية بلازما', costC: 190, costE: 65, kind: 'unit', type: 'artillery' },
  { label: 'مقاتلة نجمية', costC: 150, costE: 50, kind: 'unit', type: 'fighter' },
  { label: 'قاذفة ثقيلة', costC: 240, costE: 85, kind: 'unit', type: 'bomber' },
  { label: 'منطاد حربي', costC: 360, costE: 130, kind: 'unit', type: 'zeppelin' }
];

function renderActionBar() {
  const bar = document.getElementById('actionBar');
  bar.innerHTML = '';
  for (const act of ACTIONS) {
    const btn = document.createElement('button');
    btn.className = 'card-btn';
    btn.innerHTML = `<div class="card-title">${act.label}</div><div class="card-cost">💎 ${act.costC} | ⚡ ${act.costE}</div>`;
    btn.onclick = () => executeAction(act);
    bar.appendChild(btn);
  }
}
renderActionBar();

function getSpawnPoint(faction, preferAir = false) {
  const hub = state.buildings.find(b =>
    b.faction === faction && (preferAir ? b.type === 'hangar' : b.type === 'factory')
  ) || state.buildings.find(b => b.faction === faction);
  if (!hub) return { x: 450, y: 400 };
  const angle = Math.random() * Math.PI * 2;
  return {
    x: Math.max(80, Math.min(WORLD_W - 80, hub.x + Math.cos(angle) * 78)),
    y: Math.max(80, Math.min(WORLD_H - 80, hub.y + Math.sin(angle) * 78))
  };
}

function executeAction(act) {
  if (state.gameOver) return;
  if (state.crystals < act.costC || state.energy < act.costE) {
    showBanner('الموارد غير كافية');
    return;
  }
  const cmd = state.buildings.find(b => b.faction === 'player');
  if (!cmd) return;

  if (act.kind === 'build') {
    if (act.type === 'factory' && state.buildings.some(b => b.faction === 'player' && b.type === 'factory')) {
      showBanner('مصنع المركبات مبني بالفعل');
      return;
    }
    if (act.type === 'hangar' && state.buildings.some(b => b.faction === 'player' && b.type === 'hangar')) {
      showBanner('الحظيرة الجوية مبنية بالفعل');
      return;
    }
    state.crystals -= act.costC;
    state.energy -= act.costE;
    const angle = (state.buildings.length * 1.15);
    const bx = Math.max(220, Math.min(WORLD_W - 220, cmd.x + Math.cos(angle) * 150));
    const by = Math.max(200, Math.min(WORLD_H - 200, cmd.y + Math.sin(angle) * 140));
    addBuilding('player', act.type, bx, by);
    showBanner(`تم بناء ${act.label}`);
  } else {
    const isAir = ['fighter', 'bomber', 'zeppelin'].includes(act.type);
    if (isAir && !state.buildings.some(b => b.faction === 'player' && b.type === 'hangar')) {
      showBanner('ابنِ حظيرة جوية أولاً');
      return;
    }
    state.crystals -= act.costC;
    state.energy -= act.costE;
    const sp = getSpawnPoint('player', isAir);
    addUnit('player', act.type, sp.x, sp.y);
    showBanner(`تم تدريب ${act.label}`);
  }
}

document.getElementById('btnBase').onclick = centerOnPlayerBase;

document.getElementById('btnSelectAll').onclick = () => {
  state.selectedIds = state.units.filter(u => u.faction === 'player').map(u => u.id);
  showBanner(`تم تحديد ${state.selectedIds.length} وحدة`);
};

document.getElementById('btnAttackAll').onclick = () => {
  const enemyCmd = state.buildings.find(b => b.faction === 'enemy');
  const target = enemyCmd || state.units.find(u => u.faction === 'enemy');
  if (!target) return;
  const army = state.units.filter(u => u.faction === 'player' && u.type !== 'harvester');
  for (const u of army) {
    u.tx = target.x + (Math.random() - 0.5) * 90;
    u.ty = target.y + (Math.random() - 0.5) * 90;
  }
  state.selectedIds = army.map(u => u.id);
  showBanner('تحرك هجومي شامل نحو قاعدة العدو');
};

canvas.addEventListener('pointerdown', (e) => {
  if (state.gameOver) {
    initMatch();
    return;
  }
  state.dragging = true;
  state.dragStartX = e.clientX;
  state.dragStartY = e.clientY;
  state.movedDuringTouch = false;
});

canvas.addEventListener('pointermove', (e) => {
  if (!state.dragging) return;
  const dx = e.clientX - state.dragStartX;
  const dy = e.clientY - state.dragStartY;
  if (Math.hypot(dx, dy) > 8) state.movedDuringTouch = true;
  state.camX = Math.max(0, Math.min(WORLD_W - window.innerWidth, state.camX - dx));
  state.camY = Math.max(0, Math.min(WORLD_H - window.innerHeight, state.camY - dy));
  state.dragStartX = e.clientX;
  state.dragStartY = e.clientY;
});

canvas.addEventListener('pointerup', (e) => {
  if (!state.dragging) return;
  state.dragging = false;
  if (state.movedDuringTouch) return;

  const wx = e.clientX + state.camX;
  const wy = e.clientY + state.camY;

  const clickedUnit = state.units.find(u => u.faction === 'player' && Math.hypot(u.x - wx, u.y - wy) <= u.radius + 14);
  if (clickedUnit) {
    state.selectedIds = [clickedUnit.id];
    showBanner(`تم تحديد: ${clickedUnit.label}`);
    return;
  }

  if (state.selectedIds.length > 0) {
    const selected = state.units.filter(u => state.selectedIds.includes(u.id) && u.faction === 'player');
    selected.forEach((u, idx) => {
      const a = (idx / Math.max(1, selected.length)) * Math.PI * 2;
      const r = selected.length > 1 ? 34 : 0;
      u.tx = Math.max(60, Math.min(WORLD_W - 60, wx + Math.cos(a) * r));
      u.ty = Math.max(60, Math.min(WORLD_H - 60, wy + Math.sin(a) * r));
    });
  }
});

function fireAtTarget(attacker, target) {
  const elev = getElevationBonus(attacker.x, attacker.y);
  const dmg = attacker.dmg * elev;
  if (attacker.type === 'artillery' || attacker.type === 'bomber' || attacker.type === 'zeppelin') {
    state.projectiles.push({
      x: attacker.x, y: attacker.y,
      tx: target.x, ty: target.y,
      target, dmg,
      color: attacker.faction === 'player' ? '#38e8ff' : '#ff6a2b'
    });
  } else {
    state.lasers.push({
      x1: attacker.x, y1: attacker.y,
      x2: target.x, y2: target.y,
      life: 0.14,
      color: attacker.faction === 'player' ? '#4df3ff' : '#ff6b2b'
    });
    target.hp -= dmg;
  }
}

function update(dt) {
  if (state.gameOver) return;

  state.incomeTimer += dt;
  if (state.incomeTimer >= 2.0) {
    state.incomeTimer = 0;
    const refineries = state.buildings.filter(b => b.faction === 'player' && b.type === 'refinery').length;
    const harvesters = state.units.filter(u => u.faction === 'player' && u.type === 'harvester').length;
    state.crystals += 12 + refineries * 10 + harvesters * 6;
    state.energy = Math.min(999, state.energy + 4 + refineries * 3);
  }

  state.enemyTimer += dt;
  const enemyCmd = state.buildings.find(b => b.faction === 'enemy');
  if (enemyCmd && state.enemyTimer >= 7.5) {
    state.enemyTimer = 0;
    const pool = ['tank', 'tank', 'fighter', 'zeppelin'];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    const sp = getSpawnPoint('enemy', pick === 'fighter' || pick === 'zeppelin');
    addUnit('enemy', pick, sp.x, sp.y);

    const pTarget = state.units.find(u => u.faction === 'player') || state.buildings.find(b => b.faction === 'player');
    if (pTarget) {
      for (const eu of state.units.filter(u => u.faction === 'enemy')) {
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
      const enemyUnit = state.units.find(o => o.faction !== u.faction && Math.hypot(o.x - u.x, o.y - u.y) <= effRange);
      const enemyBldg = !enemyUnit && state.buildings.find(b => b.faction !== u.faction && Math.hypot(b.x - u.x, b.y - u.y) <= effRange);
      const target = enemyUnit || enemyBldg;
      if (target) {
        u.timer = u.cd;
        fireAtTarget(u, target);
      }
    }
  }

  for (const b of state.buildings) {
    b.timer = Math.max(0, b.timer - dt);
    if (b.dmg > 0 && b.timer <= 0) {
      const target = state.units.find(u => u.faction !== b.faction && Math.hypot(u.x - b.x, u.y - b.y) <= b.range);
      if (target) {
        b.timer = b.cd;
        fireAtTarget(b, target);
      }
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
      state.explosions.push({ x: p.x, y: p.y, r: 8, maxR: 46, life: 0.35, color: p.color });
      state.projectiles.splice(i, 1);
    } else {
      const spd = 420 * dt;
      p.x += (dx / d) * spd;
      p.y += (dy / d) * spd;
    }
  }

  for (let i = state.lasers.length - 1; i >= 0; i--) {
    state.lasers[i].life -= dt;
    if (state.lasers[i].life <= 0) state.lasers.splice(i, 1);
  }

  for (let i = state.explosions.length - 1; i >= 0; i--) {
    const ex = state.explosions[i];
    ex.life -= dt;
    ex.r += 110 * dt;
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
      state.explosions.push({ x: b.x, y: b.y, r: 10, maxR: 75, life: 0.55, color: b.faction === 'player' ? '#38e8ff' : '#ff6a2b' });
      state.buildings.splice(i, 1);
    }
  }

  const playerHasCmd = state.buildings.some(b => b.faction === 'player' && b.type === 'command');
  const enemyHasCmd = state.buildings.some(b => b.faction === 'enemy' && b.type === 'command');
  if (!enemyHasCmd) state.gameOver = 'انتصار! تم تدمير قاعدة العدو — انقر لإعادة اللعب';
  else if (!playerHasCmd) state.gameOver = 'سقطت قاعدتك — انقر لإعادة المحاولة';

  document.getElementById('crystals').textContent = Math.floor(state.crystals);
  document.getElementById('energy').textContent = Math.floor(state.energy);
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
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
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

  for (const b of state.buildings) {
    const sz = b.type === 'command' ? 132 : 104;
    drawEntitySprite(b.spriteKey, b.x, b.y, sz, b.faction, b.label);
    drawHpBar(b.x, b.y - sz * 0.44, 68, b.hp, b.maxHp, b.faction);
  }

  for (const u of state.units) {
    const sz = u.type === 'zeppelin' ? 96 : (u.type === 'bomber' || u.type === 'tank' || u.type === 'artillery' ? 76 : 64);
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

  for (const l of state.lasers) {
    ctx.strokeStyle = l.color;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(l.x1, l.y1);
    ctx.lineTo(l.x2, l.y2);
    ctx.stroke();
  }

  for (const p of state.projectiles) {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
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
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.gameOver, window.innerWidth / 2, window.innerHeight / 2);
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
