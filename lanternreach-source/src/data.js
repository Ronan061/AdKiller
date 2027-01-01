import { addStory } from './story.js'; /* story */
import { applyDoc } from './doc-text.js'; /* the words of the Google Doc */
import { TAL2, EVOLVE, EVO_IDS, EVO_EVERY } from './talents2.js';
import { W, S, warpObj } from './warp.js';
// Lanternreach game data: creatures, villagers, quests, items. All names are original.
import { AREAS2, MOBS2, SPAWNS2, NPCS2, QUESTS2, SHOP2 } from './content2.js';
import { AREAS3, MOBS3, SPAWNS3, NPCS3, QUESTS3, SHOP3 } from './content3.js';
import { AREAS4, MOBS4, SPAWNS4, NPCS4, QUESTS4 } from './content4.js';
import { AREAS5, MOBS5, SPAWNS5, NPCS5, QUESTS5, SHOP5 } from './content5.js';
export { SHOPS } from './content8.js';
import { NPCS9 } from './content9.js';
export { TOWN_ORDER, CARTERS } from './content9.js';
import { LOST6, AREAS6, MOBS6, SPAWNS6, NPCS6, QUESTS6 } from './content6.js';
import { AREAS7, MOBS7, SPAWNS7, QUESTS7 } from './content7.js';
export const ZONE = 'Mossbrook Vale';

export const AREAS = [
  // name, x, z, radius (checked in order, first hit wins)
  { name: 'Bramble Hollow', x: 70, z: -72, r: 24 },
  { name: 'The Old Watchtower', x: 0, z: -72, r: 20 },
  { name: 'Hollowmere', x: 0, z: 55, r: 22 },
  { name: 'Stillwater Lake', x: -55, z: 58, r: 26 },
  { name: 'Haybarrow Farm', x: 45, z: 61, r: 9 },
  { name: 'Glowcap Wood', x: 48, z: -10, r: 34 },
  { name: 'Howling Rise', x: -52, z: -30, r: 26 },
  { name: 'Sunkmire', x: -80, z: 2, r: 24 },
  { name: "Ysolde's Camp", x: -14, z: 28, r: 9 },
];

export const MOBS = {
  boar: { name: 'Thornback Boar', lv: [1, 2], hp: 1, dmg: 1, charge: true, atk: 2.2, move: 3.6, aggro: 7, range: 1.9, r: 0.8, top: 1.5,
    junk: [['Coarse Bristles', 1], ['Chipped Tusk', 2]] },
  grubber: { name: 'Moss Grubber', lv: [2, 4], hp: 0.95, dmg: 1, atk: 2.0, move: 3.8, aggro: 8, range: 1.7, r: 0.6, top: 1.6, pack: true, frenzy: true,
    junk: [['Shiny Button', 1], ['Chewed Candle', 1], ['Stolen Spoon', 2]] },
  wolf: { name: 'Bramble Wolf', lv: [3, 5], hp: 1, dmg: 1.05, atk: 1.9, move: 5.2, aggro: 10, range: 2.0, r: 0.8, top: 1.6, pack: true, bleed: true,
    junk: [['Thorny Pelt', 3], ['Wolf Fang', 2]] },
  lurker: { name: 'Mire Lurker', lv: [5, 6], hp: 1.2, dmg: 1.05, atk: 2.3, move: 3.2, aggro: 8, range: 2.5, r: 1.1, top: 1.9, spit: true,
    junk: [['Slick Hide', 3], ['Bog Weed', 1]] },
  rootling: { name: 'Rootling', lv: [6, 7], hp: 0.9, dmg: 1, atk: 2.0, move: 3.5, aggro: 9, range: 1.8, r: 0.6, top: 1.4, respawn: 50, snare: true,
    junk: [['Knotted Twig', 2], ['Amber Sap', 4]] },
  rootjaw: { name: 'Old Rootjaw', lv: [8, 8], summonLv: 6, hp: 4.8, dmg: 1.0, atk: 2.4, move: 3.4, aggro: 13, range: 4.3, r: 2.2, top: 6.6, elite: true, boss: true, respawn: 60,
    junk: [] },
};

export const SPAWNS = [
  { m: 'boar', x: 46, z: 61, r: 7, n: 9 },
  { m: 'grubber', x: 42, z: -6, r: 17, n: 10 },
  { m: 'wolf', x: -52, z: -30, r: 15, n: 9 },
  { m: 'lurker', x: -80, z: 4, r: 15, n: 8 },
  { m: 'rootling', x: 70, z: -70, r: 13, n: 5 },
  { m: 'rootjaw', x: 70, z: -74, r: 0, n: 1 },
];

