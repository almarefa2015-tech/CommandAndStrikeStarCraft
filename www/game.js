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
     [
{id:uid(),x:540,y:500,gasLeft:2400,hasRefinery:false,owner:null},
{id:uid(),x:1200,y:560,gasLeft:3200,hasRefinery:false,owner:null},
{id:uid(),x:1840,y:900,gasLeft:2400,hasRefinery:false,owner:null}
];}

function centerOnPlayerBase(){
const c=state.buildings.find(b=>b.faction==='player'&&b.type==='command');
if(c){state.camX=Math.max(0,Math.min(WORLD_W-innerWidth,c.x-innerWidth*0.4));state.camY=Math.max(0,Math.min(WORLD_H-innerHeight,c.y-innerHeight*0.45));}
}

function initMatch(){
state.crystals=500;state.gas=120;state.units=[];state.buildings=[];state.projectiles=[];state.bombs=[];state.tracers=[];state.explosions=[];state.selectedIds=[];state.gameOver=null;
initResources();
addBuilding('player','command',420,340);addBuilding('player','factory',620,290);
addUnit('player','harvester',450,460);addUnit('player','harvester',500,480);addUnit('player','tank',640,430);addUnit('player','tank',700,460);addUnit('player','fighter',580,380);
addBuilding('enemy','command',1940,1020);addBuilding('enemy','factory',1760,1080);addBuilding('enemy','refinery',1840,900);addBuilding('enemy','turret',1650,960);
const ev=state.gasVents.find(v=>Math.hypot(v.x-1840,v.y-900)<60);if(ev){ev.hasRefinery=true;ev.owner='enemy';}
addUnit('enemy','tank',1620,1040);addUnit('enemy','tank',1680,1120);addUnit('enemy','fighter',1740,950);
centerOnPlayerBase();
}

const ACTIONS=[
{label:'مصفاة غاز',costC:120,costG:0,kind:'build_refinery'},
{label:'برج صواريخ',costC:110,costG:30,kind:'build',type:'turret'},
{label:'مصنع مركبات',costC:180,costG:60,kind:'build',type:'factory'},
{label:'حظيرة جوية',costC:220,costG:90,kind:'build',type:'hangar'},
{label:'حاصد موارد',costC:75,costG:15,kind:'unit',type:'harvester'},
{label:'دبابة قتالية',costC:130,costG:35,kind:'unit',type:'tank'},
{label:'قاذفة صواريخ',costC:190,costG:65,kind:'unit',type:'artillery'},
{label:'مقاتلة جوية',costC:150,costG:45,kind:'unit',type:'fighter'},
{label:'قاذفة جوية',costC:240,costG:80,kind:'unit',type:'bomber'},
{label:'منطاد قنابل',costC:340,costG:140,kind:'unit',type:'zeppelin'}
];

function getSpawnPoint(f,air){
const h=state.buildings.find(b=>b.faction===f&&(air?b.type==='hangar':b.type==='factory'))||state.buildings.find(b=>b.faction===f);
if(!h)return{x:450,y:400};const a=Math.random()*Math.PI*2;
return{x:Math.max(80,Math.min(WORLD_W-80,h.x+Math.cos(a)*78)),y:Math.max(80,Math.min(WORLD_H-80,h.y+Math.sin(a)*78))};
}

