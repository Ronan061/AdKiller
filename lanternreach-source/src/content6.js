// Lanternreach, Dec 24: two caves dug into the snow mountains. Rimefang Hollow is full of frost trolls, and the Duskwine Crypts
// are full of vampires. Fifty quests between them, for heroes of about level 20 to 24. All names and words are original.
// Cave places are in world steps (the caves lie beyond the land's edge, see caves.js), so they are not stretched;
// the two camps outside are in design units, like the rest of the snow.

export const AREAS6 = [
  { name: 'Grimrime\u2019s Throne', x: 3000, z: 1546, r: 30 },
  { name: 'The Countess\u2019s Court', x: 3000, z: 2208, r: 32 },
  { name: 'Rimefang Hollow', x: 3000, z: 1420, r: 200 },
  { name: 'The Duskwine Crypts', x: 3000, z: 2080, r: 210 },
];

const TROLL = (skin, fur, extra) => Object.assign({ big: true, tunic: fur, legs: 0x5a4a3a, skin, hair: 0xe8f0f4, beard: true, beardC: 0xd8e4ec }, extra || {});
const PALE = (extra) => Object.assign({ thin: true, tunic: 0x2a2030, legs: 0x1a1620, skin: 0xe4dce8, hair: 0x14101a, eyeGlow: 0xff3a4a }, extra || {});

export const MOBS6 = {
  // Rimefang Hollow, 20 to 23
  trollbrute: { name: 'Rimefang Troll', lv: [20, 21], hp: 1.35, dmg: 1.1, atk: 2.5, move: 3.8, aggro: 8, range: 2.6, r: 0.9, top: 3.0, frenzy: true, scale: 1.35,
    look: TROLL(0x8ab4c4, 0x8a7a64, { sword: true, bladeC: 0xbfe8ff }), junk: [['Matted Troll Hair', 3], ['Cracked Tusk', 4]] },
  trollspear: { name: 'Rimefang Spearthrower', lv: [20, 21], hp: 1.1, dmg: 1.05, atk: 2.2, move: 4.0, aggro: 9, range: 2.6, r: 0.85, top: 2.8, spit: true, scale: 1.25,
    look: TROLL(0x7aa4b8, 0x6a5a48, { pole: true }), junk: [['Ice-Tipped Spear', 3], ['Frozen Sinew', 2]] },
  trollshaman: { name: 'Rimefang Shaman', lv: [21, 22], hp: 1.0, dmg: 1.05, atk: 2.1, move: 3.6, aggro: 9, range: 2.6, r: 0.85, top: 2.8, spit: true, snare: true, scale: 1.25,
    look: TROLL(0x9ac4d4, 0x4a6a8a, { robe: true, skullStaff: true, hat: 'hood', hatc: 0x3a5a7a }), junk: [['Frost Fetish', 3], ['Rune-Scratched Bone', 3]] },
  icecrawler: { name: 'Rime Crawler', lv: [20, 21], hp: 1.0, dmg: 1, atk: 2.0, move: 4.6, aggro: 8, range: 2.0, r: 0.9, top: 1.5, snare: true, junk: [['Frosted Silk', 2], ['Crawler Fang', 3]] },
  glacialwisp: { name: 'Glacial Wisp', lv: [21, 22], hp: 0.85, dmg: 1.05, atk: 2.0, move: 4.2, aggro: 9, range: 2.4, r: 0.8, top: 2.6, spit: true, fly: true, snare: true, junk: [['Frozen Spark', 3], ['Hoarfrost Dust', 2]] },
  hoarjaw: { name: 'Old Hoarjaw', lv: [22, 22], hp: 2.6, dmg: 1.05, atk: 2.5, move: 3.8, aggro: 10, range: 3.2, r: 1.2, top: 3.8, elite: true, frenzy: true, respawn: 45, scale: 1.7,
    look: TROLL(0x9abccc, 0xa89a80, { sword: true, bladeC: 0xe0f8ff, helm: true, plate: 0x8a9aa8 }), junk: [['Hoarjaw\u2019s Broken Tusk', 16]] },
  grimrime: { name: 'Grimrime, the Troll King', lv: [23, 23], hp: 4.6, dmg: 0.95, atk: 2.4, move: 3.6, aggro: 12, range: 4.4, r: 1.6, top: 4.8, elite: true, boss: true, respawn: 60, summon: 'trollbrute', summonLv: 21, scale: 2.1,
    slamMsg: 'Grimrime lifts his great ice blade. Get out of the red ring!', callMsg: 'Grimrime bellows, and his trolls come running!',
    look: TROLL(0xa8ccdc, 0x6a5a48, { sword: true, bladeC: 0xbfe8ff, helm: true, plate: 0xbfd8e8, cape: 0x3a5a7a }), junk: [] },
  // the Duskwine Crypts, 22 to 24
  thrall: { name: 'Duskwine Thrall', lv: [22, 23], hp: 1.0, dmg: 1.05, atk: 1.9, move: 4.4, aggro: 8, range: 2.0, r: 0.55, top: 2.1, bleed: true, respawn: 40,
    look: PALE({ thin: false, tunic: 0x4a4450, legs: 0x2a2630, skin: 0xd8d4dc, hair: 0x5a5060, eyeGlow: 0xff6a6a }), junk: [['Torn Livery', 2], ['Tarnished Thrall Collar', 3]] },
  vampire: { name: 'Duskwine Vampire', lv: [22, 23], hp: 1.1, dmg: 1.1, atk: 1.9, move: 5.0, aggro: 9, range: 2.2, r: 0.55, top: 2.2, bleed: true,
    look: PALE({ cape: 0x8a1a2a, sword: true, bladeC: 0xd8d8e0 }), junk: [['Vampire Fang', 3], ['Crimson Silk Scrap', 2]] },
  bloodmage: { name: 'Duskwine Blood Mage', lv: [23, 24], hp: 0.95, dmg: 1.1, atk: 2.1, move: 4.0, aggro: 9, range: 2.4, r: 0.55, top: 2.2, spit: true, snare: true,
    look: PALE({ robe: true, tunic: 0x5a1a2a, staff: true, hat: 'hood', hatc: 0x3a0a14 }), junk: [['Blood-Ink Page', 3], ['Garnet Shard', 4]] },
  bloodbat: { name: 'Crimson Bat', lv: [22, 23], hp: 0.85, dmg: 1, atk: 1.9, move: 4.6, aggro: 9, range: 2.2, r: 0.8, top: 2.6, fly: true, pack: true, bleed: true, junk: [['Leathery Wing', 2], ['Bat Fang', 2]] },
  gargoyle: { name: 'Crypt Gargoyle', lv: [23, 24], hp: 1.35, dmg: 1.05, atk: 2.4, move: 3.4, aggro: 7, range: 2.4, r: 1.0, top: 2.4, frenzy: true, junk: [['Gargoyle Chip', 2], ['Obsidian Eye', 4]] },
  casimir: { name: 'Lord Casimir Vael', lv: [24, 24], hp: 2.2, dmg: 1.0, atk: 2.4, move: 4.2, aggro: 10, range: 2.8, r: 0.7, top: 2.8, elite: true, bleed: true, respawn: 45, scale: 1.35,
    look: PALE({ garb: 'casimir', cape: 0x5a0a1a, plate: 0x3a3440, sword: true, bladeC: 0xff8a9a }), junk: [['Casimir\u2019s Signet', 16]] },
  velmira: { name: 'Countess Velmira, the Frostbitten', lv: [24, 24], hp: 4.6, dmg: 0.95, atk: 2.2, move: 4.2, aggro: 12, range: 4.0, r: 0.9, top: 3.4, elite: true, boss: true, respawn: 60, summon: 'bloodbat', summonLv: 22, scale: 1.55,
    slamMsg: 'The Countess spreads her frozen cloak. Get out of the red ring!', callMsg: 'The Countess calls her bats from the dark!',
    look: PALE({ garb: 'velmira', robe: true, tunic: 0x6a0a1a, cape: 0xa8c8e0, skin: 0xeef0f8, hair: 0xf4f8ff, staff: true }), junk: [] },
};