export const NPCS = [
  { id: 'maren', name: 'Elder Maren', title: 'Keeper of Hollowmere', x: -6, z: 57, ry: 0.6,
    look: { tunic: 0x5b4a7a, legs: 0x3b3050, skin: 0xe2b896, hair: 0xdedede, robe: true, staff: true, beard: false, hat: 'none' },
    hello: 'The lanterns along our roads have burned for three hundred years. This autumn, one by one, they are going dark.' },
  { id: 'pip', name: 'Pip Wickhollow', title: 'Lamplighter', x: 8, z: 37, ry: 2.6,
    look: { tunic: 0x3f6f8f, legs: 0x4a3a2a, skin: 0xf0c8a0, hair: 0xb5652a, hat: 'pointy', hatc: 0x2f4f6f, pole: true },
    hello: 'Mind the puddles! Oh, sorry, I talk to everyone like they might trip. It comes with the job.' },
  { id: 'tobbin', name: 'Tobbin Ashby', title: 'Smith & Trader', x: 13, z: 59, ry: -1.9, vendor: true,
    look: { tunic: 0x7a4a2a, legs: 0x3a2a1c, skin: 0xc98e66, hair: 0x2a1a10, beard: true, apron: 0x4a3a2a, big: true },
    hello: 'Steel for your arm, potions for your belly, and coin for whatever you drag in. What will it be?' },
  { id: 'ysolde', name: 'Ysolde Fenwright', title: 'Huntress', x: -13, z: 30, ry: 0.4,
    look: { tunic: 0x4f6b3a, legs: 0x3a3a2a, skin: 0xd9a77e, hair: 0x1f1f1f, hat: 'hood', hatc: 0x3c5230, bow: true },
    hello: 'Keep your voice low. The wolves on the Rise have sharper ears than any guard dog.' },
];

