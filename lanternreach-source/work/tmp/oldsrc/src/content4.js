// Lanternreach: the rat kobolds under Rustbottom Quarry. Two caves, the Gnawtooth Warren and the Gilded Burrow, with
// their own creatures and nineteen quests, ending with the Rat King himself. All names and words are original.
// Cave places are given in world steps (they are laid out beyond the land's edge, see caves.js), so they are not stretched.

export const AREAS4 = [
  { name: 'The Rat King\u2019s Hall', x: 3000, z: 852, r: 34 },
  { name: 'Gnawtooth Warren', x: 3000, z: 95, r: 175 },
  { name: 'The Gilded Burrow', x: 2990, z: 720, r: 200 },
];

const RAT = j => ({ junk: j });
export const MOBS4 = {
  ratscrap: { name: 'Gnawtooth Scrapper', lv: [12, 13], hp: 0.95, dmg: 1, atk: 1.9, move: 4.6, aggro: 8, range: 1.9, r: 0.6, top: 2.0, bleed: true, ...RAT([['Gnawed Button', 1], ['Rusty Nail', 1], ['Tattered Ear Ribbon', 2]]) },
  rattunnel: { name: 'Gnawtooth Tunneler', lv: [12, 13], hp: 1.1, dmg: 1, atk: 2.2, move: 4.0, aggro: 7, range: 2.0, r: 0.65, top: 2.0, charge: true, ...RAT([['Chipped Pick Head', 2], ['Clump of Clay', 1]]) },
  ratsqueak: { name: 'Gnawtooth Squeaker', lv: [13, 13], hp: 0.8, dmg: 1.05, atk: 2.0, move: 3.8, aggro: 9, range: 2.4, r: 0.55, top: 1.9, spit: true, snare: true, ...RAT([['Squeaky Bone Charm', 3], ['Glowing Pebble', 3]]) },
  ratbrute: { name: 'Gnawtooth Bruiser', lv: [13, 14], hp: 1.35, dmg: 1.1, atk: 2.5, move: 3.6, aggro: 7, range: 2.3, r: 0.9, top: 2.7, frenzy: true, ...RAT([['Dented Pot Helmet', 3], ['Knotted Club Splinter', 2]]) },
  rathoard: { name: 'Gnawtooth Hoarder', lv: [13, 14], hp: 1.0, dmg: 1, atk: 1.8, move: 5.0, aggro: 8, range: 1.9, r: 0.6, top: 2.0, pack: true, ...RAT([['Bent Copper Coin', 2], ['Moth-Eaten Sack', 1], ['Shiny Spoon', 2]]) },
  ratq1: { name: 'Whiskers the Sly', lv: [13, 13], hp: 2.8, dmg: 1.1, atk: 1.9, move: 5.0, aggro: 10, range: 2.4, r: 0.9, top: 2.7, elite: true, bleed: true, respawn: 45, ...RAT([['Waxed Whisker', 12]]) },
  ratq2: { name: 'Old Mother Gnash', lv: [14, 14], hp: 3.0, dmg: 1.05, atk: 2.4, move: 3.8, aggro: 10, range: 3.2, r: 1.2, top: 3.1, elite: true, spit: true, snare: true, respawn: 45, ...RAT([['Gnash\u2019s Knitting Needle', 14]]) },
  ratking: { name: 'Gnawbert, the Rat King', lv: [14, 14], hp: 4.6, dmg: 0.9, atk: 2.3, move: 3.8, aggro: 12, range: 4.0, r: 1.4, top: 3.9, elite: true, boss: true, respawn: 60, summon: 'ratscrap', summonLv: 12,
    slamMsg: 'The Rat King raises his sceptre high. Get out of the red ring!', callMsg: 'The Rat King squeaks for his royal guard!', junk: [] },
};

