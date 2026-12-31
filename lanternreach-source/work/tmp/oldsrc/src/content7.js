// Lanternreach, Dec 24: eight dungeons, each with three bosses and the best treasure in the game.
// Under Blackmire: the Drowned Depths (through the whirlpool), the Rotroot Warrens and Mudwallow Caverns.
// Under the Sunscar Desert: the Sunken Vaults (beneath the temple's pyramid), the Eye of the Storm (up the tornado),
// the Marrow Deeps, Wurmhollow and the Stingdeep Hive. All names are original. Places are in world steps (see caves.js).

// every dungeon's halls, from the layout in caves.js: [x, z, r] of the rooms, mirrored for some
const OZ = { drowned: 2600, rotroot: 3200, mudwallow: 3800, vaults: 4400, storm: 5000, marrow: 5600, wurmhollow: 6200, hive: 6800 };
const FLIP = { drowned: 1, rotroot: -1, mudwallow: 1, vaults: -1, storm: 1, marrow: -1, wurmhollow: 1, hive: -1 };
export const room = (id, n) => { const f = FLIP[id], o = OZ[id], R = [[0, 0, 12], [6 * f, 48, 16], [-56 * f, 88, 19], [56 * f, 94, 16], [0, 146, 23], [-58 * f, 192, 16], [0, 246, 28]][n]; return { x: 3000 + R[0], z: o + R[1], r: R[2] }; };

export const AREAS7 = Object.entries({ drowned: 'The Drowned Depths', rotroot: 'The Rotroot Warrens', mudwallow: 'Mudwallow Caverns', vaults: 'The Sunken Vaults', storm: 'The Eye of the Storm', marrow: 'The Marrow Deeps', wurmhollow: 'Wurmhollow', hive: 'The Stingdeep Hive' })
  .map(([id, name]) => ({ name, x: 3000, z: OZ[id] + 120, r: 200 }));