// Objective types: kill (m), loot (m, item, ch), collect (what), use (what)
export const QUESTS = [
  { id: 'tusks', name: 'Tusks in the Turnips', giver: 'maren', req: [],
    obj: [{ t: 'kill', m: 'boar', n: 6, label: 'Thornback Boars driven off' }],
    offer: 'Before anything else, Warden, our farmers need a strong arm. Thornback boars have broken through the fence at Haybarrow Farm, just east of the village, and they are tearing up the whole turnip harvest. Drive six of them off for good.',
    prog: 'The boars are in the fields east of the village. Six of them, Warden.',
    done: 'The farmers are already singing about you. Badly, but with feeling. Take this jerkin. It belonged to my late husband, and it never fit him either.',
    rw: { xp: 325, gold: 14, item: { n: "Farmhand's Jerkin", k: 'a', r: 2, l: 2, h: 22 } },
    area: { x: 46, z: 61, r: 8 } },
  { id: 'lanterns', name: 'Lights in the Glowcap Wood', giver: 'pip', req: [],
    obj: [{ t: 'collect', what: 'lantern', n: 5, label: 'Lost lanterns found' }],
    offer: 'Somebody, or some small grabby thing, has been stealing the lanterns off my posts and dropping them all over the Glowcap Wood, north-east up the road. They still glow, so you can spot them between the mushrooms. Could you bring five back? Walk up to one and tap Pick up.',
    prog: 'Five lanterns, glowing gold between the big mushrooms. Watch out for whoever took them.',
    done: 'Oh, they are not even cracked! You have a gentle hand for someone carrying that much sword. Here, my spare charm. It is lucky. Mostly.',
    rw: { xp: 375, gold: 18, item: { n: "Lamplighter's Charm", k: 'c', r: 2, l: 2, cr: 3 } },
    area: { x: 48, z: -10, r: 20 } },
  { id: 'hides', name: 'Hides for the Long Winter', giver: 'ysolde', req: ['tusks'],
    obj: [{ t: 'loot', m: 'boar', item: 'Thick Boar Hide', n: 5, ch: 0.5, label: 'Thick boar hides' }],
    offer: 'The farmers say you have a way with boars. Good. Winter in the vale is long, and my camp needs hides for tents and boots. Thornback hides are thick enough to turn a thorn. Bring me five from Haybarrow Farm.',
    prog: 'Not every boar has a hide worth keeping. Keep at it, out at Haybarrow Farm east of the village.',
    done: 'Five good hides. These will keep my traps dry and my toes warm. Here, coin for your trouble, my thanks, and my old skinning knife. It is sharper than it looks.',
    rw: { xp: 425, gold: 18, item: { n: "Ysolde's Skinning Knife", k: 'w', r: 2, l: 2, d: 8 } },
    area: { x: 46, z: 61, r: 8 } },
  { id: 'sacks', name: 'Grubber Trouble', giver: 'tobbin', req: ['tusks'],
    obj: [{ t: 'kill', m: 'grubber', n: 6, label: 'Moss Grubbers defeated' },
          { t: 'loot', m: 'grubber', item: 'Stolen Grain Sack', n: 4, ch: 0.55, label: 'Stolen grain sacks recovered' }],
    offer: 'Moss grubbers. Little burrowing pests with big ears and bigger appetites. They dragged half the mill\'s grain into the Glowcap Wood. Thin them out and bring back four sacks. Do that, and I\'ll put a real edge in your hand.',
    prog: 'Grubbers live along the edge of the Glowcap Wood. They carry the sacks on their backs, the cheeky things.',
    done: 'Four sacks! The miller owes me a drink and you owe me nothing. This blade came out of my forge last week. Finest thing I\'ve made all year.',
    rw: { xp: 575, gold: 30, item: { n: "Tobbin's Tempered Blade", k: 'w', r: 2, l: 4, d: 9 } },
    area: { x: 42, z: -6, r: 18 } },
  { id: 'thieves', name: 'The Lantern Thieves', giver: 'pip', req: ['lanterns'],
    obj: [{ t: 'kill', m: 'grubber', n: 8, label: 'Lantern thieves caught' }],
    offer: 'I found little claw marks on every one of those lanterns. Grubbers! They love anything shiny. If they are not taught a lesson, my posts will be bare again by next week. Chase eight of them out of the Glowcap Wood, please.',
    prog: 'The grubbers dig their burrows around the edge of the Glowcap Wood. Look for the ones with soot on their paws.',
    done: 'Eight! My lanterns can sleep easy tonight. So can I. Take these, I saved up all my tips from the inn.',
    rw: { xp: 550, gold: 24 },
    area: { x: 42, z: -6, r: 18 } },
  { id: 'wolves', name: 'Howls at Dusk', giver: 'ysolde', req: ['lanterns'],
    obj: [{ t: 'kill', m: 'wolf', n: 7, label: 'Bramble Wolves hunted' }],
    offer: 'Bramble wolves have come down from the mountains to Howling Rise, the hills north-west of my camp. Thorns grow right out of their fur. They hunt in packs, so pull them one or two at a time. Seven should send the rest running.',
    prog: 'Howling Rise is north-west of here. Pull them one or two at a time and use your Mend when it gets hairy. Thorny, I mean.',
    done: 'Seven! The Rise is quiet for the first time in weeks. Take my old brigandine. It has turned more teeth than I can count.',
    rw: { xp: 775, gold: 34, item: { n: "Huntress's Brigandine", k: 'a', r: 3, l: 5, h: 52 } },
    area: { x: -52, z: -30, r: 16 } },
  { id: 'fangs', name: 'Fangs for the Forge', giver: 'tobbin', req: ['wolves'],
    obj: [{ t: 'loot', m: 'wolf', item: 'Bramble Wolf Fang', n: 6, ch: 0.5, label: 'Bramble wolf fangs' }],
    offer: 'Bramble wolf fangs are harder than half the iron I can buy. Set them into a mail shirt and nothing with teeth gets through. Bring me six from Howling Rise and the first shirt is yours.',
    prog: 'Six good fangs from Howling Rise. Cracked ones are no use to me.',
    done: 'Look at these! Hard as nails. I stayed up all night with them. Here, try it on. It rattles a bit, but it will hold.',
    rw: { xp: 725, gold: 30, item: { n: 'Fang-Studded Mail', k: 'a', r: 3, l: 6, h: 66 } },
    area: { x: -52, z: -30, r: 16 } },
  { id: 'thornmane', name: 'The Grey Thornmane', giver: 'ysolde', req: ['wolves'],
    obj: [{ t: 'kill', m: 'wolf', n: 10, label: 'Bramble Wolves hunted' },
          { t: 'loot', m: 'wolf', item: "Thornmane's Collar", n: 1, ch: 0.2, label: "Thornmane's thorn collar" }],
    offer: 'The pack is back on the Rise. They follow an old grey wolf with a ring of thorns around its neck. I call it Thornmane. Thin the pack again, ten this time, and bring me that collar so I know the old one is gone.',
    prog: 'Thornmane runs with the others on Howling Rise. Keep hunting the pack and it will show itself.',
    done: 'That is the collar. I have chased that wolf for three winters. You have my respect, Warden, and that is not something I give away.',
    rw: { xp: 900, gold: 38 },
    area: { x: -52, z: -30, r: 16 } },
  { id: 'beacon', name: 'The Cold Beacon', giver: 'maren', req: ['sacks', 'wolves'],
    obj: [{ t: 'use', what: 'beacon', n: 1, label: 'Beacon at the Old Watchtower lit' }],
    offer: 'Grubbers stealing lanterns, wolves on the Rise... something is stirring the whole vale. In the old days, the beacon at the watchtower north of here burned every night and kept the dark things away. Climb up the hill and light it again.',
    prog: 'Follow the road north from the crossroads, up the hill to the Old Watchtower. The beacon stands at its foot.',
    done: 'I saw it from my window. The whole vale did. And I saw something else in its light: the brambles in the hollow to the north-east are moving. We are not done yet, Warden.',
    rw: { xp: 875, gold: 40 },
    area: { x: 0, z: -68, r: 10 } },
  { id: 'stillwater', name: 'Still Waters', giver: 'maren', req: ['beacon'],
    obj: [{ t: 'kill', m: 'lurker', n: 7, label: 'Mire Lurkers slain' }],
    offer: 'The fishers on the lake are frightened, Warden. Mire lurkers have crawled out of the Sunkmire and are snapping at their boats. Drive seven of them back into the swamp, out west past the lake.',
    prog: 'The Sunkmire lies west, past the lake. The lurkers sit low in the water. Watch for their spit.',
    done: 'The boats were out at dawn today. Old Hessa sent you a fish. I kept the fish. Take this instead.',
    rw: { xp: 975, gold: 42 },
    area: { x: -80, z: 4, r: 15 } },
  { id: 'pearls', name: 'Trouble in the Mire', giver: 'ysolde', req: ['beacon'],
    obj: [{ t: 'kill', m: 'lurker', n: 5, label: 'Mire Lurkers slain' },
          { t: 'loot', m: 'lurker', item: 'Glowing Bog Pearl', n: 3, ch: 0.65, label: 'Glowing bog pearls' }],
    offer: 'Whatever is in the hollow, my traps tell me it is drinking from the Sunkmire, the swamp out west past the lake. The lurkers there have started swallowing glowing pearls of its sap. Bring me three, and thin the lurkers while you are at it. I need to know what we are facing.',
    prog: 'The Sunkmire is out west past the lake. The lurkers hide half-sunk in the water. Big mouths, short tempers.',
    done: 'Amber sap, hard as stone. Old Rootjaw. My grandmother told stories about him. I thought they were stories. Keep one of these pearls. It suits you better than me.',
    rw: { xp: 1125, gold: 48, item: { n: 'Bog Pearl Pendant', k: 'c', r: 3, l: 6, cr: 7, rg: 4 } },
    area: { x: -80, z: 4, r: 15 } },
  { id: 'heartsap', name: 'Heartsap for the Bellows', giver: 'tobbin', req: ['pearls'],
    obj: [{ t: 'kill', m: 'rootling', n: 5, label: 'Rootlings felled' },
          { t: 'loot', m: 'rootling', item: 'Amber Heartsap', n: 4, ch: 0.6, label: 'Amber heartsap' }],
    offer: 'Those rootlings near Bramble Hollow bleed amber sap. Burn it in the forge and it runs hotter than any coal. Bring me four lumps and I will make you something that bites back. Mind the big one sleeping behind them.',
    prog: 'Rootlings crowd the road into Bramble Hollow, north-east past the Glowcap Wood. Stay out of reach of the big one.',
    done: 'Feel that heat! I have never forged steel this fine. Take it. If anything can cut through old bark, it is this.',
    rw: { xp: 1150, gold: 46, item: { n: 'Heartsap Edge', k: 'w', r: 3, l: 7, d: 15 } },
    area: { x: 70, z: -70, r: 13 } },
  { id: 'hollowroad', name: 'Clearing the Hollow Road', giver: 'pip', req: ['pearls'],
    obj: [{ t: 'kill', m: 'rootling', n: 8, label: 'Rootlings uprooted' }],
    offer: 'My last lantern post stands at the mouth of Bramble Hollow, and rootlings have wrapped it in brambles. I can not light it with those things around. Could you uproot eight of them? Then the road is clear for you, too.',
    prog: 'Eight rootlings at the mouth of Bramble Hollow. They grow back, so do not dawdle.',
    done: 'The last post is lit! You can see the whole hollow from the road now. Here, take my best lantern charm. It has never let me down.',
    rw: { xp: 1125, gold: 40, item: { n: "Pip's Brightest Charm", k: 'c', r: 3, l: 7, cr: 6, rg: 5 } },
    area: { x: 70, z: -70, r: 13 } },
  { id: 'rootjaw', name: 'The Thing in Bramble Hollow', giver: 'maren', req: ['pearls', 'hollowroad'],
    obj: [{ t: 'kill', m: 'rootjaw', n: 1, label: 'Old Rootjaw defeated' }],
    offer: 'Old Rootjaw. A tree that learned to hunger, sleeping in Bramble Hollow since before the lanterns were lit. The beacon woke him, or perhaps he woke first and that is why the lights went out. Go north-east past the Glowcap Wood. Clear his little rootlings first, so they can\'t gang up on you. When he raises his roots to slam, step out of the red ring.',
    prog: 'Bramble Hollow lies past the Glowcap Wood, to the north-east. Deal with the rootlings before you wake him. When the edges of your sight glow red, move away from him.',
    done: 'You did it. The brambles are still, and Pip says every lantern on every post is burning again. Hollowmere will remember this, Warden. Take Rootbane. It was carved from his own heartwood.',
    rw: { xp: 1875, gold: 120, item: { n: 'Rootbane', k: 'w', r: 4, l: 8, d: 22 } },
    area: { x: 70, z: -72, r: 12 } },
  { id: 'aftermath', name: 'The Vale Breathes Again', giver: 'ysolde', req: ['rootjaw'],
    obj: [{ t: 'kill', m: 'lurker', n: 6, label: 'Mire Lurkers driven back' },
          { t: 'kill', m: 'rootling', n: 6, label: 'Rootling sprouts pulled' }],
    offer: 'Rootjaw is gone, but his roots run deep. New rootlings keep sprouting in the hollow, and the lurkers in the Sunkmire are still hungry for his sap. One last sweep, Warden. Six of each.',
    prog: 'Six rootlings in Bramble Hollow and six lurkers in the Sunkmire. Then you can rest.',
    done: 'The vale is quiet. Truly quiet. Take this bow-string charm I braided. Hunters only give these to hunters.',
    rw: { xp: 1500, gold: 80, item: { n: 'Braided Hunt Charm', k: 'c', r: 4, l: 8, cr: 9, rg: 6 } },
    area: { x: -80, z: 4, r: 15 } },
];