// the rooms (see caves.js); [x, z, r] in world steps
const HALL = [3006, 1348, 16], LARDER = [2940, 1392, 18], POOLS = [3058, 1396, 18], THAW = [3000, 1452, 24], DRIFT = [2922, 1490, 14], GROTTO = [3072, 1500, 16], THRONE = [3000, 1546, 26];
const KINGWAY = [3000, 1512, 9], MASKWAY = [3055, 2060, 8], COURTWAY = [3000, 2172, 8];
const CANDLES = [3000, 1996, 15], OSSUARY = [2944, 2034, 16], CELLARS = [3054, 2032, 16], CHAPEL = [2942, 2092, 18], MASKS = [3058, 2090, 17], NAVE = [3000, 2148, 20], COURT = [3000, 2208, 28];
const sp = (m, [x, z, r], n, pk) => ({ m, x, z, r: Math.max(0, r - 3), n, pk: pk || [2, 3] });
export const SPAWNS6 = [
  sp('trollbrute', HALL, 4), sp('icecrawler', HALL, 3, [1, 3]), sp('icecrawler', LARDER, 6, [2, 4]), sp('trollbrute', LARDER, 3), sp('trollspear', POOLS, 5), sp('glacialwisp', POOLS, 3, [1, 2]),
  sp('trollbrute', THAW, 5), sp('trollspear', THAW, 4), sp('trollshaman', THAW, 2, [1, 2]), sp('icecrawler', DRIFT, 5, [2, 4]), sp('trollshaman', GROTTO, 4), sp('glacialwisp', GROTTO, 3, [1, 2]),
  sp('trollbrute', KINGWAY, 3), sp('trollshaman', KINGWAY, 2, [1, 2]), // the king's guard waits in the passage before his throne, so he is fought alone. Old Hoarjaw and Grimrime: LOST6 below
  sp('thrall', CANDLES, 5), sp('bloodbat', CANDLES, 3, [2, 3]), sp('thrall', OSSUARY, 4), sp('gargoyle', OSSUARY, 3, [1, 2]), sp('vampire', CELLARS, 5), sp('bloodbat', CELLARS, 4, [2, 4]),
  sp('bloodmage', CHAPEL, 4), sp('vampire', CHAPEL, 3), sp('gargoyle', MASKWAY, 5, [1, 3]), sp('vampire', MASKWAY, 3), sp('vampire', NAVE, 4), sp('bloodmage', NAVE, 3), sp('bloodbat', NAVE, 4, [2, 4]),
  sp('thrall', COURTWAY, 3), sp('bloodmage', COURTWAY, 2, [1, 2]), { m: 'casimir', x: 3060, z: 2094, r: 0, n: 1 }, { m: 'velmira', x: 3000, z: 2226, r: 0, n: 1 },
];