const B = (o) => Object.assign({ elite: true, boss: true, dboss: true, respawn: 90, atk: 2.3, move: 3.8, aggro: 12, range: 4.2, dmg: 0.95 }, o);
const HU = (o) => Object.assign({ tunic: 0x5a5a5a, legs: 0x3a3a3a, skin: 0xc8a080, hair: 0x2a2a2a }, o);
export const MOBS7 = {
  // ---- the Drowned Depths, 28 to 30 ----
  murkfin: { name: 'Deepwater Murkfin', lv: [28, 29], hp: 1.15, dmg: 1.05, atk: 2.3, move: 3.6, aggro: 8, range: 2.3, r: 1.2, top: 2.0, swim: true, junk: [['Murky Scale', 3], ['Deep Pearl', 6]] },
  drowner: { name: 'Drowned Deckhand', lv: [28, 29], hp: 1.05, dmg: 1.05, atk: 2.0, move: 4.0, aggro: 9, range: 2.1, r: 0.6, top: 2.1, bleed: true,
    look: HU({ tunic: 0x3a5a5a, legs: 0x2a3a3a, skin: 0x8ab0a8, hair: 0x2a4a3a, sword: true, bladeC: 0x8a9a8a, eyeGlow: 0x7affe0 }), junk: [['Waterlogged Coin', 3], ['Rotted Rope', 1]] },
  tidewisp: { name: 'Tide Wisp', lv: [29, 30], hp: 0.85, dmg: 1.05, atk: 2.0, move: 4.2, aggro: 9, range: 2.4, r: 0.8, top: 2.6, spit: true, fly: true, snare: true, junk: [['Sea Spark', 3]] },
  murgle: B({ name: 'Tidecaller Murgle', lv: [28, 28], hp: 4.0, r: 1.0, top: 3.4, scale: 1.6, spit: true, snare: true, summon: 'murkfin', summonLv: 27,
    slamMsg: 'Murgle raises the tide. Get out of the red ring!', callMsg: 'Murgle calls the murkfins up from the deep!',
    look: HU({ garb: 'murgle', big: true, tunic: 0x2a6a6a, legs: 0x1a3a3a, skin: 0x6ab0a0, hair: 0x2a5a4a, robe: true, skullStaff: true, hat: 'hood', hatc: 0x1a4a4a, eyeGlow: 0x7affe0 }), junk: [] }),
  eelmother: B({ name: 'The Eelmother', lv: [29, 29], hp: 4.3, r: 2.4, top: 3.0, swim: true, spit: true, summon: 'murkfin', summonLv: 28,
    slamMsg: 'The Eelmother coils to strike. Get out of the red ring!', callMsg: 'The Eelmother\u2019s brood wriggles out of the water!', junk: [] }),
  leviathan: B({ name: 'Leviathan of the Mire', lv: [30, 30], hp: 5.0, r: 2.8, top: 4.2, swim: true, spit: true, summon: 'drowner', summonLv: 29,
    slamMsg: 'The Leviathan rears out of the water. Get out of the red ring!', callMsg: 'The drowned crew answers the Leviathan\u2019s roar!', junk: [] }),
  // ---- the Rotroot Warrens, 24 to 26 ----
  sporeling: { name: 'Rotroot Sporeling', lv: [24, 25], hp: 1.2, dmg: 1.05, atk: 2.3, move: 3.4, aggro: 7, range: 2.3, r: 0.9, top: 2.4, snare: true, junk: [['Puffball Spore', 2], ['Rotroot Fibre', 2]] },
  rotcultist: { name: 'Rotroot Cultist', lv: [24, 25], hp: 1.0, dmg: 1.05, atk: 2.0, move: 4.0, aggro: 9, range: 2.3, r: 0.55, top: 2.1, spit: true,
    look: HU({ tunic: 0x4a5a2a, legs: 0x2a3020, skin: 0xa8b088, hair: 0x3a3a1a, robe: true, staff: true, hat: 'hood', hatc: 0x3a4a1a }), junk: [['Mossy Talisman', 3]] },
  behemoth: B({ name: 'The Fungal Behemoth', lv: [24, 24], hp: 4.0, r: 1.6, top: 4.0, frenzy: true, summon: 'sporeling', summonLv: 23,
    slamMsg: 'The Behemoth bursts its caps. Get out of the red ring!', callMsg: 'Sporelings sprout all around the Behemoth!', junk: [] }),
  gristle: B({ name: 'Witch Gristle', lv: [25, 25], hp: 4.2, r: 0.9, top: 3.2, scale: 1.5, spit: true, snare: true, summon: 'rotcultist', summonLv: 24,
    slamMsg: 'Gristle stirs her cauldron. Get out of the red ring!', callMsg: 'Gristle shrieks for her cultists!',
    look: HU({ garb: 'gristle', big: true, tunic: 0x3a4a1a, legs: 0x1a2010, skin: 0x8a9a6a, hair: 0xd8d8c8, robe: true, staff: true, hat: 'pointy', hatc: 0x2a3a10, eyeGlow: 0xc8ff4a }), junk: [] }),
  rotheartling: B({ name: 'The Rotroot Heart', lv: [26, 26], hp: 5.0, r: 2.2, top: 6.0, snare: true, summon: 'sporeling', summonLv: 25,
    slamMsg: 'The Rotroot Heart beats, and the ground heaves. Get out of the red ring!', callMsg: 'Roots split open and sporelings crawl out!', junk: [] }),
  // ---- Mudwallow Caverns, 26 to 28 ----
  mudgrub: { name: 'Mudwallow Grub', lv: [26, 27], hp: 1.0, dmg: 1, atk: 2.0, move: 4.0, aggro: 8, range: 1.9, r: 0.7, top: 1.6, pack: true, frenzy: true, junk: [['Grub Slime', 1], ['Shiny Pebble', 2]] },
  mudling: { name: 'Mudling', lv: [26, 27], hp: 1.25, dmg: 1.05, atk: 2.4, move: 3.4, aggro: 7, range: 2.3, r: 0.9, top: 2.4, snare: true, junk: [['Clump of River Clay', 1], ['Buried Ring', 5]] },
  mudgolem: B({ name: 'The Mud Golem', lv: [26, 26], hp: 4.3, r: 1.6, top: 4.4, frenzy: true, summon: 'mudling', summonLv: 25,
    slamMsg: 'The Golem slams both fists down. Get out of the red ring!', callMsg: 'Mudlings pull themselves out of the floor!', junk: [] }),
  grubqueen: B({ name: 'The Grub Queen', lv: [27, 27], hp: 4.2, r: 2.2, top: 3.0, frenzy: true, summon: 'mudgrub', summonLv: 26,
    slamMsg: 'The Grub Queen thrashes. Get out of the red ring!', callMsg: 'The Grub Queen lays a squirming clutch!', junk: [] }),
  gloomtooth: B({ name: 'Gloomtooth the Bog Troll', lv: [28, 28], hp: 5.0, r: 1.4, top: 4.6, scale: 2.0, frenzy: true, summon: 'mudling', summonLv: 27,
    slamMsg: 'Gloomtooth swings his tree-trunk club. Get out of the red ring!', callMsg: 'Gloomtooth stamps, and the mud comes alive!',
    look: HU({ big: true, tunic: 0x5a4a2a, legs: 0x3a2a1a, skin: 0x6a8a4a, hair: 0x2a3a1a, beard: true, beardC: 0x3a4a2a, sword: true, bladeC: 0x6a5a3a }), junk: [] }),
  // ---- the Sunken Vaults, 38 to 40 ----
  vaultguard: { name: 'Gilded Vault Guard', lv: [38, 39], hp: 1.15, dmg: 1.05, atk: 2.2, move: 3.6, aggro: 8, range: 2.2, r: 0.6, top: 2.2, frenzy: true,
    look: HU({ tunic: 0xa88a5a, legs: 0x6a5a3a, skin: 0xc8b090, hair: 0x3a2a1a, plate: 0xe0b850, helm: true, sword: true, bladeC: 0xffd070, cape: 0x8a2a1a }), junk: [['Gold Leaf Flake', 3], ['Vault Seal', 4]] },
  vaultscarab: { name: 'Treasure Scarab', lv: [38, 39], hp: 1.2, dmg: 1, atk: 2.3, move: 3.6, aggro: 7, range: 2.1, r: 1.0, top: 1.5, frenzy: true, junk: [['Gilded Shell', 4], ['Loose Gem', 7]] },
  vaultmummy: { name: 'Wrapped Courtier', lv: [39, 40], hp: 1.2, dmg: 1.05, atk: 2.3, move: 3.2, aggro: 7, range: 2.2, r: 0.6, top: 2.2, snare: true,
    look: HU({ tunic: 0xe0d4b4, legs: 0xc8bc9c, skin: 0xd8ccb0, hair: 0xc8bca0, robe: true, hat: 'hood', hatc: 0xe0d4b4, thin: true, eyeGlow: 0xffd060 }), junk: [['Golden Funeral Mask', 6], ['Linen Strip', 2]] },
  akhet: B({ name: 'Akhet, the Vault Warden', lv: [38, 38], hp: 4.3, r: 1.2, top: 4.2, scale: 1.9, frenzy: true, summon: 'vaultguard', summonLv: 37,
    slamMsg: 'Akhet brings down his golden glaive. Get out of the red ring!', callMsg: 'Akhet calls the vault guard to arms!',
    look: HU({ garb: 'akhet', big: true, tunic: 0xc8a050, legs: 0x6a5a3a, skin: 0x9a7a5a, hair: 0x1a1a1a, plate: 0xffd060, sword: true, bladeC: 0xfff0a0, cape: 0x6a1a2a }), junk: [] }),
  gserpent: B({ name: 'The Gilded Serpent', lv: [39, 39], hp: 4.4, r: 2.6, top: 3.4, spit: true, snare: true, summon: 'vaultscarab', summonLv: 38,
    slamMsg: 'The Serpent coils its golden length. Get out of the red ring!', callMsg: 'Scarabs pour out of the treasure heaps!', junk: [] }),
  sunking: B({ name: 'Pharos, the Undying Sun-King', lv: [40, 40], hp: 5.4, r: 1.2, top: 4.6, scale: 2.0, spit: true, summon: 'vaultmummy', summonLv: 39,
    slamMsg: 'Pharos calls down the noon sun. Get out of the red ring!', callMsg: 'Pharos wakes his courtiers from their long sleep!',
    look: HU({ garb: 'sunking', big: true, tunic: 0xffd060, legs: 0x8a5a1a, skin: 0xd8ccb0, hair: 0xf0e0c0, robe: true, cape: 0xd86a1a, staff: true, eyeGlow: 0xffe080 }), junk: [] }),
  // ---- the Eye of the Storm, 36 to 38 ----
  harpy: { name: 'Stormwing Harpy', lv: [36, 37], hp: 0.95, dmg: 1.05, atk: 2.0, move: 4.6, aggro: 9, range: 2.4, r: 0.9, top: 3.0, fly: true, pack: true, bleed: true, junk: [['Storm Feather', 2], ['Harpy Talon', 3]] },
  stormwisp: { name: 'Crackling Wisp', lv: [36, 37], hp: 0.85, dmg: 1.1, atk: 2.0, move: 4.2, aggro: 9, range: 2.4, r: 0.8, top: 2.6, spit: true, fly: true, snare: true, junk: [['Bottled Lightning', 4]] },
  cloudwarden: { name: 'Cloud Warden', lv: [37, 38], hp: 1.15, dmg: 1.05, atk: 2.2, move: 3.8, aggro: 8, range: 2.2, r: 0.6, top: 2.2, frenzy: true,
    look: HU({ tunic: 0xbfd8f0, legs: 0x6a7a9a, skin: 0xe0e8f0, hair: 0xf4f8ff, plate: 0xd8e8ff, helm: true, sword: true, bladeC: 0xbfe8ff, cape: 0x4a6aa8 }), junk: [['Cloudsilver Link', 3]] },
  skreela: B({ name: 'Skreela, Harpy Matriarch', lv: [36, 36], hp: 4.0, r: 1.4, top: 3.6, fly: true, bleed: true, summon: 'harpy', summonLv: 35,
    slamMsg: 'Skreela dives screaming. Get out of the red ring!', callMsg: 'Skreela screeches for her flock!', junk: [] }),
  thunderhead: B({ name: 'Thunderhead', lv: [37, 37], hp: 4.3, r: 1.6, top: 4.0, fly: true, spit: true, snare: true, summon: 'stormwisp', summonLv: 36,
    slamMsg: 'Thunderhead gathers lightning. Get out of the red ring!', callMsg: 'Thunderhead splits off crackling wisps!', junk: [] }),
  zephyrine: B({ name: 'Zephyrine, the Storm Queen', lv: [38, 38], hp: 5.2, r: 1.0, top: 4.0, scale: 1.8, spit: true, snare: true, summon: 'cloudwarden', summonLv: 37,
    slamMsg: 'Zephyrine calls down the storm. Get out of the red ring!', callMsg: 'Zephyrine summons her cloud wardens!',
    look: HU({ garb: 'zephyrine', big: true, tunic: 0xd8ecff, legs: 0x5a7ab0, skin: 0xeef4ff, hair: 0xffffff, robe: true, cape: 0x7ab0ff, staff: true, eyeGlow: 0x9ae8ff }), junk: [] }),
  // ---- the Marrow Deeps, 34 to 36 ----
  bonecrawler: { name: 'Marrow Deep Crawler', lv: [34, 35], hp: 1.05, dmg: 1, atk: 2.0, move: 4.6, aggro: 8, range: 2.0, r: 0.9, top: 1.5, snare: true, junk: [['Bone Chitin', 2]] },
  gravebound: { name: 'Gravebound Soldier', lv: [34, 35], hp: 1.1, dmg: 1.05, atk: 2.1, move: 3.8, aggro: 9, range: 2.2, r: 0.6, top: 2.2, bleed: true,
    look: HU({ tunic: 0xcabea0, legs: 0x9a8e74, skin: 0xe8e0cc, hair: 0xd8d0bc, plate: 0xd8ccb0, helm: true, sword: true, bladeC: 0xf0e8d0, eyeGlow: 0x9aff9a }), junk: [['Grave Wrapping', 2], ['Old War Medal', 5]] },
  ossmaw: B({ name: 'The Ossuary Maw', lv: [34, 34], hp: 4.2, r: 2.2, top: 3.2, spit: true, summon: 'bonecrawler', summonLv: 33,
    slamMsg: 'The Maw heaves up a flood of bones. Get out of the red ring!', callMsg: 'Crawlers spill out of the Maw!', junk: [] }),
  kethran: B({ name: 'Gravelord Kethran', lv: [35, 35], hp: 4.4, r: 1.0, top: 4.0, scale: 1.8, bleed: true, summon: 'gravebound', summonLv: 34,
    slamMsg: 'Kethran raises his grave-blade. Get out of the red ring!', callMsg: 'Kethran calls his dead legion to rise!',
    look: HU({ garb: 'kethran', big: true, tunic: 0x4a3a2a, legs: 0x2a2018, skin: 0xe8e0cc, hair: 0xd8d0bc, plate: 0x8a8070, sword: true, bladeC: 0x9aff9a, cape: 0x2a1a10, eyeGlow: 0x9aff9a }), junk: [] }),
  colossus: B({ name: 'The Bone Colossus', lv: [36, 36], hp: 5.2, r: 2.4, top: 7.0, frenzy: true, summon: 'gravebound', summonLv: 35,
    slamMsg: 'The Colossus stamps the ground. Get out of the red ring!', callMsg: 'Bones fly together into soldiers!', junk: [] }),
  // ---- Wurmhollow, 32 to 34 ----
  wurmspawn: { name: 'Wurmspawn', lv: [32, 33], hp: 1.1, dmg: 1, atk: 2.2, move: 3.8, aggro: 8, range: 2.3, r: 1.1, top: 1.9, spit: true, junk: [['Wurm Scale', 2], ['Glassy Egg Shard', 3]] },
  sandling: { name: 'Sandling', lv: [32, 33], hp: 1.25, dmg: 1.05, atk: 2.3, move: 3.6, aggro: 7, range: 2.2, r: 0.8, top: 2.2, snare: true, junk: [['Red Sand Core', 3]] },
  broodmother: B({ name: 'The Brood Mother', lv: [32, 32], hp: 4.1, r: 2.0, top: 2.8, snare: true, summon: 'wurmspawn', summonLv: 31,
    slamMsg: 'The Brood Mother spits a web of sand. Get out of the red ring!', callMsg: 'The Brood Mother\u2019s eggs crack open!', junk: [] }),
  thrasher: B({ name: 'Old Thrasher', lv: [33, 33], hp: 4.3, r: 2.6, top: 3.2, frenzy: true, summon: 'sandling', summonLv: 32,
    slamMsg: 'Old Thrasher thrashes through the sand. Get out of the red ring!', callMsg: 'Sandlings rise in Thrasher\u2019s wake!', junk: [] }),
  elderwurm: B({ name: 'The Elder Sandwurm', lv: [34, 34], hp: 5.2, r: 3.0, top: 4.6, spit: true, summon: 'wurmspawn', summonLv: 33,
    slamMsg: 'The Elder Sandwurm bursts up from below. Get out of the red ring!', callMsg: 'The Elder Sandwurm shakes loose its young!', junk: [] }),
  // ---- the Stingdeep Hive, 35 to 37 ----
  hivedrone: { name: 'Hive Drone', lv: [35, 36], hp: 1.2, dmg: 1.05, atk: 2.2, move: 4.2, aggro: 8, range: 2.3, r: 1.0, top: 1.5, bleed: true, junk: [['Amber Chitin', 2], ['Royal Jelly', 5]] },
  hivewasp: { name: 'Amber Wasp', lv: [35, 36], hp: 0.9, dmg: 1.05, atk: 1.9, move: 4.6, aggro: 9, range: 2.3, r: 0.8, top: 2.8, fly: true, pack: true, bleed: true, junk: [['Wasp Stinger', 3]] },
  hiveguard: B({ name: 'The Hive Guardian', lv: [35, 35], hp: 4.2, r: 2.0, top: 2.6, bleed: true, summon: 'hivedrone', summonLv: 34,
    slamMsg: 'The Guardian rears its great sting. Get out of the red ring!', callMsg: 'Drones swarm to defend the hive!', junk: [] }),
  venomweaver: B({ name: 'Venomweaver', lv: [36, 36], hp: 4.3, r: 2.0, top: 2.6, snare: true, spit: true, summon: 'hivewasp', summonLv: 35,
    slamMsg: 'Venomweaver sprays poison silk. Get out of the red ring!', callMsg: 'Wasps hatch from Venomweaver\u2019s webs!', junk: [] }),
  empress: B({ name: 'The Scorpion Empress', lv: [37, 37], hp: 5.2, r: 2.6, top: 3.2, bleed: true, summon: 'hivedrone', summonLv: 36,
    slamMsg: 'The Empress drives her sting into the floor. Get out of the red ring!', callMsg: 'The Empress calls her whole hive!', junk: [] }),
};