// cave rooms (see caves.js): warren rooms 1 to 6 and burrow rooms 1 to 9
export const SPAWNS4 = [
  { m: 'ratscrap', x: 3004, z: 46, r: 15, n: 6, pk: [2, 4] },
  { m: 'ratscrap', x: 2942, z: 88, r: 17, n: 7, pk: [2, 4] },
  { m: 'rattunnel', x: 3054, z: 92, r: 19, n: 8, pk: [2, 4] },
  { m: 'rattunnel', x: 2928, z: 172, r: 13, n: 4, pk: [2, 3] },
  { m: 'ratsqueak', x: 3000, z: 145, r: 25, n: 9, pk: [2, 4] },
  { m: 'ratq1', x: 3066, z: 196, r: 0, n: 1 },
  { m: 'ratbrute', x: 3000, z: 644, r: 14, n: 4, pk: [2, 3] },
  { m: 'ratbrute', x: 2944, z: 680, r: 15, n: 6, pk: [2, 3] },
  { m: 'rathoard', x: 3052, z: 676, r: 14, n: 6, pk: [2, 4] },
  { m: 'rathoard', x: 3060, z: 734, r: 16, n: 7, pk: [2, 4] },
  { m: 'ratsqueak', x: 2948, z: 740, r: 18, n: 7, pk: [2, 4] },
  { m: 'ratbrute', x: 3000, z: 790, r: 19, n: 4, pk: [2, 2] },
  { m: 'ratsqueak', x: 3000, z: 790, r: 19, n: 3, pk: [1, 3] },
  { m: 'ratq2', x: 2900, z: 780, r: 0, n: 1 },
  { m: 'ratking', x: 3000, z: 872.5, r: 0, n: 1 },
];

// the ratcatchers' camp in the middle of the quarry floor (design units, stretched like the rest of the land)
export const NPCS4 = [
  { id: 'mags', name: 'Mags Tallowby', title: 'Ratcatcher', x: 141, z: 11.2, ry: 2.4,
    look: { tunic: 0x6a4a3a, legs: 0x3a3024, skin: 0xd9a07e, hair: 0xb84a2a, hat: 'hood', hatc: 0x4a3a2a, apron: 0x5a4a32, pole: true },
    hello: 'Mind where you step, there are traps everywhere. Mine, mostly. The rest are theirs, and theirs bite back.' },
  { id: 'odo', name: 'Odo Brisk', title: 'Tunnel Warden', x: 143.4, z: 9.2, ry: -2.6,
    look: { tunic: 0x5a5a4a, legs: 0x3a3a30, skin: 0xb8805a, hair: 0x6a5a4a, beard: true, big: true, apron: 0x6a5a3a },
    hello: 'Two tunnels, two warrens, and more rats than stones. I used to dig these tunnels. Now something else does.' },
];

const K = (m, n, label) => ({ t: 'kill', m, n, label });
const L = (m, item, n, ch, label) => ({ t: 'loot', m, item, n, ch, label: label || item });
const C = (what, n, label) => ({ t: 'collect', what, n, label });
const U = (what, n, label) => ({ t: 'use', what, n, label });
const A = (x, z, r) => ({ x, z, r });
const N = (what, kind, act, x, z, r, n, once) => ({ what, kind, act, x, z, r, n, once: !!once });
const SOUTH_XP = 1.25;
function Q(id, name, giver, req, lv, obj, area, offer, prog, done, extra) {
  const q = { id, name, giver, req, lv, obj, area, offer, prog, done, rw: { xp: Math.round((lv * 35 + 80) * SOUTH_XP), gold: Math.round(lv * 3 + 8) } };
  if (extra) { if (extra.item) q.rw.item = extra.item; if (extra.to) q.to = extra.to; if (extra.nodes) q.nodes = extra.nodes; if (extra.big) q.big = extra.big; }
  return q;
}
const D = (id, name, giver, to, req, lv, area, offer, done, extra) => Q(id, name, giver, req, lv, [], area, offer, '', done, Object.assign({ to }, extra || {}));

