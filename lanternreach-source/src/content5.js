// Lanternreach, Dec 24: the Sunscar Desert, a zone of its own south of the vale's mountains, through the Sunward Pass.
// Levels 30 to 40, after Blackmire. Eight areas, five towns and camps, and three hundred quests.
// The quests are put together from the pieces below (who asks, what for, where, and in whose words). All names are original.
// Places are in design units, like the rest of the south (data.js stretches them into the world).

export const AREAS5 = [
  { name: 'Dunehold', x: 58, z: 268, r: 16 },
  { name: 'Palmwell', x: 0, z: 362, r: 15 },
  { name: 'Redcliff Post', x: 120, z: 384, r: 10 },
  { name: 'Ashcamp', x: -100, z: 392, r: 10 },
  { name: 'The Sunken Temple', x: -62, z: 436, r: 18 },
  { name: 'The Glass Crater', x: 34, z: 438, r: 26 },
  { name: 'The Sunward Pass', x: 58, z: 214, r: 30 },
  { name: 'The Glittering Saltpan', x: -40, z: 292, r: 34 },
  { name: 'The Red Dunes', x: 112, z: 318, r: 40 },
  { name: 'Palmwell Oasis', x: -18, z: 344, r: 20 },
  { name: 'The Bonefield', x: -108, z: 330, r: 34 },
  { name: 'Scorpion Canyon', x: 102, z: 414, r: 40 },
  { name: 'The Sunscar Desert', x: 0, z: 352, r: 170 },
];

const DUST = { tunic: 0xc8a878, legs: 0x8a6a4a, skin: 0xb8865a, hair: 0x2a1a10, hat: 'hood', hatc: 0xd8c8a0, sword: true, bladeC: 0xc8c8c0 };
const SANDDEAD = { tunic: 0xd8ccb0, legs: 0xb8ac90, skin: 0xd8d0bc, hair: 0x8a8070, robe: true, hat: 'hood', hatc: 0xc8bca0, thin: true, staff: true };
const BRIGAND = { tunic: 0x8a2a22, legs: 0x4a2a1a, skin: 0xb8805a, hair: 0x1a1a1a, hat: 'hood', hatc: 0x6a1a14, bow: true };
const CULT = { tunic: 0xd8a030, legs: 0x6a3a1a, skin: 0xc8906a, hair: 0x2a1a10, hat: 'hood', hatc: 0xe8c050, staff: true };
const WARDEN = { tunic: 0xa88a5a, legs: 0x6a5a3a, skin: 0xc8b090, hair: 0x3a2a1a, plate: 0xc8a860, helm: true, sword: true, bladeC: 0xe8c070, cape: 0x8a5a2a };
const SLEEPER = { tunic: 0xe0d4b4, legs: 0xc8bc9c, skin: 0xd8ccb0, hair: 0xc8bca0, robe: true, hat: 'hood', hatc: 0xe0d4b4, thin: true };