export const START_GEAR = {
  w: { n: 'Worn Shortsword', k: 'w', r: 1, l: 1, d: 3 },
  a: { n: "Warden's Tunic", k: 'a', r: 1, l: 1, h: 8 },
};

export const SHOP = [
  { n: 'Health Potion', k: 'p', price: 8 },
  { n: 'Iron Longsword', k: 'w', r: 1, l: 4, d: 7, price: 45 },
  { n: 'Studded Jerkin', k: 'a', r: 1, l: 4, h: 32, price: 40 },
];

export const LOOT_NAMES = {
  w: [['Rusty Shortsword', 'Woodcutter\'s Hatchet', 'Militia Blade'], ['Thornwood Cudgel', 'Hollowmere Saber', 'Ridgewatch Sword'], ['Glimmering Edge', 'Moonlit Falchion', 'Emberline Blade']],
  a: [['Patched Tunic', 'Quilted Vest', 'Padded Coat'], ['Boarhide Jerkin', 'Ringmail Shirt', 'Ranger\'s Coat'], ['Mossweave Coat', 'Lantern-Guard Mail', 'Starlit Hauberk']],
  c: [['Lucky Acorn', 'Copper Ring', 'River Stone'], ['Glowcap Amulet', 'Wolf-Tooth Necklace', 'Silver Thimble'], ['Wisp Lantern Locket', 'Heartwood Ring', 'Owl-Eye Brooch']],
};