const HALL = A(3004, 46, 26), LARDER = A(2942, 88, 22), DIG = A(3054, 92, 24), DEN = A(3000, 145, 30), MIDDEN = A(2928, 172, 18), NOOK = A(3064, 192, 18);
const GUARD = A(3000, 650, 30), COINS = A(3052, 676, 20), CELLAR = A(3060, 734, 21), SHRINE_R = A(2948, 740, 23), NEST = A(2902, 778, 15), ANTE = A(3000, 790, 24), THRONE = A(3000, 858, 30);

export const QUESTS4 = [
  // ---------- the Gnawtooth Warren (the western tunnel) ----------
  Q('k_squeak', 'Squeaks Under the Stones', 'mags', ['beetles'], 12, [K('ratscrap', 8, 'Gnawtooth Scrappers knocked flat')], HALL,
    'Hear that? Under all the beetle clicking there is a squeaking. Kobolds, the rat kind, have dug a warren under the quarry, and they steal anything that is not nailed down. And the nails. Take the western tunnel mouth down into the Gnawtooth Warren and knock eight of their scrappers flat.',
    'Gnawtooth Scrappers fill the Gnawing Hall and the Cheese Larder, down the western tunnel.',
    'Eight! You will make a ratcatcher yet. Wipe your boots before you come near my tent, though.'),
  Q('k_cheese', 'Who Stole the Cheese?', 'odo', ['beetles'], 12, [C('cheese', 6, 'Cheese wheels taken back')], LARDER,
    'Every wheel of cheese from Pike\u2019s camp has vanished. Thirty wheels! I followed the crumbs to the western tunnel. They have them stacked in a larder down there like a dragon\u2019s gold. Bring back six before they are nibbled down to rinds.',
    'The stolen cheese is stacked in the Cheese Larder, in the Gnawtooth Warren.',
    'Only a little nibbled. I will cut round the tooth marks. The lads will never know.',
    { nodes: [N('cheese', 'cheese', 'Take back', 2942, 88, 17, 6)] }),
  Q('k_tails', 'Tails for the Tally', 'mags', ['k_squeak'], 12, [L('ratscrap', 'Scrapper Tail', 8, 0.55)], HALL,
    'The quarry pays a copper a tail, and I keep the tally. Bring me eight scrapper tails. Do not make that face, it is honest work.',
    'Gnawtooth Scrappers in the Gnawing Hall and the Cheese Larder.',
    'Eight tails, eight coppers, and a mark in my book next to your name. That is how legends start.'),
  Q('k_diggers', 'Stop the Digging', 'odo', ['k_cheese'], 12, [K('rattunnel', 7, 'Gnawtooth Tunnelers stopped')], DIG,
    'Their tunnelers dig day and night. Another month and the whole quarry floor drops into their warren, spires and all. Find the Dig Face on the warren\u2019s east side and stop seven of those tunnelers.',
    'Gnawtooth Tunnelers dig at the Dig Face, east in the warren, and in the Midden.',
    'Quiet at last. I could hear the ground settle. That is a lovely sound, if you work in a quarry.'),
  Q('k_holes', 'Plug the Rat Holes', 'odo', ['k_diggers'], 12, [U('rathole', 5, 'Rat holes plugged')], DIG,
    'The holes at the Dig Face run all the way up to the surface. That is how they get in and out of Pike\u2019s stores. Stuff five of them with rubble, so they have to come the long way round.',
    'Rat holes dot the floor of the Dig Face.',
    'Five holes plugged. Next time they want cheese, they can use the front door like decent thieves.',
    { nodes: [N('rathole', 'mound', 'Plug', 3054, 92, 19, 5, true)] }),
  Q('k_traps', 'The Ratcatcher\u2019s Traps', 'mags', ['k_tails'], 13, [U('ratrap', 6, 'Traps set')], DEN,
    'My best traps, oiled and sprung. Set six of them in the Squeakers\u2019 Den, the big cave in the middle of the warren. Mind your fingers. I need you to have all ten.',
    'Set the traps around the Squeakers\u2019 Den.',
    'Snap, snap, snap! I can hear them from up here. Music, that is.',
    { nodes: [N('ratrap', 'trap', 'Set', 3000, 145, 24, 6, true)] }),
  Q('k_shamans', 'The Squeaking Choir', 'mags', ['k_traps'], 13, [K('ratsqueak', 6, 'Gnawtooth Squeakers silenced')], DEN,
    'The little shamans in the den, the squeakers, they sing to the rock until it cracks for them. Their racket sets my teeth on edge. Silence six of them.',
    'Gnawtooth Squeakers chant in the Squeakers\u2019 Den.',
    'Ahh. Listen to that. Nothing at all. Beautiful.'),
  Q('k_totems', 'Junk Totems', 'odo', ['k_holes'], 13, [U('totem', 5, 'Junk totems toppled')], DEN,
    'They pile junk into little towers and hang bones off them. Some kind of rat worship. Knock five over and see if it dents their spirits.',
    'Junk totems stand around the Squeakers\u2019 Den.',
    'Spoons, buttons, one boot, and three of my best chisels. Worship indeed.',
    { nodes: [N('totem', 'totem', 'Topple', 3000, 145, 24, 5, true)] }),
  Q('k_picks', 'Picks and Shovels', 'odo', ['k_totems'], 13, [C('pickcrate', 5, 'Crates of tools taken back')], MIDDEN,
    'Our missing tools turned up. The kobolds keep them in crates in the Midden, the stinking cave past the larder. Bring back five crates. Hold your nose.',
    'Crates of stolen tools in the Midden, deep in the west of the warren.',
    'Every pick accounted for. Mostly. One of them has tooth marks in the handle. Rats chew everything.',
    { nodes: [N('pickcrate', 'crate', 'Take back', 2928, 172, 13, 5)] }),
  Q('k_whiskers', 'Whiskers the Sly', 'mags', ['k_shamans'], 13, [K('ratq1', 1, 'Whiskers the Sly defeated')], NOOK,
    'The warren has a chief. Whiskers, they call him. Quick as a draught and twice as mean, with a blade he pinched off a sleeping knight. He hides in a nook at the far east end of the warren. Go and end him.',
    'Whiskers the Sly hides in Whiskers\u2019 Nook, at the warren\u2019s far east end.',
    'Whiskers, gone at last. Here, take his blade. It is a bit nibbled at the hilt, but it is sharp.',
    { item: { n: 'Whisker-Thin Rapier', k: 'w', r: 3, l: 13, d: 33 } }),
  // ---------- the Gilded Burrow (the eastern tunnel) ----------
  Q('k_bruisers', 'Bruisers at the Gate', 'mags', ['k_whiskers'], 13, [K('ratbrute', 6, 'Gnawtooth Bruisers beaten')], GUARD,
    'With Whiskers gone, the rats ran down the eastern tunnel to the Gilded Burrow. That is where their king lives, and he keeps the big ones on his door. Go down and thin out six of his bruisers.',
    'Gnawtooth Bruisers guard the Guard Hall and the Bone Pantry in the Gilded Burrow, down the eastern tunnel.',
    'Six bruisers! They are bigger than me, those. Bigger than Odo, even, and Odo is enormous.'),
  Q('k_coins', 'Gnawed Gold', 'odo', ['k_whiskers'], 13, [L('rathoard', 'Gnawed Coin', 6, 0.55)], COINS,
    'Pike\u2019s strongbox was emptied last week. The hoarders carry the coins about in sacks, biting every one to see if it is real. Bring back six. Bitten or not, they spend.',
    'Gnawtooth Hoarders in the Coin Gallery and the Hoard Cellar, in the Gilded Burrow.',
    'Every one bitten. Real gold, then. The rats check coins better than the bank does.'),
  Q('k_hoard', 'Chests in the Dark', 'odo', ['k_coins'], 14, [C('ratchest', 5, 'Stolen chests taken back')], CELLAR,
    'The Hoard Cellar is where the stolen chests end up. Five of them are ours, branded with the quarry\u2019s mark. Bring them back up to daylight.',
    'Stolen chests in the Hoard Cellar, on the east side of the Gilded Burrow.',
    'Our mark, all five. And one of them has somebody\u2019s false teeth in it. I will not ask.',
    { nodes: [N('ratchest', 'relic', 'Open', 3060, 734, 16, 5)] }),
  Q('k_hoarders', 'The Hoarders', 'mags', ['k_bruisers'], 14, [K('rathoard', 8, 'Gnawtooth Hoarders knocked down')], CELLAR,
    'Those hoarders are the reason the king is so rich. No hoarders, no hoard. Knock eight of them down.',
    'Gnawtooth Hoarders in the Coin Gallery and the Hoard Cellar.',
    'Ha! You should have seen the king\u2019s face. I did not, but you should have.'),
  Q('k_braziers', 'Light the Deep', 'odo', ['k_hoard'], 14, [U('ratbrazier', 5, 'Braziers lit')], ANTE,
    'Rats see in the dark better than we ever will. The old miners left braziers in the antechamber before the king\u2019s hall. Light five of them, and the fight down there will be a fair one.',
    'Old braziers stand around the Crown Antechamber.',
    'Light in the deep. You have soot on your nose, by the way. Leave it, it suits you.',
    { nodes: [N('ratbrazier', 'brazier', 'Light', 3000, 790, 18, 5, true)] }),
  Q('k_gnash', 'Old Mother Gnash', 'mags', ['k_hoarders'], 14, [K('ratq2', 1, 'Old Mother Gnash defeated')], NEST,
    'The king\u2019s mother. Old Mother Gnash. She raised every rat in that burrow, and she spits like a kettle on the boil. She nests off the Squeaking Shrine, west and deep. Deal with her before you face her son.',
    'Old Mother Gnash nests off the Squeaking Shrine, in the far west of the Gilded Burrow.',
    'Gnash is gone. She left this coat behind, patched from a hundred stolen cloaks. Warm, and tougher than it looks.',
    { item: { n: 'Gnash\u2019s Patchwork Coat', k: 'a', r: 3, l: 14, h: 145 } }),
  Q('k_guard', 'The Crown Guard', 'mags', ['k_gnash'], 14, [K('ratsqueak', 4, 'Squeakers of the crown guard'), K('ratbrute', 4, 'Bruisers of the crown guard')], ANTE,
    'Only the crown guard stands between you and the king now. Squeakers and bruisers, in the shrine and the antechamber. Four of each, and the king sits alone.',
    'Squeakers and bruisers in the Squeaking Shrine and the Crown Antechamber.',
    'The guard is broken. Now there is only him.'),
  Q('k_king', 'Long Live No King', 'mags', ['k_guard', 'k_braziers'], 14, [K('ratking', 1, 'The Rat King dethroned')], THRONE,
    'Gnawbert, the Rat King. Fat as a feast-day goose, wearing a golden crown three sizes too big, sitting on a throne of stolen junk with a cheese wheel on top. Laugh if you like, but do not let him hit you with that sceptre. Go down there and end his reign.',
    'The Rat King sits on his throne at the far end of the Rat King\u2019s Hall, the deepest cave of the Gilded Burrow.',
    'You did it! The king is finished, and his crown is yours. It is too big for you as well, but you will grow into it.',
    { item: { n: 'The Rat King\u2019s Crown', k: 'c', r: 4, l: 14, cr: 13, rg: 10 }, big: true }),
  D('k_pike', 'Good News for Pike', 'mags', 'pike', ['k_king'], 14, A(114, 40, 10),
    'Take the news to Foreman Pike at his camp. He will want to know his cheese, his tools and his gold are safe, and he will certainly want to hear about that crown.',
    'The Rat King? In a crown? I would have paid good money to see that. The quarry owes you, Warden, and I pay my debts. Here.'),
];