// the creatures; pl is how the quests name a group of them, items are what their loot quests ask for
export const MOBS5 = {
  // the Sunward Pass and Dunehold, 30 to 31
  jackal: { name: 'Dunerunner Jackal', lv: [30, 31], hp: 1, dmg: 1.05, atk: 1.9, move: 5.4, aggro: 10, range: 2.0, r: 0.8, top: 1.7, pack: true, bleed: true, junk: [['Sand-Matted Fur', 3], ['Jackal Fang', 4]] },
  scarab: { name: 'Gilded Scarab', lv: [30, 31], hp: 1.25, dmg: 1, atk: 2.4, move: 3.4, aggro: 7, range: 2.1, r: 1.0, top: 1.5, frenzy: true, junk: [['Scarab Shell Chip', 3], ['Glinting Wing Case', 5]] },
  raider: { name: 'Dustveil Raider', lv: [30, 31], hp: 1, dmg: 1.05, atk: 1.9, move: 4.6, aggro: 8, range: 2.0, r: 0.55, top: 2.1, bleed: true, respawn: 40, look: DUST, junk: [['Dustveil Scarf', 3], ['Bent Copper Ring', 4]] },
  grinmaw: { name: 'Grinmaw the Packlord', lv: [31, 31], hp: 2.3, dmg: 0.94, atk: 1.9, move: 5.4, aggro: 10, range: 2.8, r: 1.4, top: 2.4, elite: true, pack: true, bleed: true, respawn: 45, junk: [['Packlord\'s Collar', 22]] },
  // the Glittering Saltpan, 31 to 32
  saltcrab: { name: 'Saltcrust Crab', lv: [31, 32], hp: 1.3, dmg: 1, atk: 2.4, move: 3.2, aggro: 7, range: 2.1, r: 1.0, top: 1.4, frenzy: true, junk: [['Salt-Rimed Claw', 3], ['Brine Pearl', 6]] },
  dustdevil: { name: 'Dust Devil', lv: [31, 32], hp: 0.85, dmg: 1.05, atk: 2.0, move: 4.4, aggro: 9, range: 2.4, r: 0.8, top: 2.6, spit: true, fly: true, snare: true, junk: [['Whirlwind Grit', 2], ['Sunspark Mote', 4]] },
  saltqueen: { name: 'The Salt Matriarch', lv: [32, 32], hp: 2.3, dmg: 0.94, atk: 2.5, move: 3.0, aggro: 9, range: 3.0, r: 2.0, top: 2.8, elite: true, frenzy: true, respawn: 45, junk: [['Matriarch\'s Salt Crown', 22]] },
  // the Red Dunes, 32 to 33
  prowler: { name: 'Dune Prowler', lv: [32, 33], hp: 1.35, dmg: 1.05, atk: 2.5, move: 4.4, aggro: 8, range: 2.6, r: 1.4, top: 2.6, frenzy: true, charge: true, junk: [['Prowler Claw', 4], ['Sandy Mane Tuft', 3]] },
  wurmling: { name: 'Red Wurmling', lv: [32, 33], hp: 1.15, dmg: 1, atk: 2.3, move: 3.6, aggro: 7, range: 2.4, r: 1.2, top: 2.0, spit: true, junk: [['Wurmling Tooth', 3], ['Ruddy Scale', 3]] },
  sandmaw: { name: 'Old Sandmaw', lv: [33, 33], hp: 2.3, dmg: 0.94, atk: 2.6, move: 3.2, aggro: 9, range: 3.4, r: 2.3, top: 3.0, elite: true, spit: true, respawn: 45, junk: [['Sandmaw\'s Great Tooth', 22]] },
  // Palmwell Oasis, 33 to 34
  basilisk: { name: 'Oasis Basilisk', lv: [33, 34], hp: 1.2, dmg: 1.05, atk: 2.3, move: 3.6, aggro: 8, range: 2.5, r: 1.1, top: 1.9, snare: true, junk: [['Mottled Hide', 3], ['Basilisk Eye', 5]] },
  snapper: { name: 'Reedsnapper', lv: [33, 34], hp: 1.15, dmg: 1, atk: 2.3, move: 3.4, aggro: 7, range: 2.2, r: 1.1, top: 1.6, swim: true, junk: [['Glossy Wart', 2], ['Snapper Tongue', 3]] },
  kite: { name: 'Carrion Kite', lv: [33, 34], hp: 0.9, dmg: 1, atk: 2.0, move: 4.4, aggro: 9, range: 2.4, r: 0.9, top: 3.0, spit: true, fly: true, junk: [['Kite Feather', 2], ['Dusty Plume', 3]] },
  jadeback: { name: 'Jadeback the Glutton', lv: [34, 34], hp: 2.3, dmg: 0.9, atk: 2.6, move: 3.0, aggro: 9, range: 3.4, r: 2.2, top: 3.0, elite: true, swim: true, spit: true, respawn: 45, junk: [['Jadeback\'s Gullet Stone', 22]] },
  // the Bonefield, 34 to 35
  sanddead: { name: 'Sandbound Dead', lv: [34, 35], hp: 1, dmg: 1.05, atk: 2.1, move: 3.8, aggro: 9, range: 2.4, r: 0.55, top: 2.1, spit: true, look: SANDDEAD, junk: [['Grave Wrapping', 2], ['Tarnished Amulet', 4]] },
  ashjackal: { name: 'Ashen Jackal', lv: [34, 35], hp: 1, dmg: 1.05, atk: 1.9, move: 5.4, aggro: 10, range: 2.0, r: 0.85, top: 1.8, pack: true, bleed: true, junk: [['Ashen Fang', 3], ['Cinder Pelt', 3]] },
  marrow: { name: 'Marrow Crawler', lv: [34, 35], hp: 1.05, dmg: 1, atk: 2.0, move: 4.6, aggro: 8, range: 2.0, r: 0.9, top: 1.5, snare: true, junk: [['Bone Chitin', 2], ['Marrow Silk', 3]] },
  marrowlord: { name: 'The Marrowlord', lv: [35, 35], hp: 2.4, dmg: 0.94, atk: 2.3, move: 3.8, aggro: 10, range: 3.0, r: 0.9, top: 3.0, elite: true, spit: true, respawn: 45, scale: 1.45,
    look: { big: true, tunic: 0xcabea0, legs: 0x9a8e74, skin: 0xe8e0cc, hair: 0xd8d0bc, beard: true, plate: 0xd8ccb0, cape: 0x5a3a2a, helm: true, sword: true, bladeC: 0xf0e8d0 }, junk: [['Marrowlord\'s Crown', 22]] },
  // Scorpion Canyon and Redcliff, 35 to 37
  scorpion: { name: 'Redcliff Scorpion', lv: [35, 36], hp: 1.3, dmg: 1.05, atk: 2.3, move: 4.2, aggro: 8, range: 2.4, r: 1.1, top: 1.6, bleed: true, junk: [['Scorpion Stinger', 4], ['Red Carapace Plate', 3]] },
  cliffkite: { name: 'Cliffscream Kite', lv: [35, 36], hp: 0.9, dmg: 1, atk: 2.0, move: 4.4, aggro: 9, range: 2.4, r: 0.9, top: 3.0, spit: true, fly: true, junk: [['Scarlet Pinion', 3], ['Kite Talon', 3]] },
  brigand: { name: 'Redhand Brigand', lv: [36, 37], hp: 1, dmg: 1.05, atk: 1.9, move: 4.6, aggro: 8, range: 2.0, r: 0.55, top: 2.1, bleed: true, respawn: 40, look: BRIGAND, junk: [['Brigand\'s Token', 2], ['Stolen Ore Sack', 4]] },
  shardling: { name: 'Mesa Shardling', lv: [36, 37], hp: 1.25, dmg: 1.05, atk: 2.3, move: 3.6, aggro: 7, range: 2.2, r: 0.7, top: 1.8, snare: true, junk: [['Mesa Shard', 2], ['Ochre Core', 4]] },
  stingmother: { name: 'The Stingmother', lv: [37, 37], hp: 2.4, dmg: 0.94, atk: 2.4, move: 4.0, aggro: 10, range: 3.2, r: 2.2, top: 2.6, elite: true, bleed: true, respawn: 45, junk: [['Stingmother\'s Barb', 22]] },
  // Ashcamp and the Sunken Temple, 37 to 39
  cultist: { name: 'Sunscorned Cultist', lv: [37, 38], hp: 1, dmg: 1.05, atk: 1.9, move: 4.4, aggro: 8, range: 2.2, r: 0.55, top: 2.1, spit: true, snare: true, respawn: 40, look: CULT, junk: [['Sunburst Charm', 2], ['Cult Ledger Page', 3]] },
  tguard: { name: 'Temple Warden', lv: [38, 39], hp: 1.15, dmg: 1.05, atk: 2.2, move: 3.6, aggro: 8, range: 2.2, r: 0.6, top: 2.2, frenzy: true, look: WARDEN, junk: [['Gilded Helm Crest', 3], ['Warden Seal', 4]] },
  sleeper: { name: 'Dustwrapped Sleeper', lv: [38, 39], hp: 1.2, dmg: 1.05, atk: 2.3, move: 3.2, aggro: 7, range: 2.2, r: 0.6, top: 2.2, snare: true, look: SLEEPER, junk: [['Linen Strip', 2], ['Scarab Amulet', 4]] },
  solenne: { name: 'High Priest Solenne', lv: [39, 39], hp: 2.5, dmg: 0.94, atk: 2.2, move: 3.8, aggro: 10, range: 3.2, r: 0.9, top: 3.0, elite: true, spit: true, snare: true, respawn: 45, scale: 1.4,
    look: { big: true, tunic: 0xe8b838, legs: 0x7a4a1a, skin: 0xc8906a, hair: 0xf0e0c0, robe: true, cape: 0xb8602a, hat: 'hood', hatc: 0xffd860, staff: true }, junk: [['Sunburst Mitre', 22]] },
  // the Glass Crater, 39 to 40
  glassling: { name: 'Glassborn Shardling', lv: [39, 40], hp: 1.2, dmg: 1.05, atk: 2.2, move: 3.8, aggro: 8, range: 2.4, r: 0.7, top: 1.8, spit: true, junk: [['Glassy Splinter', 2], ['Molten Bead', 4]] },
  sunwisp: { name: 'Sunflare Wisp', lv: [39, 40], hp: 0.9, dmg: 1.05, atk: 2.0, move: 4.2, aggro: 9, range: 2.4, r: 0.8, top: 2.6, spit: true, fly: true, snare: true, junk: [['Flare Ember', 3], ['Bottled Heat', 4]] },
  tyrant: { name: 'Ashmaw, the Dune Tyrant', lv: [40, 40], hp: 4.8, dmg: 0.95, atk: 2.4, move: 3.2, aggro: 12, range: 4.6, r: 2.6, top: 4.4, elite: true, boss: true, respawn: 60, summon: 'glassling', summonLv: 38,
    slamMsg: 'Ashmaw rears up and slams the glass. Get out of the red ring!', callMsg: 'Ashmaw shrieks, and the glass around it cracks open!', junk: [] },
};