// the wider land
AREAS.unshift(...AREAS2.filter(a => a.r < 25)); AREAS.push(...AREAS2.filter(a => a.r >= 25));
Object.assign(MOBS, MOBS2); SPAWNS.push(...SPAWNS2); NPCS.push(...NPCS2);
{ const LV = { tusks: 1, lanterns: 2, hides: 2, sacks: 3, thieves: 3, wolves: 4, fangs: 5, thornmane: 5, beacon: 5, stillwater: 6, pearls: 6, heartsap: 7, hollowroad: 7, rootjaw: 8, aftermath: 8 }; for (const q of QUESTS) q.lv = LV[q.id] || 1; }
QUESTS.push(...QUESTS2); SHOP.push(...SHOP2);
// the far north and Blackmire
AREAS.unshift(...AREAS3.filter(a => a.r < 25)); AREAS.push(...AREAS3.filter(a => a.r >= 25));
Object.assign(MOBS, MOBS3); SPAWNS.push(...SPAWNS3); NPCS.push(...NPCS3); QUESTS.push(...QUESTS3); SHOP.push(...SHOP3);
// Dec 22: the rat kobolds' caves under Rustbottom Quarry
AREAS.unshift(...AREAS4); Object.assign(MOBS, MOBS4); SPAWNS.push(...SPAWNS4); NPCS.push(...NPCS4); QUESTS.push(...QUESTS4);
// Dec 24: the Sunscar Desert, south through the Sunward Pass, levels 30 to 40 (the zone-wide name goes last, after Mossbrook Vale's)
AREAS.unshift(...AREAS5.filter(a => a.r < 100)); AREAS.push(...AREAS5.filter(a => a.r >= 100));
Object.assign(MOBS, MOBS5); SPAWNS.push(...SPAWNS5); NPCS.push(...NPCS5); QUESTS.push(...QUESTS5); SHOP.push(...SHOP5);
// Dec 24: the frost trolls' and vampires' caves under the snow mountains
AREAS.unshift(...AREAS6); Object.assign(MOBS, MOBS6); SPAWNS.push(...SPAWNS6); NPCS.push(...NPCS6); QUESTS.push(...QUESTS6);
NPCS.push(...NPCS9); // Dec 25: cart drivers in every main town
// Dec 24: eight dungeons with three bosses each
AREAS.unshift(...AREAS7); Object.assign(MOBS, MOBS7); SPAWNS.push(...SPAWNS7); QUESTS.push(...QUESTS7);
addStory({ AREAS, MOBS, SPAWNS, NPCS, QUESTS }); SPAWNS.push(...LOST6);
export const MAX_LVL = 40;
// past level 15 each level costs a little more, and creatures give more experience (see killMob)
export const xpNeed = L => L < 15 ? Math.round((100 + 120 * (L - 1) + 40 * (L - 1) * (L - 1)) * 1.6) : 15392 + 900 * (L - 15);