// Dec 30: these two stood behind the comment above and so were nowhere in the world; nobody could finish their quests. They join last of all (data.js), so that no other creature changes its number and place
export const LOST6 = [{ m: 'hoarjaw', x: 2918, z: 1494, r: 0, n: 1, back: true }, { m: 'grimrime', x: 3000, z: 1562, r: 0, n: 1, back: true }]; // back: nobody makes room for them (Hoarjaw's den is smaller than the room others leave a boss)

// the two camps outside the mouths, in the snow (design units)
export const NPCS6 = [
  { id: 'hulda', name: 'Hulda Frostmantle', title: 'Troll Hunter', x: 121, z: -150, ry: 0.4,
    look: { tunic: 0x6a7a8a, legs: 0x3a3a44, skin: 0xe8c4a0, hair: 0xd8b060, hat: 'hood', hatc: 0xe8eef2, bow: true, cape: 0x4a5a6a },
    hello: 'You hear that rumble under your boots? Trolls. A whole hollow of them, right under the mountain. Somebody has to go down there.' },
  { id: 'bjarn', name: 'Bjarn Coldhand', title: 'Old Tunnel Fighter', x: 131, z: -151, ry: -0.5,
    look: { tunic: 0x7a5a3a, legs: 0x3a3024, skin: 0xc8906a, hair: 0xf0f0f0, beard: true, big: true, plate: 0x8a9aa8, helm: true, sword: true, bladeC: 0xd0d8e0 },
    hello: 'Lost two fingers to a troll in that hollow, forty winters back. I kept the rest out of spite.' },
  { id: 'ysmay', name: 'Sister Ysmay', title: 'Lantern Keeper', x: -157, z: -148, ry: 0.5,
    look: { tunic: 0xe8e0cc, legs: 0xb8ae98, skin: 0xf0c8a0, hair: 0x8a5a3a, robe: true, staff: true, hat: 'hood', hatc: 0xd8ccb0, handLantern: true },
    hello: 'The crypts below were sealed with lantern light. The light has gone out, and the ones it held are waking. Will you carry a lantern down with me?' },
  { id: 'doran', name: 'Doran Ashgrove', title: 'Vampire Hunter', x: -167, z: -149, ry: -0.4,
    look: { tunic: 0x3a3a3a, legs: 0x2a2a2a, skin: 0xb8805a, hair: 0x2a1a10, hat: 'pointy', hatc: 0x2a2a2a, cape: 0x5a1a1a, sword: true, bladeC: 0xe8e8f0 },
    hello: 'Garlic is a myth. Silver is not. Daylight is not. And a sharp stick, well, that never goes out of fashion.' },
];

// ---------- the quests ----------
const K = (m, n, label) => ({ t: 'kill', m, n, label });
const L = (m, item, n, ch, label) => ({ t: 'loot', m, item, n, ch, label: label || item });
const C = (what, n, label) => ({ t: 'collect', what, n, label });
const U = (what, n, label) => ({ t: 'use', what, n, label });
const A = ([x, z, r]) => ({ x, z, r: r + 4 });
const N = (what, kind, act, [x, z, r], n, once) => ({ what, kind, act, x, z, r: Math.max(4, r - 4), n, once: !!once });
const CAMP_T = { x: 126, z: -149, r: 10 }, CAMP_C = { x: -162, z: -147, r: 10 };
export const QK6 = 0.045;
function Q(id, name, giver, req, lv, obj, area, offer, prog, done, extra) {
  const q = { id, name, giver, req, lv, obj, area, offer, prog, done, rw: { xp: Math.round((15392 + 900 * (lv - 15)) * QK6), gold: Math.round(lv * 4 + 10) } };
  if (extra) { if (extra.item) q.rw.item = extra.item; if (extra.xp) q.rw.xp = extra.xp; if (extra.to) q.to = extra.to; if (extra.nodes) q.nodes = extra.nodes; }
  return q;
}
const D = (id, name, giver, to, req, lv, area, offer, done) => Q(id, name, giver, req, lv, [], area, offer, '', done, { to });
const W = (n, l, d) => ({ n, k: 'w', r: 3, l, d }), AR = (n, l, h) => ({ n, k: 'a', r: 3, l, h }), CH = (n, l) => ({ n, k: 'c', r: 3, l, cr: l - 3, rg: l - 6 });