// how the quests talk about each creature
const PL = {
  jackal: 'dunerunner jackals', scarab: 'gilded scarabs', raider: 'Dustveil raiders', saltcrab: 'saltcrust crabs', dustdevil: 'dust devils', prowler: 'dune prowlers', wurmling: 'red wurmlings',
  basilisk: 'oasis basilisks', snapper: 'reedsnappers', kite: 'carrion kites', sanddead: 'Sandbound dead', ashjackal: 'ashen jackals', marrow: 'marrow crawlers', scorpion: 'redcliff scorpions',
  cliffkite: 'cliffscream kites', brigand: 'Redhand brigands', shardling: 'mesa shardlings', cultist: 'Sunscorned cultists', tguard: 'temple wardens', sleeper: 'dustwrapped sleepers',
  glassling: 'glassborn shardlings', sunwisp: 'sunflare wisps',
};
const ITEMS = {
  jackal: [['Jackal Ear', 'jackal ears'], ['Sun-Bleached Pelt', 'sun-bleached pelts']], scarab: [['Scarab Shell Chip', 'scarab shell chips'], ['Glinting Wing Case', 'wing cases']],
  raider: [['Stolen Caravan Seal', 'stolen caravan seals'], ['Dustveil Scarf', 'Dustveil scarves']], saltcrab: [['Salt-Rimed Claw', 'salt-rimed claws'], ['Brine Pearl', 'brine pearls']],
  dustdevil: [['Whirlwind Grit', 'pinches of whirlwind grit'], ['Sunspark Mote', 'sunspark motes']], prowler: [['Prowler Claw', 'prowler claws'], ['Sandy Mane Tuft', 'mane tufts']],
  wurmling: [['Wurmling Tooth', 'wurmling teeth'], ['Ruddy Scale', 'ruddy scales']], basilisk: [['Basilisk Eye', 'basilisk eyes'], ['Mottled Hide', 'mottled hides']],
  snapper: [['Snapper Tongue', 'snapper tongues'], ['Glossy Wart', 'glossy warts']], kite: [['Kite Feather', 'kite feathers'], ['Dusty Plume', 'dusty plumes']],
  sanddead: [['Grave Wrapping', 'grave wrappings'], ['Tarnished Amulet', 'tarnished amulets']], ashjackal: [['Ashen Fang', 'ashen fangs'], ['Cinder Pelt', 'cinder pelts']],
  marrow: [['Bone Chitin', 'pieces of bone chitin'], ['Marrow Silk', 'skeins of marrow silk']], scorpion: [['Scorpion Stinger', 'scorpion stingers'], ['Red Carapace Plate', 'carapace plates']],
  cliffkite: [['Scarlet Pinion', 'scarlet pinions'], ['Kite Talon', 'kite talons']], brigand: [['Brigand\'s Token', 'brigand tokens'], ['Stolen Ore Sack', 'stolen ore sacks']],
  shardling: [['Mesa Shard', 'mesa shards'], ['Ochre Core', 'ochre cores']], cultist: [['Sunburst Charm', 'sunburst charms'], ['Cult Ledger Page', 'cult ledger pages']],
  tguard: [['Gilded Helm Crest', 'gilded helm crests'], ['Warden Seal', 'warden seals']], sleeper: [['Linen Strip', 'linen strips'], ['Scarab Amulet', 'scarab amulets']],
  glassling: [['Glassy Splinter', 'glassy splinters'], ['Molten Bead', 'molten beads']], sunwisp: [['Flare Ember', 'flare embers'], ['Bottled Heat', 'jars of bottled heat']],
};
const WHY = {
  jackal: 'They follow the caravans for days and pull down anyone who falls behind.', scarab: 'They chew through water skins and grain sacks alike, and their shells turn a blade.',
  raider: 'They hide their faces behind veils and their camps behind the dunes, and they take what they like from the road.', saltcrab: 'They have grown fat on the salt and bold enough to pinch the cutters at work.',
  dustdevil: 'Spinning knots of grit and spite. They blind the cutters and scatter the salt they stack.', prowler: 'Big sandy cats that lie hidden in the dune crests and pounce when you pass.',
  wurmling: 'They swim through the sand like fish through water and spit grit that stings like fire.', basilisk: 'Their stare stiffens your legs, and they sun themselves right where we draw water.',
  snapper: 'They lurk among the reeds and snap at anyone who wades in to fill a jar.', kite: 'They circle all day, and the moment you set down a meal they drop on it.',
  sanddead: 'The dead of an old war, wrapped in sand and still marching. They do not stay down for long.', ashjackal: 'Grey jackals that grew up gnawing the old bones. Their bite burns.',
  marrow: 'Pale crawlers that nest inside the great ribs and spin silk as white as chalk.', scorpion: 'Red scorpions as long as a cart. One sting and your arm is no use for an hour.',
  cliffkite: 'They nest on the mesa tops and scream before they dive. The miners hate the sound.', brigand: 'Redhand thieves who rob the ore carts and sell what they steal back to us.',
  shardling: 'Walking shards of red stone, woken by something deep under the mesas.', cultist: 'They worship the sun as a burning god and want the whole desert burned with it.',
  tguard: 'Old temple guards in gilded plate who never stopped standing watch.', sleeper: 'Wrapped sleepers from the temple vaults, awake now and angry about it.',
  glassling: 'Shards of molten glass that crawl out of the crater floor.', sunwisp: 'Little suns of spite that dart about the crater and set your cloak smouldering.',
};

