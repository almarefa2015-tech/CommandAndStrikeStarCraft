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

  const FALLBACK_EXTS = ['.jpeg', '.png', '.webp'];
  const sprites = {};

  for (const [key, src] of Object.entries(ASSET_PATHS)) {
    const img = new Image();
    img.loaded = false;
    img.dataset.extIdx = '0';
    img.dataset.retriedRoot = '0';
    img.onload = function () { img.loaded = true; };
    img.onerror = function () {
      const idx = parseInt(img.dataset.extIdx || '0', 10);
      if (idx < FALLBACK_EXTS.length) {
        img.dataset.extIdx = String(idx + 1);
        img.src = src.replace(/\.jpg$/i, FALLBACK_EXTS[idx]);
      } else if (img.dataset.retriedRoot === '0') {
        img.dataset.retriedRoot = '1';
        img.dataset.extIdx = '0';
        img.src = src.replace('./assets/', 'assets/');
      }
    };
    img.src = src;
    sprites[key] = img;
  }