const sp = (m, id, n, cnt, pk) => { const R = room(id, n); return { m, x: R.x, z: R.z, r: Math.max(0, R.r - 4), n: cnt, pk: pk || [2, 3] }; };
const bs = (m, id, n, dz = 0) => { const R = room(id, n); return { m, x: R.x, z: R.z + dz, r: 0, n: 1 }; };
export const SPAWNS7 = [
  sp('murkfin', 'drowned', 1, 5), sp('drowner', 'drowned', 3, 5), sp('tidewisp', 'drowned', 5, 4, [1, 2]), sp('drowner', 'drowned', 5, 3), bs('murgle', 'drowned', 2), bs('eelmother', 'drowned', 4), bs('leviathan', 'drowned', 6, 8),
  sp('sporeling', 'rotroot', 1, 5), sp('rotcultist', 'rotroot', 3, 5), sp('sporeling', 'rotroot', 5, 4), sp('rotcultist', 'rotroot', 5, 3), bs('behemoth', 'rotroot', 2), bs('gristle', 'rotroot', 4), bs('rotheartling', 'rotroot', 6, 8),
  sp('mudgrub', 'mudwallow', 1, 6, [2, 4]), sp('mudling', 'mudwallow', 3, 5), sp('mudgrub', 'mudwallow', 5, 4, [2, 4]), sp('mudling', 'mudwallow', 5, 3), bs('mudgolem', 'mudwallow', 2), bs('grubqueen', 'mudwallow', 4), bs('gloomtooth', 'mudwallow', 6, 8),
  sp('vaultguard', 'vaults', 1, 5), sp('vaultscarab', 'vaults', 3, 5), sp('vaultmummy', 'vaults', 5, 4), sp('vaultguard', 'vaults', 5, 3), bs('akhet', 'vaults', 2), bs('gserpent', 'vaults', 4), bs('sunking', 'vaults', 6, 8),
  sp('harpy', 'storm', 1, 5), sp('stormwisp', 'storm', 3, 4, [1, 2]), sp('cloudwarden', 'storm', 3, 3), sp('cloudwarden', 'storm', 5, 4), sp('harpy', 'storm', 5, 3), bs('skreela', 'storm', 2), bs('thunderhead', 'storm', 4), bs('zephyrine', 'storm', 6, 8),
  sp('bonecrawler', 'marrow', 1, 5), sp('gravebound', 'marrow', 3, 5), sp('gravebound', 'marrow', 5, 4), sp('bonecrawler', 'marrow', 5, 3), bs('ossmaw', 'marrow', 2), bs('kethran', 'marrow', 4), bs('colossus', 'marrow', 6, 8),
  sp('wurmspawn', 'wurmhollow', 1, 5), sp('sandling', 'wurmhollow', 3, 5), sp('wurmspawn', 'wurmhollow', 5, 4), sp('sandling', 'wurmhollow', 5, 3), bs('broodmother', 'wurmhollow', 2), bs('thrasher', 'wurmhollow', 4), bs('elderwurm', 'wurmhollow', 6, 8),
  sp('hivedrone', 'hive', 1, 5), sp('hivewasp', 'hive', 3, 5), sp('hivedrone', 'hive', 5, 4), sp('hivewasp', 'hive', 5, 3), bs('hiveguard', 'hive', 2), bs('venomweaver', 'hive', 4), bs('empress', 'hive', 6, 8),
];