export const QUESTS6 = [
  // ---- Rimefang Hollow: Hulda and Bjarn ----
  D('rf_rumble', 'Rumbles Under the Snow', 'hulda', 'bjarn', [], 20, CAMP_T,
    'There is a cave in the foot of that mountain, and trolls have been coming out of it at night, carrying off goats and the odd woodcutter. Bjarn knows the tunnels better than anyone. Go and talk to him, and tell him I said it is time.',
    'Time, is it? I have been waiting forty winters for someone to say that. Sit down, and I will tell you what lives in Rimefang Hollow.'),
  Q('rf_door', 'Knocking on the Door', 'bjarn', ['rf_rumble'], 20, [K('trollbrute', 6, 'Rimefang Trolls slain')], A(HALL),
    'The first hall past the tunnel is the Icicle Hall. The trolls keep guards there. Go down the tunnel and kill six of them, and the rest will know we are coming.',
    'The trolls are in the Icicle Hall, at the bottom of the tunnel.', 'Six of them? Ha! The hollow has not had a fright like that in years.'),
  Q('rf_crawlers', 'Things That Crawl', 'hulda', ['rf_rumble'], 20, [K('icecrawler', 8, 'Rime Crawlers slain')], A(HALL),
    'The trolls are bad enough. But they keep crawlers, too, great pale spiders that nest in the ice. They follow the trolls out at night and finish what the trolls leave. Kill eight of them.',
    'Rime Crawlers nest in the Icicle Hall and the Frozen Larder.', 'Good riddance. I hate the clicking sound they make.'),
  Q('rf_silk', 'Frosted Silk', 'hulda', ['rf_crawlers'], 20, [L('icecrawler', 'Frosted Silk', 7, 0.6)], A(LARDER),
    'Crawler silk is stronger than rope and does not freeze. Bring me seven skeins and I will string you a bow you will never want to put down. Well, I will string myself one. You can have the next.',
    'Rime Crawlers in the Frozen Larder carry Frosted Silk.', 'Lovely. Strong as wire and light as breath.', { item: CH('Crawler-Silk Charm', 20) }),
  Q('rf_larder', 'The Frozen Larder', 'bjarn', ['rf_door'], 20, [C('rf_goats', 6, 'Stolen supplies recovered')], A(LARDER),
    'West of the Icicle Hall is where the trolls keep their stores: goats, grain, anything they have carried off. The farmers want their sacks back. Bring me six bundles of stolen supplies.',
    'The supplies are piled in the Frozen Larder, west of the Icicle Hall.', 'The farmers will thank you. Well, they will thank me, and I will pass it on.',
    { nodes: [N('rf_goats', 'crate', 'Pick up', LARDER, 9)] }),
  Q('rf_tusks', 'Tusks for the Smith', 'bjarn', ['rf_larder'], 21, [L('trollbrute', 'Cracked Tusk', 6, 0.55)], A(LARDER),
    'Troll tusk makes the best knife handles in the north. The smith in Northgate pays well for them. Bring me six.',
    'Rimefang Trolls carry Cracked Tusks.', 'Six good tusks. The smith will be pleased, and so will my purse.'),
  Q('rf_pools', 'The Steaming Pools', 'hulda', ['rf_silk', 'rf_tusks'], 21, [K('trollspear', 7, 'Rimefang Spearthrowers slain')], A(POOLS),
    'East of the Icicle Hall there are hot springs, and the spearthrowers bathe in them. They throw ice-tipped spears from across the water. Kill seven of them before they hit anyone else.',
    'The spearthrowers are at the Steaming Pools, east of the Icicle Hall.', 'Ha! Bath time is over.'),
  Q('rf_spears', 'Ice-Tipped Spears', 'bjarn', ['rf_pools'], 21, [L('trollspear', 'Ice-Tipped Spear', 5, 0.55)], A(POOLS),
    'Those spears never melt, not even in the hot springs. I want to know why. Bring me five of them.',
    'Rimefang Spearthrowers carry Ice-Tipped Spears.', 'Look at that. The ice is carved, not frozen. There is old magic in this.'),
  Q('rf_warm', 'Warm Hands', 'hulda', ['rf_pools'], 21, [U('rf_braziers', 4, 'Braziers lit')], A(POOLS),
    'The trolls hate fire. If we light the old braziers round the pools, they will keep back from the water, and we will have somewhere warm to rest. Light four of them.',
    'The old braziers stand round the Steaming Pools.', 'Feel that warmth. That is the first comfortable I have been all week.',
    { nodes: [N('rf_braziers', 'brazier', 'Light', POOLS, 4, true)] }),
  Q('rf_wisps', 'Little Cold Lights', 'bjarn', ['rf_spears'], 21, [K('glacialwisp', 6, 'Glacial Wisps slain')], A(POOLS),
    'The shamans call up little lights of cold. They drift about and freeze anyone who strays too near. Snuff out six of them.',
    'Glacial Wisps drift round the Steaming Pools and the Shaman\u2019s Grotto.', 'The air is warmer already.'),
  Q('rf_thaw', 'The Great Thaw', 'hulda', ['rf_warm', 'rf_wisps'], 21, [K('trollbrute', 8, 'Rimefang Trolls slain'), K('trollspear', 5, 'Rimefang Spearthrowers slain')], A(THAW),
    'Past the pools is the biggest cavern in the hollow. The trolls call it the Great Thaw, because the ice there is always melting. That is where most of them live. Thin them out: eight trolls and five spearthrowers.',
    'The Great Thaw is north of the Frozen Larder and the Steaming Pools.', 'The heart of the hollow, and you walked right through it.', { item: W('Rimebreaker Axe', 21, 59) }),
  Q('rf_runes', 'Scratches in the Ice', 'bjarn', ['rf_thaw'], 21, [C('rf_rune', 6, 'Troll rune stones gathered')], A(THAW),
    'The walls of the Great Thaw are scratched all over with runes. The trolls carve them onto loose stones, too. Bring me six of those stones. I mean to read them.',
    'The rune stones lie scattered round the Great Thaw.', 'Hm. Hm! These are not prayers. They are counting. They are counting the days to something.',
    { nodes: [N('rf_rune', 'relic', 'Pick up', THAW, 9)] }),
  Q('rf_shamans', 'The Shamans\u2019 Song', 'hulda', ['rf_thaw'], 22, [K('trollshaman', 6, 'Rimefang Shamans slain')], A(GROTTO),
    'The shamans sing in the grotto to the east, and every time they sing the cold gets worse. Bjarn thinks they are calling something. I think they should stop. Kill six of them.',
    'The shamans gather in the Shaman\u2019s Grotto, north-east of the Great Thaw.', 'The singing has stopped. Listen. You can hear the water dripping again.'),
  Q('rf_fetish', 'Frost Fetishes', 'bjarn', ['rf_runes'], 22, [L('trollshaman', 'Frost Fetish', 5, 0.55)], A(GROTTO),
    'The shamans carry little dolls of bone and ice. Bring me five. If the runes are a count, the fetishes may say what they are counting toward.',
    'Rimefang Shamans carry Frost Fetishes.', 'They are all the same shape. A crown. They are counting down to a crowning.'),
  Q('rf_totems', 'Break the Totems', 'hulda', ['rf_shamans'], 22, [U('rf_totem', 4, 'Ice totems broken')], A(GROTTO),
    'The shamans have raised totems of ice in the grotto. They glow when you go near. Smash four of them before they finish whatever they are building.',
    'The ice totems stand in the Shaman\u2019s Grotto.', 'Every one of them in pieces. Good.',
    { nodes: [N('rf_totem', 'totem', 'Break', GROTTO, 4, true)] }),
  Q('rf_drift', 'Bone Drift', 'bjarn', ['rf_fetish'], 22, [K('icecrawler', 8, 'Rime Crawlers slain')], A(DRIFT),
    'North-west of the Great Thaw is the Bone Drift, where the trolls throw what they do not eat. The crawlers nest there by the hundred. Kill eight.',
    'The Bone Drift is north-west of the Great Thaw.', 'Fewer crawlers means fewer nightmares. For me, anyway.'),
  Q('rf_eggs', 'Nests in the Bones', 'hulda', ['rf_totems', 'rf_drift'], 22, [U('rf_egg', 6, 'Crawler nests smashed')], A(DRIFT),
    'The crawler nests in the Bone Drift are full of eggs. Smash six nests, and that is a hundred crawlers that never hatch.',
    'The nests lie among the bones of the Bone Drift.', 'That is the nastiest job I have ever given anyone, and you did it without a word. I am impressed.',
    { nodes: [N('rf_egg', 'eggsac', 'Smash', DRIFT, 6, true)] }),
  Q('rf_hoarjaw', 'Old Hoarjaw', 'bjarn', ['rf_eggs'], 22, [K('hoarjaw', 1, 'Old Hoarjaw slain')], A(DRIFT),
    'There is a troll in the Bone Drift older than I am. Old Hoarjaw. He is the one who took my fingers. He is slow now, but he still hits like a falling tree. End him for me.',
    'Old Hoarjaw sleeps among the bones of the Bone Drift.', 'Forty winters. Forty winters I have waited to hear that. Thank you, friend. Truly.', { item: AR('Hoarjaw-Hide Mantle', 22, 217) }),
  Q('rf_pass', 'Proof of the Hunt', 'hulda', ['rf_hoarjaw'], 22, [L('trollbrute', 'Matted Troll Hair', 6, 0.6)], A(THAW),
    'Bjarn is telling everyone about Hoarjaw. Nobody believes him. Bring me six hanks of troll hair, and we will hang them over the camp to prove the hunt is real.',
    'Rimefang Trolls in the Great Thaw carry Matted Troll Hair.', 'There. Let them doubt that.'),
  Q('rf_crown', 'The Crowning', 'bjarn', ['rf_hoarjaw'], 23, [C('rf_crownbit', 5, 'Pieces of the ice crown found')], A(THRONE),
    'The runes, the fetishes, the singing. It all points the same way. The trolls are making a crown of ice for their king, Grimrime, and when he wears it the whole mountain will freeze solid. The pieces are laid out round his throne. Steal five of them.',
    'The pieces of the ice crown lie round Grimrime\u2019s Throne, north of the Great Thaw.', 'Five pieces of a crown that will never be finished. Now he will be angry.',
    { nodes: [N('rf_crownbit', 'relic', 'Take', THRONE, 8)] }),
  Q('rf_guard', 'The King\u2019s Guard', 'hulda', ['rf_crown'], 23, [K('trollbrute', 6, 'Rimefang Trolls slain'), K('trollshaman', 3, 'Rimefang Shamans slain')], A(KINGWAY),
    'Grimrime has pulled his guard in close. They hold the passage that leads up to his throne. Six trolls and three shamans stand between you and him. Clear them away.',
    'The king\u2019s guard holds the passage between the Great Thaw and Grimrime\u2019s Throne.', 'Nobody left to hide behind. Now for the king.'),
  Q('rf_grimrime', 'Grimrime, the Troll King', 'bjarn', ['rf_guard', 'rf_pass'], 23, [K('grimrime', 1, 'Grimrime slain')], A(THRONE),
    'This is it. Grimrime sits on his throne at the far end of the hollow. He is twice the size of the others and he calls them to him when he is hurt. Watch for the red ring when he raises his blade. Go and end it.',
    'Grimrime sits on his throne at the far north end of Rimefang Hollow. Get out of the red ring when he raises his blade.',
    'The Troll King is dead? I knew it. I knew it the moment I saw you walk into camp. The mountain is safe, and you did it.', { item: W('Grimrime\u2019s Iceblade', 23, 65), xp: 3800 }),
  Q('rf_left', 'What Is Left', 'hulda', ['rf_grimrime'], 23, [K('trollbrute', 8, 'Rimefang Trolls slain')], A(THAW),
    'Without their king the trolls are scattering through the hollow. Kill eight more before they find a new one.',
    'The last trolls wander the Great Thaw.', 'That is the end of the Rimefang trolls. I will drink to you tonight.'),
  Q('rf_wisps2', 'The Last of the Cold', 'bjarn', ['rf_grimrime'], 23, [K('glacialwisp', 6, 'Glacial Wisps slain')], A(GROTTO),
    'The cold lights are still drifting about the grotto, though nobody is singing them up any more. Snuff out six, and the hollow will finally start to thaw.',
    'Glacial Wisps still drift round the Shaman\u2019s Grotto.', 'Listen. Dripping water, everywhere. The hollow is thawing at last.'),
  D('rf_word', 'Word to the Crypts', 'bjarn', 'ysmay', ['rf_left', 'rf_wisps2'], 23, CAMP_T,
    'You have done more for this mountain than anyone in my lifetime. But there is worse on the far side of the snow. Sister Ysmay keeps a lantern at the old crypts in the west. She sent word that the dead are stirring. Go to her.',
    'Bjarn sent you? Then you are the one who killed the Troll King. Good. I need someone who is not afraid of the dark.'),
  // ---- the Duskwine Crypts: Ysmay and Doran ----
  D('dw_lantern', 'A Lantern in the Snow', 'ysmay', 'doran', [], 22, CAMP_C,
    'The Duskwine Crypts were sealed two hundred years ago, and a lantern was set to burn at the door forever. Last month the lantern went out. Now there are footprints in the snow every morning, leading from the crypt door and back again. Doran is a hunter. Talk to him before you go down.',
    'Ysmay sent you? Good. You will want my advice before you go down there, and you will want it twice once you see what is waiting.'),
  Q('dw_thralls', 'The Thralls at the Door', 'doran', ['dw_lantern'], 22, [K('thrall', 8, 'Duskwine Thralls slain')], A(CANDLES),
    'The vampires take people from the villages and make them thralls, servants who do whatever they are told. Most of them are past saving. The first hall is full of them. Kill eight.',
    'The thralls are in the Hall of Candles, at the bottom of the crypt stair.', 'It is a mercy, what you did. Remember that.'),
  Q('dw_bats', 'Wings in the Dark', 'ysmay', ['dw_lantern'], 22, [K('bloodbat', 8, 'Crimson Bats slain')], A(CANDLES),
    'The vampires send their bats out every night to find the warm and the sleeping. Kill eight before they find anyone else.',
    'Crimson Bats flit through the Hall of Candles and the Frozen Cellars.', 'The night will be quieter now. Thank you.'),
  Q('dw_candles', 'Rekindle the Light', 'ysmay', ['dw_bats'], 22, [U('dw_candle', 5, 'Lantern shrines rekindled')], A(CANDLES),
    'Inside the first hall there are old lantern shrines, put there when the crypt was sealed. Light five of them. The vampires will not stand in lantern light for long.',
    'The lantern shrines stand round the Hall of Candles.', 'I can see the glow from up here. That is a good sign.',
    { nodes: [N('dw_candle', 'lamp', 'Light', CANDLES, 5, true)] }),
  Q('dw_collars', 'Collars of Iron', 'doran', ['dw_thralls'], 22, [L('thrall', 'Tarnished Thrall Collar', 6, 0.55)], A(CANDLES),
    'Every thrall wears a collar with a mark on it, the mark of the vampire who owns them. Bring me six. I want to know how many of them we are up against.',
    'Duskwine Thralls wear Tarnished Thrall Collars.', 'Four different marks. Four vampire lords. Worse than I thought.', { item: CH('Lanternbearer\u2019s Locket', 22) }),
  Q('dw_ossuary', 'The Ossuary', 'doran', ['dw_collars'], 22, [K('gargoyle', 5, 'Crypt Gargoyles slain'), K('thrall', 4, 'Duskwine Thralls slain')], A(OSSUARY),
    'West of the first hall is the ossuary, where the old bones were stacked. Gargoyles guard it now, and they crack stone with their fists. Kill five gargoyles and four thralls.',
    'The Ossuary is west of the Hall of Candles.', 'Gargoyles. I have never killed one. You make it look easy.'),
  Q('dw_names', 'Names in the Bone', 'ysmay', ['dw_candles', 'dw_ossuary'], 23, [C('dw_plaque', 6, 'Burial plaques recovered')], A(OSSUARY),
    'The dead in the ossuary each had a plaque with their name on it. The vampires tore them off and threw them on the floor. Bring me six, and I will see them put back where they belong.',
    'The burial plaques lie on the floor of the Ossuary.', 'Every one of these was someone. Thank you for remembering them.',
    { nodes: [N('dw_plaque', 'relic', 'Pick up', OSSUARY, 9)] }),
  Q('dw_cellars', 'The Frozen Cellars', 'doran', ['dw_ossuary'], 23, [K('vampire', 7, 'Duskwine Vampires slain')], A(CELLARS),
    'East of the first hall are the old wine cellars, frozen solid. That is where the young vampires sleep, in barrels of ice. Wake them up the hard way: kill seven.',
    'The young vampires sleep in the Frozen Cellars, east of the Hall of Candles.', 'Seven fewer. They will not be making any more thralls.'),
  Q('dw_fangs', 'Fangs for the Collector', 'doran', ['dw_cellars'], 23, [L('vampire', 'Vampire Fang', 6, 0.55)], A(CELLARS),
    'There is a scholar in Kettlehearth who pays good silver for vampire fangs. Do not ask me what for. Bring me six.',
    'Duskwine Vampires carry Vampire Fangs.', 'Six fangs. Sharp ones, too. Watch your fingers.'),
  Q('dw_wine', 'Duskwine', 'ysmay', ['dw_bones', 'dw_cellars'], 23, [U('dw_barrel', 5, 'Wine barrels spilled')], A(CELLARS),
    'The barrels in the cellars are not full of wine. They are full of something the vampires drink instead. Knock out the bungs of five barrels and let it drain away into the cracks.',
    'The barrels stand in rows in the Frozen Cellars.', 'Good. Let them go thirsty for a change.',
    { nodes: [N('dw_barrel', 'keg', 'Spill', CELLARS, 5, true)] }),
  Q('dw_bones', 'Bones in Order', 'ysmay', ['dw_names'], 23, [U('dw_niche', 5, 'Bone niches restored')], A(OSSUARY),
    'The vampires pulled the bones out of their niches in the ossuary and scattered them. Put five niches back in order. It is a small thing, but the dead deserve it.',
    'The empty bone niches line the walls of the Ossuary.', 'Thank you. It is quieter down there now, in a way I cannot quite explain.',
    { nodes: [N('dw_niche', 'stones', 'Restore', OSSUARY, 5, true)] }),
  Q('dw_silk', 'Crimson Silk', 'doran', ['dw_fangs'], 23, [L('vampire', 'Crimson Silk Scrap', 6, 0.55)], A(CELLARS),
    'The young vampires wear silk the colour of blood. It came from somewhere. Bring me six scraps, and I will find out which tailor has been selling to the dead.',
    'Duskwine Vampires carry Crimson Silk Scraps.', 'The weave is from the south. Someone down there has been trading with them. I will be having words.'),
  Q('dw_chapel', 'The Blood Chapel', 'doran', ['dw_silk', 'dw_wine'], 23, [K('bloodmage', 6, 'Duskwine Blood Mages slain')], A(CHAPEL),
    'North of the ossuary is the old chapel. The blood mages hold their rites there. They are the clever ones, the ones who turned this crypt into a home. Kill six.',
    'The Blood Chapel is north of the Ossuary.', 'The clever ones are dead. Now the rest are just hungry.', { item: AR('Vampire Hunter\u2019s Longcoat', 23, 226) }),
  Q('dw_pages', 'Pages in Blood Ink', 'ysmay', ['dw_chapel'], 23, [L('bloodmage', 'Blood-Ink Page', 5, 0.55)], A(CHAPEL),
    'The blood mages write their rites in a book of blood ink, a page each. Bring me five pages. I need to know what they have been doing down there.',
    'Duskwine Blood Mages carry Blood-Ink Pages.', 'Oh. Oh, no. They have not been hiding. They have been waiting for their Countess to wake.'),
  Q('dw_altar', 'Cleanse the Altars', 'ysmay', ['dw_pages'], 23, [U('dw_altar', 4, 'Chapel altars cleansed')], A(CHAPEL),
    'There are four altars in the chapel, stained with what the mages spill on them. Pour lantern oil on each and light it. Fire cleans everything.',
    'The four altars stand round the Blood Chapel.', 'There. They will never use those altars again.',
    { nodes: [N('dw_altar', 'brazier', 'Cleanse', CHAPEL, 4, true)] }),
  Q('dw_garnets', 'Garnet Shards', 'doran', ['dw_chapel'], 23, [L('bloodmage', 'Garnet Shard', 5, 0.5)], A(CHAPEL),
    'The blood mages focus their spells through shards of garnet. Take five off them, and the ones who are left will find their magic harder to call.',
    'Duskwine Blood Mages carry Garnet Shards.', 'Five shards. Hold one up to the light. See how it swirls? That is not the stone.'),
  Q('dw_masks', 'Gallery of Masks', 'doran', ['dw_chapel'], 24, [K('gargoyle', 6, 'Crypt Gargoyles slain')], A(MASKWAY),
    'East of the chapel there is a long hall full of masks on the walls, one for every vampire who ever slept here. The gargoyles guard the passage that leads up to it from the cellars. Kill six.',
    'The gargoyles guard the passage between the Frozen Cellars and the Gallery of Masks.', 'Every mask in that gallery is a vampire we still have to find. Let us hope most of them are dust.'),
  Q('dw_casimir', 'Lord Casimir Vael', 'doran', ['dw_masks', 'dw_garnets'], 24, [K('casimir', 1, 'Lord Casimir Vael slain')], A(MASKS),
    'One mask in the gallery is newer than the rest. Lord Casimir Vael. He is the one who put the lantern out. He walks the gallery every night. Find him there and finish him.',
    'Lord Casimir Vael walks the Gallery of Masks.', 'Casimir is dust? Then the one who put out the lantern is gone. Ysmay will want to hear this.', { item: W('Silverthorn Sabre', 24, 67) }),
  Q('dw_eyes', 'Obsidian Eyes', 'ysmay', ['dw_altar', 'dw_masks'], 24, [L('gargoyle', 'Obsidian Eye', 5, 0.5)], A(MASKWAY),
    'The gargoyles see with eyes of black glass. I think the Countess sees through them, too. Bring me five, and she will be a little more blind.',
    'Crypt Gargoyles carry Obsidian Eyes. Most of them guard the way up to the Gallery of Masks.', 'Five eyes she will never see through again.'),
  Q('dw_nave', 'The Moonless Nave', 'doran', ['dw_casimir'], 24, [K('vampire', 6, 'Duskwine Vampires slain'), K('bloodbat', 6, 'Crimson Bats slain')], A(NAVE),
    'The nave is the last great hall before the Countess\u2019s court. Her guard waits there, vampires and bats both. Clear it: six vampires and six bats.',
    'The Moonless Nave is north of the Blood Chapel and the Gallery of Masks.', 'The way to the Countess is open.'),
  Q('dw_seals', 'The Old Seals', 'ysmay', ['dw_eyes', 'dw_casimir'], 24, [U('dw_seal', 4, 'Lantern seals restored')], A(NAVE),
    'When the crypt was sealed, four lantern seals were set in the floor of the nave. Restore them, and the Countess will be weaker when you face her.',
    'The four lantern seals are set in the floor of the Moonless Nave.', 'I felt that from up here. The seals are holding.',
    { nodes: [N('dw_seal', 'rune', 'Restore', NAVE, 4, true)] }),
  Q('dw_velmira', 'Countess Velmira', 'ysmay', ['dw_nave', 'dw_seals'], 24, [K('velmira', 1, 'Countess Velmira slain')], A(COURT),
    'She is awake. Countess Velmira, who slept two hundred years under the ice. She sits at the far end of her court, and she will call every bat in the crypt when she is hurt. Watch for the red ring when she spreads her cloak. Take my lantern, and end her.',
    'Countess Velmira waits in her court at the far north end of the crypts. Get out of the red ring when she spreads her cloak.',
    'She is gone. Truly gone. The lantern at the door is burning again, all by itself. I think that means the crypt can rest at last.', { item: AR('Frostbitten Countess\u2019s Mantle', 24, 234), xp: 4000 }),
  Q('dw_dust', 'Dust and Ashes', 'doran', ['dw_velmira'], 24, [K('thrall', 8, 'Duskwine Thralls slain')], A(CANDLES),
    'The thralls do not know their mistress is gone. They are still standing guard, in the passage before her court and in the halls above. It is kinder to finish it. Kill eight.',
    'The last thralls stand guard in the Hall of Candles and the passage before the Countess\u2019s Court.', 'It is done. The crypt is empty of anything that walks.'),
  Q('dw_last', 'The Last Bats', 'ysmay', ['dw_velmira'], 24, [K('bloodbat', 8, 'Crimson Bats slain')], A(NAVE),
    'Her bats are still flying about the nave, wild now with no one to call them. Kill eight before they get out into the snow.',
    'Crimson Bats still flit about the Moonless Nave.', 'The night is quiet. Thank you, hunter.'),
  Q('dw_rest', 'Rest for the Dead', 'ysmay', ['dw_dust', 'dw_last'], 24, [C('dw_ash', 5, 'Vampire ash gathered')], A(COURT),
    'One last thing. The ash of the vampires must be gathered and carried out into the daylight, or they may rise again in another two hundred years. Gather five handfuls from the court.',
    'The ash lies scattered round the Countess\u2019s Court.', 'There. Into the sunlight it goes. They will never rise again. Go with the light, friend.',
    { nodes: [N('dw_ash', 'mound', 'Gather', COURT, 8)] }),
];