// the places the creatures live (design units)
const A = (x, z, r) => ({ x, z, r });
const GROUND = {
  jackal: A(88, 284, 16), scarab: A(30, 284, 14), raider: A(84, 306, 9), grinmaw: A(100, 296, 0),
  saltcrab: A(-46, 296, 18), dustdevil: A(-26, 282, 16), saltqueen: A(-64, 300, 0),
  prowler: A(124, 306, 18), wurmling: A(104, 330, 18), sandmaw: A(132, 334, 0),
  basilisk: A(-34, 352, 14), snapper: A(-20, 340, 8), kite: A(24, 342, 16), jadeback: A(-30, 336, 0),
  sanddead: A(-112, 340, 16), ashjackal: A(-122, 316, 14), marrow: A(-96, 324, 12), marrowlord: A(-112, 330, 0),
  scorpion: A(96, 420, 18), cliffkite: A(118, 408, 16), brigand: A(76, 400, 10), shardling: A(112, 430, 14), stingmother: A(90, 436, 0),
  cultist: A(-86, 410, 14), tguard: A(-66, 428, 12), sleeper: A(-56, 444, 10), solenne: A(-62, 438, 0),
  glassling: A(30, 430, 13), sunwisp: A(44, 444, 12), tyrant: A(34, 440, 0),
};
const WHERE = {
  jackal: 'on the dunes east of Dunehold', scarab: 'in the hollows south-west of Dunehold', raider: 'at the Dustveil camp behind the dunes south-east of Dunehold', grinmaw: 'at the head of the jackal pack, out on the dunes south-east of Dunehold',
  saltcrab: 'out on the Glittering Saltpan', dustdevil: 'over the eastern edge of the saltpan', saltqueen: 'in the far west of the saltpan',
  prowler: 'along the crests of the Red Dunes', wurmling: 'in the deep sand of the Red Dunes', sandmaw: 'in the south-east of the Red Dunes',
  basilisk: 'on the warm rocks west of the oasis', snapper: 'among the reeds round the oasis lake', kite: 'over the sand east of Palmwell', jadeback: 'in the shallows on the west side of the lake',
  sanddead: 'among the old bones of the Bonefield', ashjackal: 'on the north side of the Bonefield', marrow: 'inside the great ribs of the Bonefield', marrowlord: 'at the heart of the Bonefield',
  scorpion: 'on the canyon floor between the mesas', cliffkite: 'round the mesa tops of Scorpion Canyon', brigand: 'at the Redhand hideout on the west side of the canyon', shardling: 'among the red rocks at the canyon\'s south end', stingmother: 'in her nest at the south-west end of the canyon',
  cultist: 'on the road between Ashcamp and the temple', tguard: 'on the temple steps', sleeper: 'in the vaults behind the temple', solenne: 'on the high floor of the Sunken Temple',
  glassling: 'on the floor of the Glass Crater', sunwisp: 'over the south side of the crater', tyrant: 'in the middle of the Glass Crater',
};
export const SPAWNS5 = Object.entries(GROUND).map(([m, a]) => ({ m, x: a.x, z: a.z, r: a.r, n: a.r ? 6 : 1 }));

// the people who give the quests
const P = (id, name, title, x, z, ry, look, hello, extra) => Object.assign({ id, name, title, x, z, ry, look, hello }, extra || {});
export const NPCS5 = [
  P('saffa', 'Captain Saffa Dunmore', 'Warden of Dunehold', 53, 264, 0.8, { tunic: 0xb8784a, legs: 0x4a3a2a, skin: 0x9a6a48, hair: 0x1a1a1a, plate: 0xc8a060, cape: 0x8a3a22, sword: true, bladeC: 0xd0d0c8 },
    'You came through the pass? Then you are either brave or lost. Either way, Dunehold needs a sword, and I need one now.'),
  P('oren', 'Oren Saltwhistle', 'Caravan Master', 64, 263, -0.6, { tunic: 0x8a6a3a, legs: 0x5a4a32, skin: 0xc8906a, hair: 0x8a8a8a, beard: true, big: true, hat: 'hood', hatc: 0xd8c8a0, apron: 0x6a5a3a },
    'Forty camels, sixty barrels of water, and not one caravan has reached Palmwell this month. Sit, have some tea, and let me tell you why.', { vendor: true }),
  P('ilsa', 'Ilsa Ketter', 'Dune Scout', 51, 273, 1.6, { tunic: 0xc8a870, legs: 0x6a5a3a, skin: 0xd8a87e, hair: 0xb06a2a, hat: 'hood', hatc: 0xb89a62, bow: true },
    'Every dune moves a little each night. If you want to find anything out there, you go with me or you do not go at all.'),
  P('halim', 'Brother Halim', 'Keeper of the Pass Shrine', 63, 274, -2.0, { tunic: 0xe8dcc0, legs: 0xb8ac90, skin: 0x8a5a3a, hair: 0xe8e8e8, robe: true, staff: true, beard: true },
    'The lantern at the top of the pass has burned for two hundred years. Lately, things have come out of the desert to put it out.'),
  P('nadira', 'Nadira Palmward', 'Keeper of the Well', -5, 358, 0.6, { tunic: 0x3a7a8a, legs: 0x3a3a3a, skin: 0x8a5a3a, hair: 0x1a1a1a, robe: true, staff: true, hat: 'hood', hatc: 0x2a5a6a },
    'Palmwell has never run dry, not once in a thousand years. Now the water tastes of salt and the reeds are dying. Something is wrong out there.'),
  P('tobi', 'Tobi Ferrow', 'Oasis Fisher', -9, 366, 1.2, { tunic: 0x5a7a4a, legs: 0x4a3a2a, skin: 0xd8a87e, hair: 0x6a4a2a, hat: 'pointy', hatc: 0x8a7a4a, pole: true },
    'Fish? In the desert? Oh yes. Big ones, too, if the snappers leave any.'),
  P('yusel', 'Yusel the Tinker', 'Trader of Palmwell', 7, 366, -1.4, { tunic: 0x8a3a5a, legs: 0x3a2a3a, skin: 0xc8906a, hair: 0x3a2a1a, beard: true, apron: 0x5a3a4a },
    'Everything you see is for sale, and everything you do not see can be ordered. Within reason. Mostly within reason.', { vendor: true }),
  P('mara', 'Mara Quill', 'Scholar of the Old Bones', 5, 357, -2.6, { tunic: 0x4a4a6a, legs: 0x2a2a3a, skin: 0xf0c8a0, hair: 0xd8c080, thin: true, staff: true },
    'The bones out west are older than any kingdom I know of. Something enormous died there. I mean to find out what, and what killed it.'),
  P('garrick', 'Garrick Redhand', 'Foreman of Redcliff', 115, 380, 0.4, { tunic: 0x7a4a2a, legs: 0x3a2a1a, skin: 0xb8805a, hair: 0x9a3a1a, beard: true, big: true, apron: 0x5a3a22 },
    'Yes, my name is Redhand, and no, I am nothing to do with those thieves. They took the name to spite me. Now help me take it back.'),
  P('vey', 'Vey Sandstep', 'Beast Tracker', 125, 389, -2.0, { tunic: 0x9a7a4a, legs: 0x5a4a32, skin: 0xd8a87e, hair: 0x2a2a2a, hat: 'hood', hatc: 0x8a6a3a, bow: true },
    'Every track in this canyon tells a story. Most of the stories end with something getting stung.'),
  P('osric', 'Osric Vane', 'Captain of Ashcamp', -104, 388, 0.5, { tunic: 0x6a3a2a, legs: 0x3a2a1a, skin: 0xc8906a, hair: 0x5a5a5a, plate: 0x8a7a6a, helm: true, sword: true, bladeC: 0xd0d0c8 },
    'We came to watch the temple. Now the temple watches us. Keep your blade loose and your water close.'),
  P('lin', 'Lin Asharra', 'Who Once Served the Sun', -95, 396, -2.4, { tunic: 0xa86a2a, legs: 0x4a3a2a, skin: 0x9a6a48, hair: 0x1a1a1a, robe: true, staff: true },
    'I wore the sunburst once. I know every prayer they chant and every lie inside them. Ask me anything about the cult. Anything but why I joined.'),
  P('tamsa', 'Elder Tamsa', 'Oracle of the Sands', -48, 432, 2.6, { tunic: 0xe8d8b0, legs: 0xc8b890, skin: 0x6a4a32, hair: 0xf0f0f0, robe: true, staff: true, hat: 'hood', hatc: 0xd8c8a0 },
    'I have seen the crater in my dreams for forty years. Glass and fire, and something huge beneath it. You have come to wake it. Or end it.'),
];