export const LANTERNS = [[38, -1], [52, 5], [61, -13], [45, -22], [29, -13], [57, -29], [67, -3], [36, -26]];
export const BEACON = { x: 0, z: -66 };
export const SHRINE = { x: 0, z: 50 };
// every outpost has a lantern shrine; you wake at the nearest one
export const SHRINES = [SHRINE, { x: 3, z: 110, name: 'Wayrest' }, { x: 108, z: 34, name: "Pike's Camp" }, { x: -105, z: 30, name: "Wenna's Hut" }, { x: 1.5, z: -111.5, name: 'Frostwatch' },
  { x: -6, z: -160, name: 'Northgate' }, { x: 101, z: -141, name: 'Kettlehearth' }, { x: 4, z: -262, name: 'Murkholm' }, { x: -106, z: -412, name: 'Reedwatch' }, { x: 122, z: -463, name: 'The Drowned Abbey' },
  { x: 60, z: 204, name: 'Pass Shrine' }, { x: 56, z: 262, name: 'Dunehold' }, { x: 3, z: 356, name: 'Palmwell' }, { x: 118, z: 390, name: 'Redcliff Post' }, { x: -98, z: 386, name: 'Ashcamp' }, { x: -50, z: 426, name: 'Temple Camp' },
  { x: 126, z: -154, name: 'Troll Hunters\' Camp' }, { x: -162, z: -153, name: 'Crypt Watch' }];

// ---------- heroes and talents (all original) ----------
// Heroes are who you play. What they fight with comes from the talents you pick.
export const HEROES = {
  bram: {
    name: 'Bram', look: 'warden', tag: 'Lantern warden',
    blurb: 'A broad-shouldered lantern warden from Hollowmere. Starts with a sword.',
    start: { w: { n: 'Worn Shortsword', k: 'w', r: 1, l: 1, d: 3 }, a: { n: "Warden's Tunic", k: 'a', r: 1, l: 1, h: 8 } }, lean: 'valor',
  },
  morrow: {
    name: 'Morrow', look: 'barrow', tag: 'Barrow wanderer',
    blurb: 'A pale wanderer who came back from the old barrows with glowing eyes. Starts with a bone staff.',
    start: { w: { n: 'Worn Shortsword', k: 'w', r: 1, l: 1, d: 3 }, a: { n: 'Threadbare Shroud', k: 'a', r: 1, l: 1, h: 8 } }, lean: 'grave',
  },
  wren: {
    name: 'Wren', look: 'scout', tag: 'Woodland scout',
    blurb: 'A quiet scout from the Thornwood who knows every trail in the vale. Starts with a bow.',
    start: { w: { n: 'Worn Shortsword', k: 'w', r: 1, l: 1, d: 3 }, a: { n: "Ranger's Tunic", k: 'a', r: 1, l: 1, h: 8 } }, lean: 'thorn',
  },
  corin: {
    name: 'Corin', look: 'paladin', tag: 'Lantern paladin',
    blurb: 'A lantern paladin of the old Dawn Order. Carries a sword and a burning lantern in place of a shield.',
    start: { w: { n: 'Worn Shortsword', k: 'w', r: 1, l: 1, d: 3 }, a: { n: "Pilgrim's Tabard", k: 'a', r: 1, l: 1, h: 8 } }, lean: 'ember',
  },
};
export const HERO_IDS = ['bram', 'morrow', 'wren', 'corin'];