// ---------- quests: four for each dungeon, from the people who know the place ----------
const K = (m, n, label) => ({ t: 'kill', m, n, label });
const A = R => ({ x: R.x, z: R.z, r: R.r + 4 });
const need = lv => 15392 + 900 * (lv - 15);
function Q(id, name, giver, req, lv, obj, area, offer, prog, done, item, k = 0.12) {
  const q = { id, name, giver, req, lv, obj, area, offer, prog, done, rw: { xp: Math.round(need(lv) * k), gold: Math.round(lv * 12 + 40) } };
  if (item) q.rw.item = item; return q;
}
const H4 = (n, k, l) => k === 'w' ? { n, k: 'w', r: 4, l, d: Math.round(l * 3.5) } : k === 'a' ? { n, k: 'a', r: 4, l, h: Math.round(l * 10.5 + 40) } : { n, k: 'c', r: 4, l, cr: l + 2, rg: l };
// [id, giver, way in, trash, trash label, bosses [id, label, where], rewards, levels, opening line, last words]
const DQ = [
  ['drowned', 'cobb', 'the whirlpool in the middle of Blackmire, south-west of the crossroads', 'drowner', 'Drowned Deckhands', [['murgle', 'Tidecaller Murgle', 2], ['eelmother', 'The Eelmother', 4], ['leviathan', 'The Leviathan of the Mire', 6]],
    ['Tidecaller\u2019s Coral Charm', 'Eelhide Raiment', 'Leviathan\u2019s Fang'], [28, 30],
    'Thirty years I\u2019ve fished these meres, and last week the big one in the middle started turning. Round and round, a whirlpool, right in the bog. My boat went down it. So did my brother\u2019s nets. Something lives down there, Warden, and it\u2019s hungry.',
    'The whirlpool\u2019s gone quiet. I can hear the frogs again. You\u2019ve given Blackmire back its water.'],
  ['rotroot', 'iska', 'the cave mouth at the north foot of the western mountain, north-east of Reedwatch', 'rotcultist', 'Rotroot Cultists', [['behemoth', 'The Fungal Behemoth', 2], ['gristle', 'Witch Gristle', 4], ['rotheartling', 'The Rotroot Heart', 6]],
    ['Sporeproof Talisman', 'Witchroot Mantle', 'Heartwood Greatsword'], [24, 26],
    'The Rotheart is dead, but its roots weren\u2019t all in that grove. Some ran north, into a warren under the western mountain, and something there is growing a new heart. A witch tends it. I want it burned out, root and all.',
    'No more roots. No more rot. Reedwatch owes you more than I can say.'],
  ['mudwallow', 'maudrey', 'the cave mouth at the north foot of the eastern mountain, past the beetle flats', 'mudling', 'Mudlings', [['mudgolem', 'The Mud Golem', 2], ['grubqueen', 'The Grub Queen', 4], ['gloomtooth', 'Gloomtooth the Bog Troll', 6]],
    ['Wallow-Stone Charm', 'Mudplate Hauberk', 'Gloomtooth\u2019s Cleaver'], [26, 28],
    'There\u2019s a troll under the eastern mountain. Gloomtooth, the old folk call him. He\u2019s built himself a golem out of mud and keeps a grub queen like a pet. Every spring he raids Murkholm. This spring, we raid him.',
    'Gloomtooth\u2019s gone? Then this is the first spring in fifty years Murkholm can sleep. Thank you, Warden.'],
  ['vaults', 'lin', 'the stair that goes down in front of the temple\u2019s pyramid', 'vaultguard', 'Gilded Vault Guards', [['akhet', 'Akhet, the Vault Warden', 2], ['gserpent', 'The Gilded Serpent', 4], ['sunking', 'Pharos, the Undying Sun-King', 6]],
    ['Sun-King\u2019s Signet', 'Vaultwarden\u2019s Gilded Plate', 'Pharos\u2019s Sunstaff'], [38, 40],
    'The cult worships the sun. But the thing they really serve sleeps under the pyramid: Pharos, the Sun-King, who ruled this desert when it was green. If he wakes, the cult\u2019s fire will be the least of our troubles. Go down, Warden, and make sure he stays asleep. For good.',
    'Pharos is gone. The pyramid\u2019s light is just light now. You have ended the oldest evil in the desert.'],
  ['storm', 'oren', 'the tornado that spins over the Glittering Saltpan', 'cloudwarden', 'Cloud Wardens', [['skreela', 'Skreela, Harpy Matriarch', 2], ['thunderhead', 'Thunderhead', 4], ['zephyrine', 'Zephyrine, the Storm Queen', 6]],
    ['Eye of the Storm Charm', 'Stormwoven Robes', 'Thunderclap Warblade'], [36, 38],
    'That tornado over the saltpan has not moved in a month. A tornado that stands still! One of my drivers walked too close and it took him straight up. He came down two days later, babbling about a castle in the clouds and a queen made of wind. I think he was telling the truth.',
    'The tornado is gone and the sky is clear. My caravans can run again. Here, take this, and my thanks besides.'],
  ['marrow', 'mara', 'the cave mouth at the west edge of the Bonefield', 'gravebound', 'Gravebound Soldiers', [['ossmaw', 'The Ossuary Maw', 2], ['kethran', 'Gravelord Kethran', 4], ['colossus', 'The Bone Colossus', 6]],
    ['Gravelord\u2019s Phylactery', 'Marrowbone Mail', 'Colossus Femur Maul'], [34, 36],
    'The bones on the surface were only the top of it. There are halls below, Warden, whole halls built of bone, and something down there is putting the skeletons back together. A gravelord, if the carvings are right, and something even bigger.',
    'The bones are just bones again. I can study them in peace now, thanks to you.'],
  ['wurmhollow', 'ilsa', 'the cave mouth on the south side of the Red Dunes', 'sandling', 'Sandlings', [['broodmother', 'The Brood Mother', 2], ['thrasher', 'Old Thrasher', 4], ['elderwurm', 'The Elder Sandwurm', 6]],
    ['Wurmscale Charm', 'Shed-Skin Jerkin', 'Elder\u2019s Tooth Spear'], [32, 34],
    'The wurmlings in the Red Dunes come from somewhere. I tracked them to a hole in the south of the dunes, and I heard something down there breathing. Something the size of a hill.',
    'The Elder\u2019s dead? Then the dunes will finally keep still. I owe you a drink, and a map of every safe way across.'],
  ['hive', 'vey', 'the cave mouth at the foot of the southern mountain, east of Scorpion Canyon', 'hivedrone', 'Hive Drones', [['hiveguard', 'The Hive Guardian', 2], ['venomweaver', 'Venomweaver', 4], ['empress', 'The Scorpion Empress', 6]],
    ['Royal Amber Charm', 'Hiveguard Carapace', 'Empress\u2019s Stinger Blade'], [35, 37],
    'The Stingmother was only a daughter. Her mother, the Empress, lives in a hive under the southern mountain, and she\u2019s raising a thousand more. If we don\u2019t end her now, there won\u2019t be a canyon left.',
    'The hive is silent. The canyon is safe. You\u2019ve done what three generations of trackers couldn\u2019t.'],
];
export const QUESTS7 = [];
for (const [id, giver, way, trash, tl, bosses, items, [l0, l1], open, close] of DQ) {
  const n = 'dg_' + id, R = r => room(id, r), mid = Math.round((l0 + l1) / 2);
  QUESTS7.push(Q(n + '_0', 'Into ' + AREAS7.find(a => a.z === OZ[id] + 120).name.replace(/^The /, 'the '), giver, [], l0, [K(trash, 10, tl + ' slain')], A(R(1)),
    open + ' The way in is ' + way + '. Start by clearing the first halls: kill ten of the ' + tl.toLowerCase() + '.',
    'The way in is ' + way + '.', 'You came back! Good. Then it can be done. Now for the ones who rule down there.'));
  bosses.forEach(([b, bl, r], i) => {
    const last = i === 2;
    QUESTS7.push(Q(n + '_' + (i + 1), bl, giver, [n + '_' + i], last ? l1 : i ? mid : l0, [K(b, 1, bl + ' defeated')], A(R(r)),
      last ? `The last of them waits at the very end, in the deepest hall: ${bl}. Everything you have done down there leads to this. Watch for the red ring when it gathers itself, and end it.`
        : i ? `Next is ${bl}. Push on past the first boss\u2019s hall and find it. It\u2019s stronger than the first, so go in rested and with potions to hand.`
          : `The first of the three is ${bl}. It guards a hall off the first passages. Bosses down there drop the finest treasure in all of Lanternreach, if you live to pick it up.`,
      `${bl} is in the dungeon\u2019s ${last ? 'deepest hall' : i ? 'great middle hall' : 'side hall past the first passage'}. Get out of the red ring when it gathers itself.`,
      last ? close : 'One down. I knew you had it in you.', H4(items[i], ['c', 'a', 'w'][i], last ? l1 : i ? mid : l0), last ? 0.4 : 0.16));
  });
}