export const SHOP5 = [
  { n: 'Dunehold Sabre', k: 'w', r: 2, l: 31, d: 88, price: 1500 }, { n: 'Sandsilk Brigandine', k: 'a', r: 2, l: 31, h: 300, price: 1400 },
  { n: 'Palmwell Longsword', k: 'w', r: 2, l: 34, d: 96, price: 1900 }, { n: 'Oasis Scale Coat', k: 'a', r: 2, l: 34, h: 326, price: 1800 },
  { n: 'Redcliff Warblade', k: 'w', r: 2, l: 37, d: 104, price: 2400 }, { n: 'Sunforged Hauberk', k: 'a', r: 2, l: 37, h: 352, price: 2300 },
];

// ---------------- the quests ----------------
const K = (m, n, label) => ({ t: 'kill', m, n, label });
const L = (m, item, n, ch, label) => ({ t: 'loot', m, item, n, ch, label: label || item });
const C = (what, n, label) => ({ t: 'collect', what, n, label });
const U = (what, n, label) => ({ t: 'use', what, n, label });
const N = (what, kind, act, x, z, r, n, once) => ({ what, kind, act, x, z, r, n, once: !!once });
// Dec 24: past level 30 each level costs 15392 + 900 per level past 15; each desert quest pays a share of that,
// so the three hundred quests carry you most of the way from 30 to 40 and the creatures do the rest
export const QK5 = 0.024;
const need = lv => 15392 + 900 * (lv - 15);
function Q(id, name, giver, req, lv, obj, area, offer, prog, done, extra) {
  const q = { id, name, giver, req, lv, obj, area, offer, prog, done, rw: { xp: Math.round(need(lv) * QK5), gold: Math.round(lv * 4 + 10) } };
  if (extra) { if (extra.item) q.rw.item = extra.item; if (extra.xp) q.rw.xp = extra.xp; if (extra.gold) q.rw.gold = extra.gold; if (extra.to) q.to = extra.to; if (extra.nodes) q.nodes = extra.nodes; }
  return q;
}

// a small fixed random, so the quests come out the same every time
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const R = rng(20261224), pick = a => a[Math.floor(R() * a.length)], ri = (a, b) => a + Math.floor(R() * (b - a + 1));
const cap = s => s[0].toUpperCase() + s.slice(1);

// things to gather or use on the ground, by area: [what, kind of node, what you do, label, plural, where, why]
const GATHER = {
  pass: [['pcask', 'keg', 'Pick up', 'Water casks recovered', 'lost water casks', 'on the sand just south of Dunehold', 'A wagon lost its load on the way down the pass, and every cask is a day of life out here.'],
    ['pherb', 'herb', 'Gather', 'Dune sage gathered', 'sprigs of dune sage', 'in the hollows round Dunehold', 'Dune sage keeps sunstroke away. We burn through it faster than it grows.'],
    ['pgoods', 'crate', 'Pick up', 'Caravan goods recovered', 'crates of caravan goods', 'on the dunes east of Dunehold', 'The raiders cut a caravan loose and left half the cargo in the sand.']],
  salt: [['scrys', 'ore', 'Cut', 'Salt crystals cut', 'salt crystals', 'out on the saltpan', 'The best salt grows in clear crystals as long as your hand, and it sells for silver in the north.'],
    ['span', 'relic', 'Pick up', 'Old salt tools found', 'old salt cutters\' tools', 'scattered across the saltpan', 'The cutters dropped their tools when the dust devils came, and now they cannot work.']],
  dunes: [['dbone', 'mound', 'Dig up', 'Buried bones dug up', 'buried bones', 'among the Red Dunes', 'The dunes shift and give up old bones, and some of them are worth a fortune to a collector.'],
    ['degg', 'eggsac', 'Smash', 'Wurmling clutches smashed', 'wurmling clutches', 'in the deep sand of the Red Dunes', 'Every clutch is twenty more wurmlings by spring.']],
  oasis: [['oreed', 'herb', 'Cut', 'Sweet reeds cut', 'bundles of sweet reed', 'round the oasis lake', 'We weave the reeds into everything: mats, roofs, baskets, boats.'],
    ['ofruit', 'goldherb', 'Pick', 'Date clusters picked', 'clusters of dates', 'under the palms round Palmwell', 'The dates are ripe, and the kites will have them all if we wait another day.'],
    ['ojar', 'keg', 'Pick up', 'Water jars recovered', 'water jars', 'by the lake shore', 'The water carriers dropped their jars when the snappers came up out of the reeds.']],
  bones: [['brelic', 'relic', 'Pick up', 'Grave goods recovered', 'grave goods', 'among the bones of the Bonefield', 'The old dead were buried with their treasures. Better in a museum than in a raider\'s pack.'],
    ['bmound', 'mound', 'Dig up', 'Old graves searched', 'old graves', 'round the edges of the Bonefield', 'Somewhere in these graves is a name. I want to know who these people were.']],
  canyon: [['core', 'ore', 'Mine', 'Redstone ore mined', 'lumps of redstone ore', 'from the seams on the canyon floor', 'The best redstone is right out in the canyon, where the scorpions are.'],
    ['cegg', 'eggsac', 'Smash', 'Scorpion egg clutches smashed', 'scorpion egg clutches', 'under the overhangs of Scorpion Canyon', 'Every clutch holds a dozen scorpions, and they hatch hungry.'],
    ['ccart', 'crate', 'Pick up', 'Ore cart loads recovered', 'ore cart loads', 'along the canyon road', 'The brigands tipped the carts and ran. The ore is still out there.']],
  temple: [['tscroll', 'relic', 'Pick up', 'Temple scrolls recovered', 'temple scrolls', 'round the Sunken Temple', 'The cult is burning the old scrolls. Every one we save is a piece of the truth.'],
    ['therb', 'goldherb', 'Gather', 'Sunbloom picked', 'sunblooms', 'in the cracks of the temple floor', 'Sunbloom is the only thing that soothes the burns from the cultists\' fire.']],
  glass: [['gshard', 'ore', 'Break off', 'Glass shards collected', 'shards of crater glass', 'on the floor of the Glass Crater', 'The crater glass holds heat for days. Elder Tamsa wants to read it.']],
};
const USE = {
  pass: [['ppost', 'post', 'Raise', 'Way markers raised', 'way markers', 'along the roads south of Dunehold', 'When the sand blows, the way markers are all that keep the wagons on the road.', true],
    ['pfire', 'brazier', 'Light', 'Signal fires lit', 'signal fires', 'on the dunes round Dunehold', 'Lit signal fires tell the caravans the road is watched.', true]],
  salt: [['strap', 'trap', 'Set', 'Snares set', 'snares', 'round the saltpan', 'A snare will hold a crab long enough for the cutters to get away.', true]],
  dunes: [['dpost', 'post', 'Raise', 'Dune markers raised', 'dune markers', 'across the Red Dunes', 'Without markers, nobody finds the way through the Red Dunes twice.', true]],
  oasis: [['obanner', 'banner', 'Plant', 'Warding banners planted', 'warding banners', 'round the oasis', 'The kites shy away from red cloth. Do not ask me why, it just works.', true]],
  bones: [['brune', 'rune', 'Wake', 'Bone wards woken', 'bone wards', 'round the Bonefield', 'The old wards kept the dead asleep for a thousand years. Wake them, and they will again.', true]],
  canyon: [['cfire', 'brazier', 'Light', 'Canyon beacons lit', 'canyon beacons', 'on the canyon rim', 'Lit beacons let the miners see the brigands coming.', true],
    ['ctrap', 'trap', 'Set', 'Scorpion traps set', 'scorpion traps', 'across the canyon floor', 'A scorpion caught in a trap is a scorpion not stinging a miner.', true]],
  temple: [['ttotem', 'totem', 'Break', 'Cult totems broken', 'cult totems', 'on the road to the temple', 'The cult raises totems to mark the ground they claim. Knock them down.', true],
    ['tstone', 'stones', 'Touch', 'Temple seals restored', 'temple seals', 'round the temple steps', 'The seals once kept the sleepers in the vaults. Restore them.', true]],
  glass: [['grune', 'rune', 'Wake', 'Sunstones woken', 'sunstones', 'round the rim of the crater', 'The sunstones will hold the Tyrant\'s fire back. Wake them before you go down.', true]],
};
const SPOT = { pass: A(60, 290, 20), salt: A(-40, 292, 26), dunes: A(112, 320, 28), oasis: A(-30, 358, 16), bones: A(-108, 330, 24), canyon: A(100, 414, 28), temple: A(-66, 432, 16), glass: A(34, 438, 18) };