// Each talent tree also sets how you fight once it's your biggest tree.
export const TREES = {
  valor: {
    name: 'Valor', path: 'Knight', color: '#ffd27a', weapon: 'Sword and shield',
    desc: 'Sword, axe or spear with a shield, up close. Tough, with heals and stuns.',
    range: 2.3, swing: 1.5, shot: null,
    wnames: null, rename: {},
  },
  grave: {
    name: 'Grave', path: 'Gravecaller', color: '#9fffb4', weapon: 'Bone staff, shadow bolts',
    desc: 'Undead summoner. Raise skeletons, curse and drain life from range.',
    range: 13, swing: 1.7, shot: 'bolt',
    wnames: [['Cracked Bone Wand', 'Ashwood Rod', "Gravedigger's Staff"], ['Barrow Staff', 'Hollow Skull Rod', 'Cryptwood Staff'], ['Wailing Scepter', 'Nightglass Staff', 'Soulbinder Rod']],
    rename: { "Tobbin's Tempered Blade": "Tobbin's Iron-Shod Staff", Rootbane: 'Rootbane Staff', 'Iron Longsword': 'Yew Spirit Staff', 'Worn Shortsword': 'Gnarled Bone Staff' },
  },
  thorn: {
    name: 'Thorn', path: 'Ranger', color: '#a8ff8a', weapon: 'Bow and arrows',
    desc: 'Bow and arrows from range. Pins creatures in place.',
    range: 15, swing: 1.4, shot: 'arrow',
    wnames: [['Bent Hunting Bow', 'Ashwood Shortbow', 'Snare-Line Bow'], ['Thornwood Longbow', 'Hollowmere Recurve', 'Ridgewatch Bow'], ['Glimmerstring Bow', 'Moonlit Longbow', 'Emberline Bow']],
    rename: { "Tobbin's Tempered Blade": "Tobbin's Steel-Tipped Bow", Rootbane: 'Rootbane Bow', 'Iron Longsword': 'Yew Longbow', 'Worn Shortsword': 'Bent Hunting Bow' },
  },
  ember: {
    name: 'Ember', path: 'Lantern Paladin', color: '#ff9a4a', weapon: 'Mace and lantern',
    desc: 'Mace or hammer in one hand, a burning lantern in the other. Fire that hits everything nearby, and strong heals.',
    range: 2.3, swing: 1.5, shot: null,
    wnames: null, rename: {},
  },
};
export const TREE_IDS = ['valor', 'grave', 'thorn', 'ember'];
// row 2 needs 2 points in the same tree, row 3 needs 4, and from then on row N needs N + 1
export const TAL_ROWS = 20;
export const TIER_NEED = Array.from({ length: TAL_ROWS + 1 }, (_, r) => r <= 1 ? 0 : r === 2 ? 2 : r + 1);
export const TALENTS = {
  cleave: { tree: 'valor', tier: 1, cd: 6, name: 'Cleave', desc: 'Hit every enemy in front of you.' },
  stout: { tree: 'valor', tier: 1, passive: true, name: 'Stout Heart', desc: 'You have 15% more health.' },
  bash: { tree: 'valor', tier: 1, cd: 8, name: 'Shield Bash', desc: 'Slam your target with your shield and stun it for 2 seconds.' },
  resolve: { tree: 'valor', tier: 1, passive: true, name: 'Iron Will', desc: 'During a fight you heal half a percent of your health every second.' },
  dash: { tree: 'valor', tier: 2, cd: 10, name: 'Dash', desc: 'Leap to your target and strike.' },
  mend: { tree: 'valor', tier: 2, cd: 18, name: 'Mend', desc: 'Heal a third of your health.' },
  riposte: { tree: 'valor', tier: 2, passive: true, name: 'Riposte', desc: 'When an enemy hits you up close, you have a 25% chance to strike right back.' },
  focus: { tree: 'valor', tier: 2, passive: true, name: 'Battle Focus', desc: 'You land 10% more critical hits.' },
  flash: { tree: 'valor', tier: 3, cd: 22, name: 'Lantern Flash', desc: 'A burst of light that hurts and stuns nearby enemies.' },
  bulwark: { tree: 'valor', tier: 3, passive: true, name: 'Bulwark', desc: 'You take 15% less damage.' },
  whirl: { tree: 'valor', tier: 3, cd: 14, name: 'Whirlwind', desc: 'Spin your blade and hit everything around you twice.' },
  tonic: { tree: 'valor', tier: 3, passive: true, name: 'Field Medic', desc: 'Health potions heal you twice as much.' },
  raise: { tree: 'grave', tier: 1, cd: 10, name: 'Raise Bonewalker', desc: 'Raise a skeleton that fights for you and draws enemies to it. Up to two at a time.' },
  curse: { tree: 'grave', tier: 1, cd: 8, name: 'Withering Curse', desc: 'Rot your target, hurting it over 8 seconds.' },
  shadow: { tree: 'grave', tier: 1, passive: true, name: 'Shadow Touch', desc: 'Your basic attacks hit 20% harder.' },
  rot: { tree: 'grave', tier: 1, passive: true, name: 'Deep Rot', desc: 'Withering Curse and other effects that hurt over time do 50% more damage.' },
  drain: { tree: 'grave', tier: 2, cd: 16, name: 'Soul Drain', desc: 'Tear life from your target and heal yourself with it.' },
  legion: { tree: 'grave', tier: 2, passive: true, name: 'Bone Legion', desc: 'Raise up to three skeletons, and they hit 30% harder.' },
  bonearmor: { tree: 'grave', tier: 2, cd: 24, name: 'Bone Armor', desc: 'Wrap yourself in bone and take half damage for 6 seconds.' },
  sturdy: { tree: 'grave', tier: 2, passive: true, name: 'Sturdy Bones', desc: 'Your skeletons have twice as much health.' },
  wail: { tree: 'grave', tier: 3, cd: 22, name: 'Dread Wail', desc: 'A howl from the grave that hurts nearby enemies, freezes them with fear and mends your skeletons.' },
  hunger: { tree: 'grave', tier: 3, passive: true, name: 'Grave Hunger', desc: 'Heal 8% of your health whenever a creature you fight dies.' },
  boneburst: { tree: 'grave', tier: 3, cd: 18, name: 'Bone Burst', desc: 'Grave fire bursts from you and each of your skeletons, hurting every enemy close by.' },
  undying: { tree: 'grave', tier: 3, passive: true, name: 'Undying', desc: 'Once every 2 minutes, a blow that would kill you leaves you at 30% health instead.' },
  pierce: { tree: 'thorn', tier: 1, cd: 6, name: 'Piercing Shot', desc: 'A heavy arrow that hits hard, from up to 15 steps away.' },
  keen: { tree: 'thorn', tier: 1, passive: true, name: 'Keen Eye', desc: 'All your attacks hit 10% harder.' },
  snare: { tree: 'thorn', tier: 1, cd: 9, name: 'Snare Shot', desc: 'An arrow that pins your target in place for 3 seconds.' },
  longdraw: { tree: 'thorn', tier: 1, passive: true, name: 'Long Draw', desc: 'Your bow, staff and spells reach 3 steps farther.' },
  volley: { tree: 'thorn', tier: 2, cd: 10, name: 'Volley', desc: 'Rain arrows on your target and everything around it.' },
  salve: { tree: 'thorn', tier: 2, cd: 18, name: 'Herbal Salve', desc: 'Heal a third of your health.' },
  quick: { tree: 'thorn', tier: 2, passive: true, name: 'Quickdraw', desc: 'You attack 15% faster.' },
  evade: { tree: 'thorn', tier: 2, passive: true, name: 'Evasion', desc: 'You dodge 12% of attacks completely.' },
  tangle: { tree: 'thorn', tier: 3, cd: 20, name: 'Tanglevine', desc: 'Vines hold every nearby enemy in place while you spring back out of reach.' },
  fleet: { tree: 'thorn', tier: 3, passive: true, name: 'Fleetfoot', desc: 'You walk and run 15% faster.' },
  wildfire: { tree: 'thorn', tier: 3, cd: 14, name: 'Wildfire Arrow', desc: 'A blazing arrow that hits hard and sets your target burning for 6 seconds.' },
  trailwise: { tree: 'thorn', tier: 3, passive: true, name: 'Trailwise', desc: 'Out of a fight you heal three times faster.' },
};
Object.assign(TALENTS, TAL2);
export { EVOLVE, EVO_IDS, EVO_EVERY };
// old saves from the class version
export const OLD_CLS = { knight: 'bram', gravecaller: 'morrow', ranger: 'wren' };