function executeAction(act){
if(state.gameOver)return;
if(state.crystals<act.costC||state.gas<act.costG){showBanner('الموارد غير كافية');return;}
if(act.kind==='build_refinery'){
const fv=state.gasVents.find(v=>!v.hasRefinery&&v.gasLeft>0);
if(!fv){showBanner('لا توجد فتحة غاز فارغة');return;}
state.crystals-=act.costC;fv.hasRefinery=true;fv.owner='player';addBuilding('player','refinery',fv.x,fv.y);showBanner('تم تركيب مصفاة الغاز');return;
}
const cmd=state.buildings.find(b=>b.faction==='player');if(!cmd)return;
if(act.kind==='build'){
if((act.type==='factory'||act.type==='hangar')&&state.buildings.some(b=>b.faction==='player'&&b.type===act.type)){showBanner('مبني بالفعل');return;}
state.crystals-=act.costC;state.gas-=act.costG;const a=state.buildings.length*1.15;
addBuilding('player',act.type,Math.max(220,Math.min(WORLD_W-220,cmd.x+Math.cos(a)*150)),Math.max(200,Math.min(WORLD_H-200,cmd.y+Math.sin(a)*140)));
showBanner('تم بناء '+act.label);
}else{
const air=['fighter','bomber','zeppelin'].includes(act.type);
if(air&&!state.buildings.some(b=>b.faction==='player'&&b.type==='hangar')){showBanner('ابنِ حظيرة جوية أولاً');return;}
state.crystals-=act.costC;state.gas-=act.costG;const sp=getSpawnPoint('player',air);addUnit('player',act.type,sp.x,sp.y);showBanner('تم تجهيز '+act.label);
}
}

const bar=document.getElementById('actionBar');
if(bar){bar.innerHTML='';for(const act of ACTIONS){const btn=document.createElement('button');btn.className='card-btn';btn.innerHTML='<div class="card-title">'+act.label+'</div><div class="card-cost">💎 '+act.costC+' | 🟢 '+act.costG+'</div>';btn.onclick=()=>executeAction(act);bar.appendChild(btn);}}

const bBase=document.getElementById('btnBase');if(bBase)bBase.onclick=centerOnPlayerBase;
const bSel=document.getElementById('btnSelectAll');if(bSel)bSel.onclick=()=>{state.selectedIds=state.units.filter(u=>u.faction==='player').map(u=>u.id);showBanner('تم تحديد '+state.selectedIds.length);};
const bAtk=document.getElementById('btnAttackAll');if(bAtk)bAtk.onclick=()=>{
const t=state.buildings.find(b=>b.faction==='enemy')||state.units.find(u=>u.faction==='enemy');if(!t)return;
const army=state.units.filter(u=>u.faction==='player'&&u.type!=='harvester');
for(const u of army){u.tx=t.x+(Math.random()-0.5)*90;u.ty=t.y+(Math.random()-0.5)*90;}
state.selectedIds=army.map(u=>u.id);showBanner('هجوم شامل!');
};

canvas.addEventListener('pointerdown',e=>{if(state.gameOver){initMatch();return;}state.dragging=true;state.dragStartX=e.clientX;state.dragStartY=e.clientY;state.movedDuringTouch=false;});
canvas.addEventListener('pointermove',e=>{if(!state.dragging)return;const dx=e.clientX-state.dragStartX,dy=e.clientY-state.dragStartY;if(Math.hypot(dx,dy)>8)state.movedDuringTouch=true;state.camX=Math.max(0,Math.min(WORLD_W-innerWidth,state.camX-dx));state.camY=Math.max(0,Math.min(WORLD_H-innerHeight,state.camY-dy));state.dragStartX=e.clientX;state.dragStartY=e.clientY;});
canvas.addEventListener('pointerup',e=>{
if(!state.dragging)return;state.dragging=false;if(state.movedDuringTouch)return;
const wx=e.clientX+state.camX,wy=e.clientY+state.camY;
const cu=state.units.find(u=>u.faction==='player'&&Math.hypot(u.x-wx,u.y-wy)<=u.radius+14);
if(cu){state.selectedIds=[cu.id];showBanner('تحديد: '+cu.label);return;}
if(state.selectedIds.length){const sel=state.units.filter(u=>state.selectedIds.includes(u.id)&&u.faction==='player');sel.forEach((u,i)=>{const a=(i/Math.max(1,sel.length))*Math.PI*2,r=sel.length>1?34:0;u.tx=Math.max(60,Math.min(WORLD_W-60,wx+Math.cos(a)*r));u.ty=Math.max(60,Math.min(WORLD_H-60,wy+Math.sin(a)*r));});}
});