// the eight areas, in order, with who gives the quests, which creatures, and how many quests
const ZONES = [
  { key: 'pass', lv: [30, 31], n: 40, givers: ['saffa', 'oren', 'ilsa', 'halim'], mobs: ['jackal', 'scarab', 'raider'], elite: 'grinmaw', town: 'Dunehold', home: A(58, 268, 12) },
  { key: 'salt', lv: [31, 32], n: 34, givers: ['oren', 'ilsa', 'halim'], mobs: ['saltcrab', 'dustdevil'], elite: 'saltqueen', town: 'Dunehold', home: A(58, 268, 12) },
  { key: 'dunes', lv: [32, 33], n: 34, givers: ['saffa', 'ilsa', 'oren'], mobs: ['prowler', 'wurmling'], elite: 'sandmaw', town: 'Dunehold', home: A(58, 268, 12) },
  { key: 'oasis', lv: [33, 34], n: 42, givers: ['nadira', 'tobi', 'yusel', 'mara'], mobs: ['basilisk', 'snapper', 'kite'], elite: 'jadeback', town: 'Palmwell', home: A(0, 362, 12) },
  { key: 'bones', lv: [34, 35], n: 36, givers: ['mara', 'nadira', 'tobi'], mobs: ['sanddead', 'ashjackal', 'marrow'], elite: 'marrowlord', town: 'Palmwell', home: A(0, 362, 12) },
  { key: 'canyon', lv: [35, 37], n: 42, givers: ['garrick', 'vey', 'yusel'], mobs: ['scorpion', 'cliffkite', 'brigand', 'shardling'], elite: 'stingmother', town: 'Redcliff Post', home: A(120, 384, 9) },
  { key: 'temple', lv: [37, 39], n: 44, givers: ['osric', 'lin', 'tamsa'], mobs: ['cultist', 'tguard', 'sleeper'], elite: 'solenne', town: 'Ashcamp', home: A(-100, 392, 9) },
  { key: 'glass', lv: [39, 40], n: 28, givers: ['tamsa', 'osric', 'nadira'], mobs: ['glassling', 'sunwisp'], elite: 'tyrant', town: 'the temple camp', home: A(-48, 428, 7) },
];
const WHO = Object.fromEntries(NPCS5.map(n => [n.id, n]));