// lay everything out at its real size: the south is stretched to three times the area and the towns are widened (see warp.js)
{
  const seen = new Set(), put = o => { if (!seen.has(o)) { seen.add(o); warpObj(o); } };
  // Dec 19: the south and the snow are far bigger now, so every roaming pack there is two and a half times the size (bosses and Blackmire as they were)
  // Dec 20: three times that again in the south (design z past -86), so its land is full
  for (const sp of SPAWNS) if (sp.r > 0 && sp.x < 1500 && sp.z > -238 && !(MOBS[sp.m] && MOBS[sp.m].boss)) sp.n = Math.round(sp.n * (sp.z > -86 ? 7.5 : 2.5));
  const walk = o => { if (!o || typeof o !== 'object' || seen.has(o)) return; if (Array.isArray(o)) { o.forEach(walk); return; } if (typeof o.x === 'number' && typeof o.z === 'number') put(o); for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v); };
  for (const a of AREAS) put(a); for (const sp of SPAWNS) put(sp); for (const n of NPCS) put(n);
  for (const q of QUESTS) { walk(q.area); walk(q.obj); for (const nd of q.nodes || []) { if (nd.x > 1500) { seen.add(nd); continue; } const south = S(nd.x, nd.z) > 1.5; if (!seen.has(nd)) { put(nd); nd.r = +(nd.r * (south ? 1.15 : 1.4)).toFixed(2); } } }
  for (const s of SHRINES) put(s); put(BEACON);
  for (const l of LANTERNS) { const [x, z] = W(l[0], l[1]); l[0] = +x.toFixed(2); l[1] = +z.toFixed(2); }
}
applyDoc(QUESTS); // Jan 1: last, so that the doc's words win (doc-text.js)