function fireWeapon(a,t){
const dmg=a.dmg*getElevationBonus(a.x,a.y);
if(a.weapon==='bomb_drop'){state.bombs.push({x:t.x,y:t.y,altitude:145,fallSpeed:290,splashRadius:68,dmg,faction:a.faction,color:a.faction==='player'?'#fbbf24':'#ff6a2b'});return;}
if(a.weapon==='missile'){state.projectiles.push({x:a.x,y:a.y,tx:t.x,ty:t.y,target:t,dmg,color:a.faction==='player'?'#f59e0b':'#ff5522'});return;}
state.tracers.push({x1:a.x,y1:a.y,x2:t.x,y2:t.y,life:0.11,color:a.faction==='player'?'#fde047':'#fb7185'});t.hp-=dmg;
}

function update(dt){
if(state.gameOver)return;
state.resourceTimer+=dt;
if(state.resourceTimer>=2){
state.resourceTimer=0;
const h=state.units.filter(u=>u.faction==='player'&&u.type==='harvester').length;
if(h>0){let m=0;for(const n of state.crystalNodes){if(n.amount>0){const tk=Math.min(n.amount,h*7);n.amount-=tk;m+=tk;if(m>=h*14)break;}}state.crystals+=m;}
for(const v of state.gasVents){if(v.hasRefinery&&v.owner==='player'&&v.gasLeft>0){const tg=Math.min(v.gasLeft,14);v.gasLeft-=tg;state.gas+=tg;}}
}
state.enemyTimer+=dt;
if(state.buildings.some(b=>b.faction==='enemy')&&state.enemyTimer>=8){
state.enemyTimer=0;const p=['tank','tank','fighter','zeppelin'][Math.floor(Math.random()*4)];
const sp=getSpawnPoint('enemy',p==='fighter'||p==='zeppelin');addUnit('enemy',p,sp.x,sp.y);
const pt=state.units.find(u=>u.faction==='player')||state.buildings.find(b=>b.faction==='player');
if(pt)for(const eu of state.units.filter(u=>u.faction==='enemy')){eu.tx=pt.x+(Math.random()-0.5)*100;eu.ty=pt.y+(Math.random()-0.5)*100;}
}
for(const u of state.units){
u.timer=Math.max(0,u.timer-dt);const dx=u.tx-u.x,dy=u.ty-u.y,d=Math.hypot(dx,dy);
if(d>6){const s=Math.min(d,u.speed*dt);u.x+=(dx/d)*s;u.y+=(dy/d)*s;}
if(u.dmg>0&&u.timer<=0){const er=u.range*getElevationBonus(u.x,u.y);const t=state.units.find(o=>o.faction!==u.faction&&Math.hypot(o.x-u.x,o.y-u.y)<=er)||state.buildings.find(b=>b.faction!==u.faction&&Math.hypot(b.x-u.x,b.y-u.y)<=er);if(t){u.timer=u.cd;fireWeapon(u,t);}}
}
for(const b of state.buildings){b.timer=Math.max(0,b.timer-dt);if(b.dmg>0&&b.timer<=0){const t=state.units.find(u=>u.faction!==b.faction&&Math.hypot(u.x-b.x,u.y-b.y)<=b.range);if(t){b.timer=b.cd;fireWeapon(b,t);}}}
for(let i=state.bombs.length-1;i>=0;i--){const bm=state.bombs[i];bm.altitude-=bm.fallSpeed*dt;if(bm.altitude<=0){for(const u of state.units)if(u.faction!==bm.faction&&Math.hypot(u.x-bm.x,u.y-bm.y)<=bm.splashRadius)u.hp-=bm.dmg;for(const b of state.buildings)if(b.faction!==bm.faction&&Math.hypot(b.x-bm.x,b.y-bm.y)<=bm.splashRadius)b.hp-=bm.dmg;state.explosions.push({x:bm.x,y:bm.y,r:12,life:0.45,color:bm.color});state.bombs.splice(i,1);}}
for(let i=state.projectiles.length-1;i>=0
 