// ---- titles and words ----
const KILL_T = ['Too Many {P}', 'Thin the {P}', 'Trouble with {P}', '{P} on the Road', 'Sand and {P}', 'No More {P}', 'Drive Off the {P}', 'A Cull of {P}', 'The {P} Problem', 'Keep the {P} Back', 'Clear the {P}', 'Hunting {P}'];
const LOOT_T = ['{I} Wanted', 'A Bag of {I}', '{I} for the Market', 'Bring Me {I}', 'Proof in {I}', 'Collecting {I}', '{I} by the Dozen', 'The Price of {I}'];
const GATHER_T = ['{G}', 'Gathering {G}', 'Out for {G}', 'Lost {G}', 'Fetch the {G}', 'In Search of {G}'];
const USE_T = ['{G}', 'Raise the {G}', 'Tend the {G}', 'See to the {G}', 'Back to the {G}'];
const PAIR_T = ['Double Duty', 'Two Birds, One Stone', 'A Full Day\'s Work', 'Both at Once', 'Busy Hands', 'While You Are Out There', 'An Errand and a Half'];
const DELIV_T = ['Word to {W}', 'A Letter for {W}', 'Carry This to {W}', 'News for {W}', 'Report to {W}'];
const ASK = [
  'I hate to ask, but there is nobody else.', 'You look like you can handle yourself.', 'If you have a strong arm and a little time, I have work.', 'Here is a job for someone with your nerve.',
  'I would do it myself, but my knees are older than this town.', 'Nobody else will go out there. Will you?', 'I can pay, and I pay fairly.', 'This one matters more than it sounds.',
];
const THANKS = [
  'Thank you. That is a weight off my shoulders.', 'Well done. Truly, well done.', 'You make it look easy. It is not easy.', 'I knew you were the right one to ask.', 'Good work. Here, you have earned this.',
  'That will help more than you know.', 'Ha! Wonderful. Sit, rest a moment.', 'Perfect. The whole town owes you a drink.', 'I will not forget this.', 'Exactly what I needed. Thank you.',
];
const VOICE = { // a line each giver likes to start with
  saffa: ['Listen, Warden.', 'Straight to it, then.', 'Here is the situation.'], oren: ['Ah, my friend!', 'Sit, sit. Tea?', 'Business, then.'], ilsa: ['Keep low and listen.', 'I have seen something.', 'Quick, before the wind turns.'],
  halim: ['Peace to you.', 'The shrine needs you.', 'Walk with me a moment.'], nadira: ['The well is worried.', 'Welcome, traveller.', 'Listen to the water.'], tobi: ['Shh, you will scare the fish.', 'Oh good, a strong pair of arms.', 'Right, here is my trouble.'],
  yusel: ['A customer! No? A helper, then.', 'Business, friend, business.', 'I have a proposal.'], mara: ['Fascinating, simply fascinating.', 'I have a theory.', 'Oh, you are back! Good.'],
  garrick: ['Right. Work.', 'You again. Good.', 'Here is what is eating my profits.'], vey: ['Look at these tracks.', 'Something has been through here.', 'Quiet. Listen.'],
  osric: ['Report, Warden.', 'Eyes on the temple.', 'Here are your orders.'], lin: ['I know what they are planning.', 'Sit. This is hard to say.', 'I remember this prayer.'], tamsa: ['I dreamed of you.', 'The sands are restless.', 'Listen. The glass is singing.'],
};
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? '');
const used = new Set();
function title(list, o) { for (let i = 0; i < 40; i++) { const t = fill(pick(list), o); if (!used.has(t)) { used.add(t); return t; } } const b = fill(pick(list), o); for (const r of ['II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']) { const t = b + ' ' + r; if (!used.has(t)) { used.add(t); return t; } } return b; }
const titleCase = s => s.replace(/\b[a-z]/g, c => c.toUpperCase()).replace(/\b(Of|The|And|In|On|For|To|At|By)\b/g, (w, _, i) => i ? w.toLowerCase() : w);
const npcName = id => WHO[id].name;
const first = id => { const n = WHO[id].name; return n.startsWith('Captain ') || n.startsWith('Brother ') || n.startsWith('Elder ') ? n : n.split(' ')[0]; };
const REWARD_W = ['Sabre', 'Longsword', 'Warblade', 'Greataxe', 'Falchion', 'Spear', 'Edge'], REWARD_A = ['Brigandine', 'Scale Coat', 'Hauberk', 'Robes', 'Jerkin', 'Mantle'];
const REWARD_P = { pass: 'Dunerunner', salt: 'Saltcrust', dunes: 'Redsand', oasis: 'Palmwell', bones: 'Marrowbound', canyon: 'Redcliff', temple: 'Sunscorned', glass: 'Glassfire' };
function reward(key, lv, i) {
  const k = i % 3; if (k === 0) return { n: REWARD_P[key] + ' ' + pick(REWARD_W), k: 'w', r: 3, l: lv, d: Math.round(lv * 2.85) };
  if (k === 1) return { n: REWARD_P[key] + ' ' + pick(REWARD_A), k: 'a', r: 3, l: lv, h: Math.round(lv * 8.6 + 30) };
  return { n: REWARD_P[key] + ' ' + pick(['Charm', 'Talisman', 'Amulet', 'Signet']), k: 'c', r: 3, l: lv, cr: lv - 3, rg: lv - 6 };
}

function build() {
  const out = []; let prevCap = null;
  ZONES.forEach((z, zi) => {
    const lv = i => Math.round(z.lv[0] + (z.lv[1] - z.lv[0]) * i / Math.max(1, z.n - 1));
    const id = i => `ds${zi}_${i}`;
    let made = 0;
    const add = q => { out.push(q); made++; return q; };
    const g0 = z.givers[0], home = z.home;
    // 1. the way in: the last area's leader sends you on, or (for the first area) Brother Halim's welcome at the top of the pass
    used.add('The Sunward Pass');
    const intro = zi === 0
      ? Q(id(0), 'The Sunward Pass', 'halim', [], 30, [], home,
        'Peace to you, traveller. You have come a long way. The pass below runs south through the mountains to Dunehold, the first town of the Sunscar Desert. Captain Saffa Dunmore holds it with too few swords. Go down and tell her Brother Halim sent you.',
        '', 'Halim sent you? Then you are welcome, and you are needed. The desert is waking up, Warden, and we are at its door.', { to: 'saffa' })
      : Q(id(0), title(DELIV_T, { W: z.town }), out[out.length - 1].giver, [prevCap], lv(0), [], home,
        `${pick(VOICE[out[out.length - 1].giver])} You have done all I could ask here. ${z.town === ZONES[zi - 1].town ? `There is more work in ${z.town}, and ${npcName(g0)} has asked for you by name.` : `They need you in ${z.town} now. Find ${npcName(g0)} there and tell them I sent you.`}`,
        '', `${pick(VOICE[g0])} Good, you came. I have been waiting for someone like you.`, { to: g0 });
    if (zi === 0) { intro.giver = 'halim'; WHO.halim.x = 60; WHO.halim.z = 200; } // Halim waits at the shrine at the top of the pass
    add(intro);
    // 2. each giver gets a chain of quests in turn
    const chains = Object.fromEntries(z.givers.map(g => [g, id(0)]));
    const kinds = ['kill', 'loot', 'gather', 'use', 'kill', 'pair', 'loot', 'gather', 'kill2', 'loot', 'deliver'];
    let ki = ri(0, kinds.length - 1);
    const gat = GATHER[z.key], use = USE[z.key], spot = SPOT[z.key];
    while (made < z.n - 2) {
      const i = made, giver = z.givers[i % z.givers.length], L0 = lv(i), kind = kinds[ki++ % kinds.length], req = [chains[giver]];
      const v = pick(VOICE[giver]), ask = pick(ASK), thx = pick(THANKS);
      let q;
      if (kind === 'kill' || kind === 'kill2') {
        const m = pick(z.mobs), n = ri(7, 12), P2 = titleCase(PL[m]);
        if (kind === 'kill2' && z.mobs.length > 1) {
          const m2 = pick(z.mobs.filter(x => x !== m)), n2 = ri(5, 9);
          q = Q(id(i), title(['Clearing the Way', 'Both Kinds of Trouble', 'A Wider Sweep', 'Two Kinds of Teeth', 'Sweep the Sand', 'The Long Patrol', 'A Day of Hunting'], {}), giver, req, L0,
            [K(m, n, `${titleCase(PL[m])} slain`), K(m2, n2, `${titleCase(PL[m2])} slain`)], GROUND[m],
            `${v} The ${PL[m]} and the ${PL[m2]} are both pressing in on us at once. ${ask} Kill ${n} ${PL[m]} and ${n2} ${PL[m2]}, and we can breathe again.`,
            `The ${PL[m]} are ${WHERE[m]}, and the ${PL[m2]} ${WHERE[m2]}.`, `${thx} Both at once. I would not have believed it.`);
        } else {
          q = Q(id(i), title(KILL_T, { P: P2 }), giver, req, L0, [K(m, n, `${titleCase(PL[m])} slain`)], GROUND[m],
            `${v} ${WHY[m]} ${ask} Kill ${n} of them and the ${pick(['road', 'town', 'caravans', 'water carriers', 'scouts', 'miners'])} will be safe for a while.`,
            `The ${PL[m]} are ${WHERE[m]}.`, `${thx} ${pick(['That is the quietest it has been in weeks.', 'I could hear the difference from here.', 'They will think twice before coming back.', 'Fewer of them is always better.'])}`);
        }
      } else if (kind === 'loot') {
        const m = pick(z.mobs), [it, itp] = pick(ITEMS[m]), n = ri(5, 8);
        q = Q(id(i), title(LOOT_T, { I: titleCase(itp) }), giver, req, L0, [L(m, it, n, 0.55)], GROUND[m],
          `${v} I need ${n} ${itp}, and the only place to get them is from the ${PL[m]}. ${pick(['Do not ask what for.', 'They fetch a good price in the north.', 'I have a use for them you would not believe.', 'It is for a remedy. Mostly.', 'Call it research.'])} ${ask}`,
          `The ${PL[m]} are ${WHERE[m]}. Not every one carries ${itp}.`, `${thx} ${n} of them, all good ones.`);
      } else if (kind === 'gather') {
        const [w, nk, act, lab, pl, wh, why] = pick(gat), n = ri(6, 8);
        q = Q(id(i), title(GATHER_T, { G: titleCase(pl) }), giver, req, L0, [C(w + i, n, lab)], spot,
          `${v} ${why} ${ask} Bring me ${n} ${pl}. You will find them ${wh}.`, `The ${pl} are ${wh}.`, `${thx} ${cap(pl)}, and plenty of them.`,
          { nodes: [N(w + i, nk, act, spot.x + ri(-6, 6), spot.z + ri(-6, 6), spot.r, n + 3)] });
      } else if (kind === 'use' && use) {
        const [w, nk, act, lab, pl, wh, why] = pick(use), n = ri(4, 6);
        q = Q(id(i), title(USE_T, { G: titleCase(pl) }), giver, req, L0, [U(w + i, n, lab)], spot,
          `${v} ${why} ${ask} See to ${n} ${pl} ${wh}.`, `The ${pl} are ${wh}.`, `${thx} I saw the first of them from here.`,
          { nodes: [N(w + i, nk, act, spot.x + ri(-6, 6), spot.z + ri(-6, 6), spot.r, n, true)] });
      } else if (kind === 'pair') {
        const m = pick(z.mobs), [w, nk, act, lab, pl, wh] = pick(gat), n = ri(6, 9), n2 = ri(5, 7);
        q = Q(id(i), title(PAIR_T, {}), giver, req, L0, [K(m, n, `${titleCase(PL[m])} slain`), C(w + i, n2, lab)], spot,
          `${v} Two jobs, one trip. Kill ${n} ${PL[m]}, and while you are out there, bring back ${n2} ${pl}. ${ask}`,
          `The ${PL[m]} are ${WHERE[m]}, and the ${pl} are ${wh}.`, `${thx} Both jobs done in one trip. I like the way you work.`,
          { nodes: [N(w + i, nk, act, spot.x + ri(-6, 6), spot.z + ri(-6, 6), spot.r, n2 + 3)] });
      } else { // carry word to another giver in the same area
        const others = z.givers.filter(x => x !== giver), to = pick(others);
        q = Q(id(i), title(DELIV_T, { W: first(to) }), giver, req, L0, [], home,
          `${v} ${npcName(to)} needs to hear what I have learned, and I cannot leave my post. ${pick(['Take this note.', 'Tell them exactly what I told you.', 'Here, this sealed letter.', 'Carry this word, and quickly.'])}`,
          '', `${pick(VOICE[to])} ${pick(['So that is what they think.', 'This changes things.', 'Thank you for bringing this.', 'I was afraid of this.'])}`, { to });
        q.to = to; chains[to] = chains[to] === id(0) ? q.id : chains[to];
      }
      if (q.obj.length && i % 6 === 5) q.rw.item = reward(z.key, L0, i);
      add(q); chains[giver] = q.id;
    }
    // 3. the area's named foe, once its leader's chain is done
    const e = z.elite, iE = made;
    const capQ = Q(id(iE), title(['The End of {E}', '{E}', 'Hunt for {E}', 'Face {E}'], { E: MOBS5[e].name.replace(/^The /, '') }), g0, z.givers.map(g => chains[g]), z.lv[1],
      [K(e, 1, `${MOBS5[e].name} slain`)], GROUND[e],
      `${pick(VOICE[g0])} Everything you have done out there has led to this. ${MOBS5[e].name} ${e === 'tyrant' ? 'is the heart of all of it, the thing beneath the glass that has burned the desert for a thousand years' : 'is behind the worst of it'}. Find it ${WHERE[e]}, and end it.`,
      `${MOBS5[e].name} is ${WHERE[e]}.${MOBS5[e].boss ? ' Get out of the red ring when it slams the ground.' : ''}`,
      e === 'tyrant' ? 'It is over. The glass has gone quiet for the first time in my life. The whole desert will sing your name, Warden, whether you like it or not.' : `${pick(THANKS)} With ${MOBS5[e].name} gone, the rest will scatter.`,
      { item: reward(z.key, z.lv[1], 2 + zi) });
    capQ.rw.xp = Math.round(need(z.lv[1]) * QK5 * 3);
    add(capQ);
    // 4. one last task to round off the area
    const m = pick(z.mobs), last = Q(id(iE + 1), title(['Mopping Up', 'Loose Ends', 'The Last of Them', 'Tidying the Sand'], {}), g0, [capQ.id], z.lv[1], [K(m, 10, `${titleCase(PL[m])} slain`)], GROUND[m],
      `${pick(VOICE[g0])} The worst is over, but the ${PL[m]} are still about, and without their master they are wandering everywhere. Kill ten more and we can call this done.`,
      `The ${PL[m]} are ${WHERE[m]}.`, `${pick(THANKS)} That is the end of it here.`);
    add(last); prevCap = last.id;
  });
  return out;
}
export const QUESTS5 = build();
