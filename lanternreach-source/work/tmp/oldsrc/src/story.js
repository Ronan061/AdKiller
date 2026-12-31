import { LIVES } from './lives.js';
import { TALES } from './tales-data.js';
import { U as WU } from './warp.js';
// Lanternreach: the story. Every word of the Shadow, the split Order of Night Lanterns, and the six chapters lives here.
// Nothing in this file is code you need to understand to change the writing: edit the text between the quotes and rebuild.
// If a line needs an apostrophe inside single quotes, write \' or use “ ” style quotes. \n starts a new paragraph.
// How the game uses all this is in storyplay.js.

// ============================================================================================================
// 1. WHO'S WHO: the new people
// ============================================================================================================
// stops: where they stand as the story moves. The last stop whose "after" quest is finished is the one used.
//   now: move them even if you are watching (otherwise they wait until you have gone) ·
//   near: stand next to another villager (dx, dz steps away) · at: a spot in the vale (design map units) · cave: a spot in the Unlit Hall · hidden: not in the world yet
const ALDRETH = { id: 'aldreth', name: 'Aldreth Venn', title: 'Marshal of the Dawnward', x: 6, z: -61, ry: 2.6,
  look: { tunic: 0xe8dcc0, legs: 0x5a4a3a, skin: 0xd9a77e, hair: 0xb8b0a8, hairStyle: 'braid', plate: 0xc8a86a, cape: 0xb8862a, robe: true, handLantern: true, flameC: 0xffc24a, lanternC: 0xe8c060 },
  hello: 'Shutters open, Warden. All of them. That is the only rule I have never regretted.',
  stops: [
    { hidden: true },
    { after: 'beacon', at: [6, -61], ry: 2.6 },
    { after: 'nl_stays', near: 'hedda', dx: 7, dz: -3, ry: -1.2 },
    { after: 'nl_panes', near: 'ilse', dx: 2, dz: 7, ry: 2.6 },
    { after: 'nl_captain', near: 'ostrava', dx: -6, dz: 5, ry: 1.6 },
    { after: 'nl_confess', near: 'orvel', dx: 6, dz: 4, ry: -1.4 },
    { after: 'nl_dawn', near: 'halim', dx: -6, dz: 4, ry: 1.4 },
    { after: 'nl_mirrors', near: 'tamsa', dx: 6, dz: 4, ry: -1.4 },
    { after: 'nl_noon', near: 'maren', dx: 7, dz: 3, ry: -1.2 },
    { after: 'nl_door', cave: [5, 3], ry: -1.8 },
    { ready: 'nl_shadow', cave: [9, 232], ry: -0.6, now: true },
    { after: 'nl_end', near: 'maren', dx: 7, dz: 3, ry: -1.2, now: true },
  ] };
const VESPER = { id: 'vesper', name: 'Vesper Venn', title: 'Voice of the Duskward', x: -27, z: 49, ry: 1.4,
  look: { tunic: 0x3a3454, legs: 0x24202e, skin: 0xd9a77e, hair: 0x8a8490, hairStyle: 'long', beard: 'short', cape: 0x2a2440, robe: true, handLantern: true, flameC: 0x9a8aff, lanternC: 0x4a4660 },
  hello: 'Forgive the poor light. I keep one shutter closed. It is only polite.',
  stops: [
    { at: [-27, 49], ry: 1.4 },
    { after: 'nl_stays', near: 'hedda', dx: -7, dz: 5, ry: 1.2 },
    { after: 'nl_panes', near: 'ylva', dx: 6, dz: 4, ry: -1.4 },
    { after: 'nl_confess', near: 'orvel', dx: -6, dz: 5, ry: 1.4 },
    { after: 'nl_noon', near: 'maren', dx: -7, dz: 4, ry: 1.2 },
    { after: 'nl_door', cave: [-5, 3], ry: 1.8 },
    { ready: 'nl_shadow', cave: [-9, 232], ry: 0.6, now: true },
    { after: 'nl_end', near: 'maren', dx: -7, dz: 4, ry: 1.2, now: true },
  ] };
const OSANNE = { id: 'osanne', name: 'Osanne Wick', title: 'Who Lit the First Lantern', x: 0, z: 0, ry: Math.PI, place: 'cave',
  look: { tunic: 0xd8e4f0, legs: 0xc0ccd8, skin: 0xe8eef4, hair: 0xf4f8fc, hairStyle: 'long', robe: true, thin: true, eyeGlow: 0xffe9b0 },
  hello: 'Is it late? It has felt late for such a long time.',
  stops: [{ hidden: true }, { ready: 'nl_shadow', cave: [0, 252], ry: Math.PI, now: true }, { after: 'nl_end', hidden: true }] };
// Sable is the hard edge of the Duskward. She turns up ahead of you in zone after zone, until the last hall, where you have to fight her.
const SABLE = { id: 'sable', name: 'Sable Marrin', title: 'Hand of the Duskward', x: 0, z: 0, ry: 0,
  look: { tunic: 0x2a2234, legs: 0x1a1622, skin: 0x9a6a4a, hair: 0x14121a, hairStyle: 'braid', cape: 0x4a2a5a, plate: 0x3a3448, handLantern: true, flameC: 0x6a4aff, lanternC: 0x2a2634 },
  hello: 'The Shadow has no hands, Warden. That is what mine are for.',
  stops: [
    { hidden: true },
    { after: 'nl_ninth', near: 'pike', dx: -8, dz: 6, ry: 1.8 },
    { after: 'nl_panes', near: 'aldous', dx: 6, dz: 5, ry: -1.6 },
    { after: 'nl_linnet', near: 'hesk', dx: 7, dz: 5, ry: -1.6 },
    { after: 'nl_captain', near: 'ysmay', dx: -7, dz: 5, ry: 1.6 },
    { after: 'nl_confess', near: 'maudrey', dx: -6, dz: 4, ry: 1.6 },
    { after: 'nl_dawn', near: 'saffa', dx: 7, dz: 6, ry: -1.6 },
    { after: 'nl_awake', near: 'nadira', dx: 7, dz: 6, ry: -1.6 },
    { after: 'nl_mirrors', near: 'osric', dx: -7, dz: 5, ry: 1.6 },
    { after: 'nl_noon', hidden: true },
  ] };
// one of the Duskward lives and argues in every part of the land. near / dx / dz: who they stand by, and how many steps away
const dusk = (id, name, title, near, dx, dz, ry, skin, hair, hello, extra) => ({ id, name, title, x: 0, z: 0, ry, hello, stops: [{ near, dx, dz, ry }], voice: true,
  look: Object.assign({ tunic: 0x4a4460, legs: 0x2a2634, skin, hair, robe: true, handLantern: true, flameC: 0x9a8aff, lanternC: 0x4a4660 }, extra || {}) });
export const VOICES = [
  dusk('merle', 'Merle Tansy', 'Duskward Stargazer', 'corwin', 6, 6, -1.4, 0xe8b890, 0x6a4a2a, 'Lamps, lamps, lamps. I counted four thousand stars from this hill as a girl. Last night I got to sixty. You people are painting over the sky.', { hat: 'hood', hatc: 0x3a3454 }),
  dusk('dob', 'Dob Harrow', 'Duskward Tunneller', 'lise', 5, 7, -1.8, 0xb8805a, 0x2a1a10, 'Forty years under the ground, me. The dark never dropped a rock on my head. A fellow with a lamp did, twice.', { big: true, beard: true, robe: false }),
  dusk('sedge', 'Sedge', 'Duskward Wisp-Minder', 'wenna', 7, 6, -1.4, 0xd8b090, 0x4a5a3a, 'The wisps have names, you know. I gave them the names. So do be careful what you go swinging at.', { hat: 'hood', hatc: 0x3a4a3a, thin: true }),
  dusk('torvin', 'Torvin Hush', 'Duskward Winterer', 'greta', -7, 6, 1.4, 0xf0c8a0, 0xd8d8e0, 'Sleep is made out of dark. So is spring. You go about up here lighting fires and waking everything, and then you wonder why it bites.', { beard: 'long', hat: 'hood', hatc: 0x4a4860 }),
  dusk('una', 'Una Softstep', 'Duskward Midwife', 'garrow', 6, 6, -1.4, 0xd9a77e, 0x3a2a1a, 'I have brought three hundred babies into this village, and every one of them came out of the dark and yelled at the lamp. I draw my own conclusions.', { apron: 0xb8b0c8 }),
  dusk('wynn', 'Wynn Ash', 'Duskward Deserter', 'runa', 6, -5, -1.4, 0xe8b890, 0x7a3a1a, 'I put out the watch fire. Me. Ostrava lets me stand here because she cannot decide whether to hang me or ask me why. You could ask me why.', { robe: false, plate: 0x5a5868 }),
  dusk('nettie', 'Nettie Gloam', 'Duskward Eelwife', 'cobb', -6, 6, 1.4, 0xc98e66, 0x5a5a5a, 'Every eel in this town runs on a black night. Every single one. Light the whole mire, Warden, and then come round and tell me what is for supper.', { apron: 0x5a6a6a }),
  dusk('morwen', 'Sister Morwen', 'Duskward of the Old Abbey', 'iska', 6, 6, -1.4, 0xd0a080, 0xc8c8d0, 'My order kept half of that abbey. We are not a cult, and we are not a sickness. We have a library. It is damp, but we have one.', { hat: 'hood', hatc: 0x3a3454, staff: true, handLantern: false }),
  dusk('kasim', 'Kasim Half-Moon', 'Duskward Shade-Seller', 'oren', 7, 6, -1.4, 0xb07850, 0x1a1a1a, 'Shade! Fresh shade! By the hour, by the yard! You laugh, friend, but you have been standing in mine since you got here.', { hat: 'hood', hatc: 0x5a4a7a, beard: 'short' }),
  dusk('ibbi', 'Ibbi Nightwell', 'Duskward Date-Grower', 'yusel', -7, 6, 1.4, 0x9a6a48, 0x2a1a1a, 'A date palm needs one cold black night to set fruit. One! I have not had one in three years. You bring me a lantern, I bring you an empty basket.', { hair: 0x2a1a1a, hairStyle: 'top' }),
  dusk('tallis', 'Rook Tallis', 'Duskward Pit-Singer', 'vey', -6, 6, 1.4, 0xb8805a, 0x4a2a1a, 'We sing in the pit when the lamps are out. You would be surprised how well you can hear a man when you are not busy looking at him.', { robe: false, big: true }),
  dusk('selim', 'Selim of the Blindfold', 'Duskward, Once of the Sun', 'lin', 7, 6, -1.4, 0xa87850, 0x8a8a8a, 'I looked into their mirror for a year, and it took my eyes. The Duskward sat with me. They did not say anything. They just turned down the lamp.', { hat: 'hood', hatc: 0x2a2634 }),
  dusk('grette', 'Grette Lowlamp', 'Duskward Cave-Warden', 'bjarn', 6, 6, -1.4, 0xe8b890, 0xa8a8b0, 'There are fish in that hollow with no eyes, and they are perfectly happy. Think about that before you go in swinging a torch.', { hat: 'hood', hatc: 0x4a4860 }),
];
// Alder Quenn, who puts the lanterns out and says thank you. One person, three places (Unreal's people.json): in the cell at Northgate, before the temple, and home at last
const QUENN = { tunic: 0x6a6e78, legs: 0x3a3d45, skin: 0xe4c0a0, hair: 0xa8a8b0, robe: true, thin: true, gloves: 0x8c9099 };
const QUENN_GATE = { id: 'quenn_gate', name: 'Alder Quenn', title: 'A Very Polite Prisoner', x: 0, z: 0, ry: 3.6, look: QUENN, late: true,
  hello: 'Do mind the step, it is icy. I have asked them for some sand.',
  stops: [{ hidden: true }, { after: 'o_fires', at: WU(47.5, 49.5), ry: 3.6 }, { after: 'np_6', hidden: true }] };
const QUENN_TEMPLE = { id: 'quenn', name: 'Alder Quenn', title: 'The Last Lampwright', x: 0, z: 0, ry: 0.4, look: QUENN, late: true,
  hello: 'Good evening. I brought an umbrella. It has not rained here for nine hundred years, but one likes to be ready.',
  stops: [{ hidden: true }, { after: 'an_5', at: WU(-260.5, 3309.5), ry: 0.4 }, { after: 'ls_6', hidden: true }] };
const QUENN_HOME = { id: 'quenn_home', name: 'Alder Quenn', title: 'Lamplighter\'s Apprentice', x: 0, z: 0, ry: 0.8, look: QUENN, late: true,
  hello: 'I have the evening round tonight. Pip says that if I do well, I may have a badge.',
  stops: [{ hidden: true }, { after: 'ls_6', at: WU(-19.5, 1213.5), ry: 0.8 }] };
export const STORY_NPCS = [ALDRETH, VESPER, OSANNE, SABLE, ...VOICES, QUENN_GATE, QUENN_TEMPLE, QUENN_HOME];

// ============================================================================================================
// 2. THE SIX CHAPTERS: names, and the recap shown at the top of the quest log
// ============================================================================================================
// A chapter begins when its "from" quest is taken or finished.
export const CHAPTERS = [
  { n: 1, name: 'The Pinched Wicks', from: 'tusks', sub: 'Mossbrook Vale',
    recap: 'The lanterns of Mossbrook Vale are going out. Grubbers carried some of them off, but someone else put the flames out first, with two fingers, gently. There is an old order behind the lanterns, and it is not of one mind.' },
  { n: 2, name: 'Half and Half', from: 'nl_table', sub: 'The south roads',
    recap: 'The Order of Night Lanterns broke in two a hundred years ago. The Dawnward say the light is there to drive the dark back. The Duskward say the light is what gives the dark its shape, and that they owe it their help. Aldreth Venn leads the Dawnward, and you have sworn to stand with them. Her brother Vesper speaks for the Duskward, and his people are on every road you take, putting out what you light. The thing they are arguing about has begun to talk.' },
  { n: 3, name: 'Cold Is What Is Left', from: 'nl_vow', sub: 'The Snowy North',
    recap: 'In the north the Shadow leans on anything cold, hungry or lonely enough to lean back, and the Duskward go ahead of it with their snuffers, saying please. Aldreth lost her daughter Linnet on a dark road up here. The road was dark because Vesper had put its lantern out.' },
  { n: 4, name: 'The House That Sank', from: 'nl_half', sub: 'Blackmire',
    recap: 'The Drowned Abbey was the Order\'s mother house. It sank on the Night of Two Vows, when both halves put their hands on the same lantern and neither would let go. Abbot Orvel was there. He blames everybody, himself first.' },
  { n: 5, name: 'The Long Noon', from: 'nl_awake', sub: 'The Sunscar Desert',
    recap: 'The desert is what happened the last time somebody tried to do away with the night. Aldreth means to try again. She calls it the Long Noon: every flame in the land carried to one lantern, and burned so bright that nothing casts a shadow.' },
  { n: 6, name: 'The First Lantern', from: 'nl_dark', sub: 'Under the Old Watchtower',
    recap: 'The Duskward put out the lanterns. The Dawnward, your own side, gathered up what was left and carried it to one place. Between them they did everything the Shadow ever wanted, and all it had to do was tell each of them they were right.' },
];
// the last line of the recap once it is over
export const ENDINGS = {
  nl_end: 'You threw five sides of the First Lantern open and drove the Shadow off the roads. The sixth side is tin, and it always was, so there is one place left for it to stand, and everyone knows where to look. The Dawnward keep the lights. The Duskward still think you are wrong, and they still say so, loudly, in every town in the land.',
};

// ============================================================================================================
// 3. THE STORY'S OWN QUESTS
// ============================================================================================================
// area and node spots use the same design map units as the other content files; cave spots are steps inside the Unlit Hall.
const A = (x, z, r) => ({ x, z, r });
const N = (what, kind, act, x, z, r, n, once) => ({ what, kind, act, x, z, r, n, once: !!once });
const K = (m, n, label) => ({ t: 'kill', m, n, label }), C = (what, n, label) => ({ t: 'collect', what, n, label }), U = (what, n, label) => ({ t: 'use', what, n, label });
const need = lv => lv < 15 ? 0 : 15392 + 900 * (lv - 15);
function Q(id, name, giver, req, lv, obj, area, offer, prog, done, x = {}) {
  const q = { id, name, giver, req, lv, obj, area, offer, prog, done, story: true, rw: { xp: lv < 15 ? Math.round((lv * 35 + 80) * 1.25) : Math.round(need(lv) * 0.07), gold: Math.round(lv * 4 + 10) } };
  if (x.item) q.rw.item = x.item; for (const k of ['to', 'nodes', 'whisper']) if (x[k]) q[k] = x[k];
  return q;
}
// a story quest that is only "go and speak to someone"
const D = (id, name, giver, to, req, lv, offer, done, x = {}) => Q(id, name, giver, req, lv, [], { near: to, r: 14 }, offer, '', done, Object.assign({ to }, x));

// a quest against the Duskward in one zone: drive off six of them, and light three lanterns again (the game puts out three times as many posts in the south)
const DK = (id, name, giver, req, lv, mob, [x, z, r = 9], offer, prog, done) => Q(id, name, giver, req, lv, [K(mob, 6, 'Duskward driven off'), U(id + '_l', 3, 'Lanterns lit again')], A(x, z, r), offer, prog, done, { nodes: [N(id + '_l', 'post', 'Light it again', x, z, r, z > -86 ? 3 : 6, true)] });

export const CAVE_OX = 3000, CAVE_OZ = 7400; // where the Unlit Hall is laid out, past the last dungeon
const CV = (x, z, r) => ({ x: CAVE_OX + x, z: CAVE_OZ + z, r });
const cvN = (what, kind, act, x, z, r, n) => ({ what, kind, act, x: CAVE_OX + x, z: CAVE_OZ + z, r, n, once: true });
export const DOOR_AT = [16, -57]; // the stair under the Old Watchtower (design units)

export const STORY_QUESTS = [
  // ---------------- Chapter 1: The Pinched Wicks (Mossbrook Vale) ----------------
  Q('nl_wicks', 'Pinched, Not Blown', 'pip', ['thieves'], 3, [U('coldpost', 3, 'Cold lanterns looked at')], A(16, 8, 20),
    'Can I show you something odd? The grubbers took my lanterns. Fine. Grubbers are grubbers. But look at this wick. It is flat at the top, see?\nWind bends a wick. Rain drowns it. This one was pinched. Somebody licked two fingers and put it out, nice and tidy, before any grubber got near. Go and look at three more for me. Tell me I am imagining it.',
    'Cold lantern posts stand by the roads north of the village. Look at three of the wicks.',
    'All three? Pinched?\nMy gran taught me that pinch. She said it was how you put a lantern to bed, and that only the Order ever did it. The Order of Night Lanterns. I thought they were a bedtime story. We all did.',
    { nodes: [N('coldpost', 'post', 'Look closer', 16, 8, 20, 3, true)] }),
  D('nl_stranger', 'The Man with One Shutter', 'pip', 'vesper', ['nl_wicks'], 4,
    'There is a man camped on the lake road, just west of the village. He is very polite. He bought a candle from me and thanked the candle.\nHe carries a lantern with one of its shutters closed. I asked if it was stuck, and he said no, it was manners. Would you go and talk to him? I would, but I am a coward.',
    'Yes. I put them out. Four in the wood, three on the road, and the one by the mill that squeaks. I said sorry to each of them.\nPlease take your hand off your weapon. I am Vesper Venn, of the Duskward. We are half of the Order of Night Lanterns, the half nobody writes songs about. Sit down, and I will tell you why a man would do such a thing.'),
  Q('nl_ask', 'Sit in the Dark', 'vesper', ['nl_stranger'], 4, [U('darkspot', 1, 'Sat a while without your lantern')], A(26, -20, 5),
    'Here is what they never tell lamplighters. Before the first lantern there was only the dark, and the dark did not know it was there. Then somebody struck a light, and behind everything the light touched, there it was. An edge. A shape. A someone.\nWe did that to it. I think we owe it some kindness. Do not take my word. There is a flat stone at the west edge of the Glowcap Wood. Sit, cover your lantern, and listen.',
    'The flat stone is at the west edge of the Glowcap Wood, north-east of the village. Sit there with your lantern covered.',
    'You are very pale. It spoke to you, then.\nIt told me the same, near enough, when I was nine years old. I was afraid of the dark, and it turned out the dark was afraid too. I have been trying to help it ever since. My sister thinks that makes me a fool or a traitor. She has not settled on which.',
    { nodes: [N('darkspot', 'stones', 'Sit in the dark', 26, -20, 0.5, 1, true)], whisper: 'first' }),
  D('nl_marshal', 'A Rider at the Beacon', 'maren', 'aldreth', ['beacon', 'nl_ask'], 5,
    'Somebody saw our beacon, Warden. A rider came down the north road before dawn, straight to the watchtower, in a gold cloak, with a lantern so bright the geese woke up. She has not come down to the village. She asked who lit it.\nI said you did. She said, "Good. Send them up."',
    'So you are the one who lit it. Forty years I have watched this hill for a light.\nAldreth Venn, Lantern-Marshal of the Dawnward. We keep the roads. We light what is dark, and we stand next to it until morning. And before you ask, yes, the soft-spoken man by the lake is my brother. Whatever he told you, he believes it. That is what makes him dangerous.'),
  Q('nl_roll', 'The Dawnward Vow', 'aldreth', ['nl_marshal'], 6, [C('rollpage', 4, 'Pages of the old roll found')], A(0, -72, 12),
    'This tower was an Order house once. There was a roll here, a book with every keeper\'s name, and the wind has had it for a hundred years. Find me what pages you can.\nVesper will have told you the dark is sad. I dare say it is. So is a wolf in winter. I do not leave the gate open for it.',
    'The pages have blown about the foot of the Old Watchtower. They are pale, so look in the grass.',
    'Look. Every name, and by every name two marks: a sun and a moon. We all swore both, once. To light the lantern, and to mind what it casts.\nThen came the Night of Two Vows, and it was one or the other. I will not have a stranger fight my war for me, so I am asking you properly. Say it after me: I will light what is dark, and stand beside it until morning.\n...\nThere. You are Dawnward now, Warden. It is mostly walking.\nThere is a stair under this tower, with a cold iron door. Leave it be. Our mother told us it was the root cellar. Our mother was a poor liar.',
    { nodes: [N('rollpage', 'relic', 'Pick up', 0, -72, 12, 6)], item: { n: 'Dawnward Sun Pin', k: 'c', r: 3, l: 7, cr: 6, rg: 5 } }),
  Q('nl_stays', 'The Shadow That Stayed', 'maren', ['rootjaw', 'nl_roll'], 8, [U('stayed', 1, 'The shadow in the hollow looked at')], A(61, -58, 6),
    'I do not know how to say this without sounding old. Ysolde walked up to the hollow this morning to see the thing with her own eyes. Rootjaw is dead. He is firewood.\nBut his shadow is still there. Standing up. She said it turned its head. Go and look, Warden, before someone\'s child does.',
    'The shadow stands at the mouth of Bramble Hollow, north-east past the Glowcap Wood.',
    'It knew your trade, and it was sorry for the trouble. That is worse than if it had roared.\nMy grandmother had no fancy name for it. She called it the Shadow, and she kept a lamp in the window every night of her life. Not to keep it out, she said. So she would always know where it was.\nIf this is waking everywhere, one village cannot hold it. You will have to go and see.',
    { nodes: [N('stayed', 'stones', 'Look at the shadow', 61, -58, 0.5, 1, true)], whisper: 'stays' }),

  // ---------------- Chapter 2: Half and Half (the downs, the quarry, the fen) ----------------
  D('nl_table', 'Two Lanterns, One Table', 'hedda', 'corwin', ['nl_stays', 'roadsouth'], 8,
    'I had two guests last night who would not share a table. A woman in gold and a man in grey, both with lanterns. She wanted every lamp in the room lit. He wanted one of them out. I told them this was an inn and not a debating hall, and they both apologised to me and neither one to the other.\nThey are brother and sister. You can hear it in how they don\'t speak. Corwin knows about that Order. Ask him. Gently.',
    'My Ada was one of them. Duskward. She kept one shutter closed so she could see the stars. I left mine wide open so I could see her.\nThirty years we argued about it. I would give this whole flock for one more go. When you hear those two shouting about light and dark, remember it can also be done over supper.'),
  Q('nl_ninth', 'The Ninth Stone', 'corwin', ['nl_table', 'ninefold'], 9, [U('ninthstone', 1, 'The ninth stone touched')], A(44, 152, 10),
    'You woke three of the Ninefold Stones for Hedda. There is a thing Ada told me about them. The Order raised those stones when it was still whole. Eight of them were cut to hold a light.\nThe ninth was cut to hold nothing. She used to put her hand on it and say good evening. I never had the nerve. Would you?',
    'The ninth stone stands with the others at the Ninefold Stones, east of the downs. It has no mark on it.',
    'It said good evening back?\nHm. She never told me that part. I expect she thought I would worry. I would have.',
    { nodes: [N('ninthstone', 'rune', 'Say good evening', 44, 146, 0.5, 1, true)], whisper: 'ninth' }),
  Q('nl_panes', 'Lanterns Under the Water', 'wenna', ['nl_ninth', 'wisps'], 13, [C('sunklamp', 4, 'Sunken lanterns raised')], A(-134, 14, 14),
    'Nobody asks why there are so many wisps out here. I will tell you, since you are standing on my rug. The Order used to light the fen. When it broke in half, one lot said keep them burning, and the other lot said let the fen sleep, and while they were shouting, the boats stopped coming. Nobody lit them and nobody put them out properly. They just sank, still wanting to be lanterns.\nFetch me four. I want to show you how they were made.',
    'The old lanterns lie half in the mud around the Drowned Fen, west of the hut.',
    'Now look. Five panes of glass and one of solid tin. Every single one, from three hundred years back. The tin side is not a mend. It is how the first lantern was made. You turned that side to the wall, or to your bed, or to whatever wanted a bit of dark.\nSo they are both right and both daft. Do not tell them I said so. Well, tell them the second half.',
    { nodes: [N('sunklamp', 'lamp', 'Pull free', -134, 14, 14, 6)], item: { n: 'Six-Sided Lantern Charm', k: 'c', r: 3, l: 13, cr: 11, rg: 8 } }),

  // ---------------- Chapter 3: Cold Is What Is Left (the snow) ----------------
  D('nl_vow', 'What Ilse Swore', 'ilse', 'aldreth', ['nl_panes', 'braziers'], 16,
    'You lit the braziers like somebody who means the vow. I took it myself, at seventeen. Dawnward, like you. "I will light what is dark and stand beside it until morning." It is a good vow for a healer. Nobody has ever died better for want of a lamp.\nThe Marshal is here, by the fire. She rode in at dusk and has not taken off her cloak. She only sits like that in this town. Talk to her. She will not talk to me.',
    'Ilse worries. It is her best quality and her worst.\nI had a daughter. Linnet. Nineteen, clever, never once on time. Eleven winters ago she took the Kettle road east in the snow. There is a lantern at every bend of that road, so you cannot lose it. That night one of them was out.\nIt was not the wind, Warden. The wick had been pinched.'),
  Q('nl_linnet', 'The Lantern at the Bend', 'aldreth', ['nl_vow', 'b_kettle'], 17, [C('linnetlamp', 1, 'Linnet\'s lantern found')], A(52, -140, 10),
    'We never found her. We never found her lantern either, and I have walked that road every winter since. But the snow moved this year. Hoarfang\'s cold broke, and things are coming up that have been under a long while.\nI cannot look again. I have tried this week, and my feet stop at the last house. Would you?',
    'Search the snow beside the Kettle road, between Glimmermere and Kettlehearth, where the road bends.',
    'That is hers. I scratched her name in the base when she was six.\nThe shutter is closed. That is ... no. Somebody else\'s lamp was out. Hers was lit. She closed it herself, from this side, look, there is her thumb in the wax.\nWhy would you shut your own lantern, in the dark, in the snow? What were you trying to see?',
    { nodes: [N('linnetlamp', 'lamp', 'Brush off the snow', 52, -140, 0.5, 1, true)], whisper: 'linnet' }),
  Q('nl_hush', 'Hang Them Low', 'ylva', ['nl_linnet', 'y_lamps'], 19, [U('hushlamp', 3, 'Grave lamps hung low')], { near: 'ylva', r: 60 },
    'I am Duskward, Warden. I do not hide it, and I can see whose pin you are wearing. You lit five barrow lamps for me, and I thanked you, and I meant it. A lamp at the door keeps the dead inside.\nBut some well-meaning soul in a gold cloak has hung three more on the graves themselves, right over the faces. How would you sleep? I would put them out, but then we would only have to fight about it. So I am asking one of yours. Hang them low, by the feet. Can you people do that?',
    'Three bright lamps hang on the graves around the Hushbarrows. Hang them low.',
    'Lit, and low. Listen. There is nothing to listen to. That is the point.\nIn fifty years you are the first Dawnward who ever asked them what they wanted. I still think that you are wrong, mind. You guard people from the dark. Somebody has to guard the dark from people. It holds the seeds, and the sleeping, and the dead. But it has begun to ask me for things, lately. I have not liked them.',
    { nodes: [{ what: 'hushlamp', kind: 'post', act: 'Hang it low', near: 'ylva', r: 50, n: 3, once: true }] }),
  Q('nl_captain', 'The Captain Who Put Down His Lantern', 'ostrava', ['nl_hush', 'o_skaldrun'], 22, [C('skaldlamp', 1, 'Skaldrun\'s lantern found')], A(-104, -108, 10),
    'My people are burying what is left of the Rimecult, and one of them found a buckle on Skaldrun\'s belt. A sun. Dawnward, and an old one. He was one of the Marshal\'s own captains.\nI would like to know how a man like that ends up praying to the cold. There is an old camp by the Icebound Cairn. If he kept anything from before, it is there.',
    'Look around the Icebound Cairn, east of the cult\'s camp, for anything Skaldrun kept from his old life.',
    'His lantern. Cracked right through. And a list, in his own hand: twelve names. Everyone he took up the ridge the winter his light failed. He crossed out each one as they stopped answering.\nThen underneath he wrote, "It says it can make the cold stop hurting. It says all I have to do is stop holding the lamp." Poor devil. I would have put it down too.',
    { nodes: [N('skaldlamp', 'lamp', 'Dig out', -104, -108, 0.5, 1, true)], whisper: 'captain' }),
  Q('nl_snuffer', 'How the Crypt Went Dark', 'ysmay', ['nl_captain'], 23, [U('cryptdoor', 1, 'The dead lantern at the crypt looked at')], { near: 'ysmay', r: 30 },
    'My lantern burned at that crypt door for two hundred years, and one night it was out. I have told everyone it was the vampires. I have told myself.\nBut a vampire cannot touch a Night Lantern. It would be like you picking up the sun. So who did? I cannot bring myself to look at the wick. You have looked at others, I hear.',
    'The dead lantern hangs on a post near Sister Ysmay\'s camp, in the snow above the crypts.',
    'Pinched. And this was lying under it in the snow: a silver snuffer, with a half moon on the handle.\nThat is Duskward silver. They only ever made one like it, for their Voice. Take it back to Vesper Venn. He will be at the barrows with Ylva. Tell him forty people from three villages are wearing iron collars because of that little silver spoon.',
    { nodes: [{ what: 'cryptdoor', kind: 'post', act: 'Look at the wick', near: 'ysmay', dx: 10, dz: 8, r: 0.5, n: 1, once: true }], to: 'vesper' }),
  D('nl_confess', 'What Vesper Did', 'vesper', 'aldreth', ['nl_snuffer'], 24,
    'Tell her. I cannot do it to her face, and that is the measure of me.\nTell her it was I who pinched the lantern on the Kettle road, eleven winters back. The Shadow asked for one bend of one road, for one night, so it could rest. I did not know Linnet was coming. She was coming to see me. She had written that she wanted to hear my side.\nShe closed her shutter to look for mine.',
    '...\nI knew. I think I have always known. Nobody pinches a wick as neatly as my brother. I taught him how.\nAnd she was going to him. To listen. Eleven years I have told everyone the dark took her, and she shut that lantern with her own hand because she was curious.\nI am going to Blackmire, Warden, to the old mother house, where this began. So is he, I expect. One of us had better be right by the time we get there.',
    { item: { n: 'Linnet\'s Thumbprint, in Wax', k: 'c', r: 4, l: 24, cr: 20, rg: 18 } }),

  // ---------------- Chapter 4: The House That Sank (Blackmire) ----------------
  Q('nl_half', 'Promises, Half Kept', 'tull', ['nl_confess', 'u_shrines'], 24, [U('halfshut', 4, 'Tull\'s lamps lit')], { near: 'tull', r: 60 },
    'I have a confession, and the abbot is a long walk away, so you will have to do. I keep every lamp in Murkholm. Everyone thinks that I am the brightest man in the mire. But I close one side on four of them each night, the side that faces the water.\nThe frogs were not spawning. The eels would not run. This whole town eats what comes out of the dark. I am Dawnward by vow and Duskward by supper. Light my rounds tonight, would you? My knees have gone. And if you want to tell the Marshal, I will understand.',
    'Four of Brother Tull\'s lamps stand around Murkholm. Light them.',
    'You lit them all the way round. Of course you did. You are better at the vow than I am.\nI will go out later and turn the tin to the water. You need not know about it. Nobody has fallen in, and nobody has gone hungry. It is not a philosophy. It is just Tuesday.\nWhen you see the abbot, tell him that I still have the other half of my vow. I kept it in a drawer.',
    { nodes: [{ what: 'halfshut', kind: 'post', act: 'Light', near: 'tull', r: 36, n: 4, once: true }] }),
  Q('nl_vows', 'The Night of Two Vows', 'orvel', ['nl_half', 'a_relics'], 28, [C('greatpane', 5, 'Panes of the great lantern found')], { near: 'orvel', r: 60 },
    'You have brought me candlesticks and bowls. Now bring me the thing we do not speak of. The great lantern of this house, that hung over the high altar, with a flame lit from the first. It is in five pieces in the mud.\nBring them, and I will tell you which half of the Order drowned this abbey. I was in the room. I was holding the bell rope.',
    'The panes of the great lantern lie in the mud around the Drowned Abbey. They still shine a little.',
    'The Duskward wanted to close it for an hour, to ask the Shadow what it wanted. The Dawnward broke down the door to stop them. A hundred of us, all with our hands on one lantern, all pulling, and everyone sure.\nIt did not fall because it was closed. It did not fall because it was open. It fell because nobody would let go. And the water came in where the light had been.\nThat is the whole secret. Both halves have had a hundred years to ask me, and you are the first.',
    { nodes: [{ what: 'greatpane', kind: 'relic', act: 'Lift out', near: 'orvel', r: 46, n: 7, once: false }], whisper: 'abbey' }),
  Q('nl_dawn', 'Light the Mother House', 'aldreth', ['nl_vows'], 30, [U('abbeyfire', 4, 'Abbey braziers lit')], { near: 'orvel', r: 60 },
    'So it was both of us. A hundred years I have carried that at the front of my mind like a spear, and it was both of us.\nI heard my brother out last night, across that water. He says it was never asked. He says it is hurting. I believe him, Warden. And it talked a captain into the snow, and it talked him into my daughter\'s road, and I will not stand in the dark with it and discuss the matter. I will light the room.\nYou swore beside me once. Do it again here, where it broke. Light this place, all of it, for the first time in a century.',
    'Four old braziers stand around the Drowned Abbey. Light them all.',
    'Look at it. You can see the bottom of the water. You can see their faces.\nAnd there is Vesper on the far bank with his hand over his eyes, asking the drowned to forgive us. He never stops. I used to think it was weakness. It is only that he is as stubborn as I am.\nI have a plan, Warden, and I will need someone who does not flinch. I am going south, to the pass.',
    { nodes: [{ what: 'abbeyfire', kind: 'brazier', act: 'Light', near: 'orvel', r: 40, n: 4, once: true }], item: { n: 'Dawnward Sun Clasp', k: 'c', r: 4, l: 30, cr: 32, rg: 26 } }),

  // ---------------- Chapter 5: The Long Noon (the desert) ----------------
  D('nl_awake', 'Two Hundred Years Awake', 'halim', 'aldreth', ['nl_dawn', 'ds0_0'], 30,
    'Do you know, I have never once let this lantern go out? Nor did the brother before me, nor the one before him. Two hundred years. I sleep in the day, a little, with my hand on the oil can. I am so tired, Warden, and so proud, and I can no longer tell which is which.\nThe Marshal is here. She asked me for a flame from it. She has a whole cart of them, one from every beacon in the land, in little glass jars. Ask her what it is for. I did not dare.',
    'One flame from every beacon, from Northgate to this pass. Three hundred years of light, in jars, with straw between them.\nThe First Lantern is where the Shadow was made, so that is where I will unmake it. I will bring it every flame there is, all at once, and burn so bright that nothing in the world casts a shadow. I call it the Long Noon. No more bends in the road.\nThere are people in the desert who tried it once, I am told. I want to know how they did it.'),
  Q('nl_mirrors', 'The Painted Wall', 'lin', ['nl_awake'], 37, [U('mural', 4, 'Old paintings looked at')], { near: 'osric', r: 70 },
    'You want to know what I served? Not the sun. The sun sets. That was what our king could not forgive it.\nPharos ruled here when it was green. He was a kind man, and afraid of the dark, and he had the power to do something about it. He set mirrors in the sky and sunstones in the ground, and he kept the noon. There are painted stones left all around this camp. Go and look at four of them, and tell me what is missing.',
    'Painted stones stand in the sand around Ashcamp. Look at four of them.',
    'Yes. Nobody in the paintings has a shadow. Not one. They were so happy about it.\nThe first year, the children played all night. The third year, nobody could sleep. The fifth, nothing would seed, because seeds need the dark. Then the river stopped. They kept painting to the end, and look how nicely they are smiling.\nYour Marshal came through here. She looked at those stones for an hour. Then she asked me how the mirrors were set.',
    { nodes: [{ what: 'mural', kind: 'rune', act: 'Look', near: 'osric', r: 46, n: 4, once: true }], whisper: 'mirrors' }),
  Q('nl_under', 'What Slept Under the Noon', 'tamsa', ['nl_mirrors'], 40, [K('tyrant', 1, 'Ashmaw, the Dune Tyrant slain')], A(34, 446, 14),
    'You have seen the paintings. Now I will tell you what I have seen in my dreams for forty years.\nWhere does the night go, if you forbid it? It has to go somewhere. Pharos turned it away, and turned it away, ten thousand nights, and they all ran down to the lowest place and lay there under the glass. The people named it Ashmaw. It is no mere beast, Warden. It is every night this desert was never allowed to have. It is very angry, and it is not wrong. Let it out.',
    'Ashmaw lies in the middle of the Glass Crater, east of the temple. Go rested, and step out of the red ring.',
    'I felt it go over. Did you? Like a wing. Ten thousand nights, all at once, going home.\nThere will be stars here tonight. My grandchildren have never seen the whole sky.\nSo now you know what the Long Noon makes. The Marshal is camped beside me. She felt it too. Go and tell her. I think she knows, and I think it may be too late.',
    { whisper: 'under' }),
  D('nl_noon', 'The Long Noon', 'tamsa', 'aldreth', ['nl_under'], 40,
    'She has not eaten. She has not slept. She is sitting with her lantern in her lap, watching my grandchildren make shadow rabbits on the tent wall.\nGo on. You are the only one she listens to, and she does not listen to you either.',
    'I know. I saw. There was a little boy there, making a rabbit with his hands, and he laughed, and I thought: I was going to take that away from him.\nI would have stopped. I want you to know that. I would have stopped it tonight. But the jars are not here, Warden. I sent them ahead. The Wains took them, every cart in the land, nine days ago. Every flame from every beacon is in Hollowmere by now, under the tower, in one place.\nIn one place. Oh, what have I done? You would only need one breath.',
    { whisper: 'noon' }),

  // ---------------- Chapter 6: The First Lantern (under the Old Watchtower) ----------------
  D('nl_dark', 'Every Lantern but Yours', 'maren', 'pip', ['nl_noon'], 40,
    'They went out all together, Warden. Not one by one. I was looking at the window, and it was as if somebody closed an eye. The shrine, the inn, every post on every road. We cannot light them. The match burns and the wick will not take it.\nYours is still lit. I think it may be the only one left in the world. Pip has something to tell you. He has been sitting on it since you first came, poor lad, and it is not a small thing.',
    'Right. Yes. So. You know my name is Wickhollow. It used to be two words. Wick, of the Hollow. Osanne Wick was my gran\'s gran\'s, well, it goes on a bit.\nShe lit the first one. Up on that hill, three hundred years ago, because her little boy was out in the dark and she wanted him to see the way home. We were always told there is a stair under the tower, and she is still down there, holding it. And there is a door, and it only opens for a lantern that is lit.\nI should have said. I thought you would laugh.'),
  Q('nl_door', 'The Cold Iron Door', 'pip', ['nl_dark'], 40, [U('ironhook', 1, 'Your lantern hung on the iron hook')], { x: DOOR_AT[0], z: DOOR_AT[1], r: 5 },
    'There is no keyhole. There is a hook. Gran said you hang your own lantern on it, and the door decides.\nThe Marshal and her brother have both gone up there already. Not together. Well, at the same time, on opposite sides of the road. I would come, but somebody has to stay and keep trying the matches.',
    'The iron door is at the foot of the stair beside the Old Watchtower, north of the village.',
    'It opened? It opened.\nThen she is really down there. Say hello from me. Say the family is well. Say, I don\'t know. Say we kept the posts lit as long as we could.',
    { nodes: [{ what: 'ironhook', kind: 'post', act: 'Hang your lantern', x: DOOR_AT[0] - 1.7, z: DOOR_AT[1] - 0.8, r: 0.5, n: 1, once: true }] }),
  Q('nl_castoffs', 'The Hall of Cast-Offs', 'vesper', ['nl_door'], 40, [K('castoff', 10, 'Cast-Offs laid down')], CV(0, 48, 16),
    'Every one of these is somebody\'s shadow. Look at the hats. When a lantern goes out, whatever it was casting has to go somewhere, and it has been calling them here.\nThey are not evil. They have only lost their people. But they will pull you down to have a shape again, so be quick and be kind. Aldreth, do not say anything.\n(She did not say anything. She was already holding out her lantern so you could see.)',
    'The Cast-Offs wander the halls below the iron door. Lay ten of them down.',
    'Ten of them, gone back to wherever they belong. Somewhere tonight ten people just felt a little less lonely, and will not know why.\nThere is a big one further in. I know that shape. So do you.'),
  Q('nl_rootcast', 'What Rootjaw Cast', 'aldreth', ['nl_castoffs'], 40, [K('rootcast', 1, 'What Rootjaw Cast brought down')], CV(-56, 88, 19),
    'It kept Rootjaw\'s. Of course it did. That was the first thing you ever took from it.\nIt cannot lift a finger, you know. That is what I never understood. It has no hands. In three hundred years it has never once done anything itself. It finds something hungry, or cold, or grieving, and it leans. It leaned on that tree. It leaned on Skaldrun. It leaned on us.\nWest hall. Mind the roots.',
    'It stands in the west hall, past the Hall of Cast-Offs. It fights as Rootjaw did.',
    'Down. And this time nothing stayed standing.\nI have been thinking about how it did it. It told Vesper that he was right. It never told me anything, but I used to feel so certain, some nights, all of a sudden, for no reason at all.'),
  Q('nl_captcast', 'The Captain\'s Shadow', 'aldreth', ['nl_rootcast'], 40, [K('captcast', 1, 'The Captain\'s Shadow brought down')], CV(0, 146, 23),
    'I know who is in the next hall. I gave him that cloak.\nSkaldrun was the best captain I ever had, and I told him, "A Dawnward never puts down the lamp." So when his went out, he had nothing left to be. I would like to go in there myself. But I taught him that swing, and I do not think I could raise my arm against it.\nTell him ... tell him he was allowed to put it down.',
    'The Captain\'s Shadow stands watch in the great middle hall. When he raises his axe, get out of the red ring.',
    'Thank you.\nTwelve names on that list. I am going to learn them all, and I am going to say them out loud at every shrine from here to Northgate. Come here, Vesper. Bring your half of the light. No, closer. I cannot see her door without you.',
    { item: { n: 'Skaldrun\'s Mended Lantern', k: 'c', r: 4, l: 40, cr: 42, rg: 38 } }),
  Q('nl_sable', 'The Hand', 'vesper', ['nl_captcast'], 40, [K('sablehand', 1, 'Sable Marrin beaten')], CV(-58, 192, 16),
    'There is one more between us and the door, and she is flesh and blood, and she is mine.\nSable was the best I ever taught. She was the one who asked, "If it has no hands, whose job is that?" And I was proud of her. I never told her to stop. She put out every lantern from here to Palmwell, and she thinks that she is saving somebody. So did I.\nShe is in the gallery on the west side. She will not let you pass. Beat her, Warden. Please do not do worse than that.',
    'Sable Marrin waits in the Shuttered Gallery, south-west of the Captain\'s Watch. When she lifts her lantern, get out of the red ring.',
    'I found her sitting against the wall with that dreadful spoon in her lap. She said, "It had nobody, Vesper." I said, "It has you. Nobody has you." She did not answer. But she took my cloak.\nShe still thinks that we are right, you know. So do I. I only no longer think that being right is a reason.',
    { item: { n: 'The Hand\'s Silver Snuffer', k: 'c', r: 4, l: 40, cr: 44, rg: 38 } }),
  Q('nl_shadow', 'The Shadow', 'aldreth', ['nl_sable'], 40, [K('theshadow', 1, 'The Shadow answered')], CV(0, 246, 28),
    'Behind that door is the first lantern ever lit, and behind the lantern is what it cast.\nVesper has loved it since he was nine years old. He told me tonight what it really wants. It wants every light out, so that it need never have an edge again. And if there is no light, there is no dark either, only nothing, with nobody there to call it dark. He sees that now. He is still crying for it. I have told him he may.\nBut you and I took the vow. We light what is dark, and we stand beside it until morning. It is a long way until morning. My brother and I will hold the lanterns, his and mine, side by side. You go in and drive it back.',
    'The Shadow waits behind the First Lantern, at the very end of the Unlit Hall.',
    'Hello. Is it morning?\nI am Osanne. I have been holding this for a long time. My arm went to sleep about two hundred years ago. I only wanted my boy to see the way home, you know. He did. He came up the hill, and I saw him, and I saw what was standing behind him, and I thought, oh. I am sorry. I did not mean you.\nYou have not killed it. You cannot, with a light. It is only quiet. It is waiting to see what you do.',
    { to: 'osanne' }),
  Q('nl_end', 'Five Sides to See By', 'osanne', ['nl_shadow'], 40, [U('firstlantern', 1, 'The First Lantern thrown open')], CV(0, 262, 6),
    'You took the vow with the sun in it. I can see it on you. Good. Somebody has to.\nThen do it properly. I made this with six sides, five to see by and one of tin. The tin was never for the dark. It was for my boy, who could not sleep with a light in his face. Throw the five open, Warden, as wide as they will go, and drive it down off this hill, and off the roads, and away from the doors.\nAnd leave the tin where it is. Then there is one place it may stand, and you will always know where to look.',
    'The First Lantern stands at the far end of the hall. Throw it open.',
    'We saw them come on, Warden, all the way down the valley and over the hills, one after another, like somebody running with good news. Every road. Every door.\nNobody has been lost since, not one soul. The Marshal slept for two whole days in my spare room. Then her brother came to the door, very polite, and told her that five sides out of six was still too many, and I heard her laugh. I do not think that she noticed.\nHis people are all still out there, you know. There is one in every town, telling anybody who will listen that we ought to turn it down. Nobody turns it down. But I have moved my lamp a little, so that the tin side faces the wall, and there it is, behind it, just where my grandmother always looked. I said good evening. It seemed rude not to.\nSit down, dear. You are home.',
    { to: 'maren', nodes: [cvN('firstlantern', 'rune', 'Throw it open', 0, 262, 0.5, 1)], item: { n: 'Flame of the First Lantern', k: 'c', r: 4, l: 40, cr: 50, rg: 44 } }),

  // ---------------- The Duskward in every zone: they put the lights out, you put them back ----------------
  DK('dk_vale', 'Somebody Said Please', 'pip', ['nl_roll'], 6, 'dusk_vale', [-10, -38],
    'They are back! Four of them, in grey, with snuffers on long poles, up on the watchtower road. They are putting out my posts, and one of them said, "Excuse me, please, would you hold the ladder?" and Warden, I held the ladder! I was halfway through being helpful before I noticed!\nWould you see them off? And light the posts again? I am too embarrassed.',
    'The Duskward Snuffers are on the road between the crossroads and the Old Watchtower.',
    'Thank you. One of them left me a note. "Sorry about the ladder. Your knots are very good." How am I supposed to be angry at that?'),
  DK('dk_downs', 'The Dark Mile', 'hedda', ['nl_table'], 9, 'dusk_downs', [-14, 137],
    'The Duskward have taken a mile of my road and put out every lamp on it. On purpose! "The Dark Mile," they call it, for looking at the stars. They have a sign. It is rather a nice sign.\nMeanwhile two carters have driven into the pond. Clear them off, love, and light it up again.',
    'The Dark Mile is out on the downs, south of Wayrest.',
    'Carters are happy. Merle is not. She came in and told me I had put out four thousand stars to save two carters. I gave her a pie. I did not know what else to do.'),
  DK('dk_quarry', 'No Lamps Below', 'pike', ['nl_table', 'beetles'], 11, 'dusk_quarry', [122, 67],
    'Now I have got grey-cloaks. They are telling my lads that the ground does not like being looked at. They have put the yard lamps out twice this week. A man walked off the edge of the spoil heap last night. He is all right. He landed on Jenkins.\nMove them on for me. And get those yard lamps lit.',
    'The Duskward are camped south of Pike\'s Camp, on the way to the bandits.',
    'Good. Dob Harrow says that I am a tyrant and that the lamps give him a headache. He has been saying it since I was a boy. I would worry if he stopped.'),
  DK('dk_fen', 'Who Lights the Fen?', 'wenna', ['nl_ninth', 'boardwalk'], 13, 'dusk_fen', [-112, -14],
    'Tamsin marks the path with lamps. The grey ones come along behind her and put them out, so that the wisps can sleep. She lights, they snuff, all night long, up and down the fen, like a pair of cats at a door.\nI like Sedge. I have known Sedge for years. But the Miller\'s boy went in up to his neck on Monday. The path has got to stay lit.',
    'The Duskward are working their way along the edge of the Drowned Fen, north of Wenna\'s hut.',
    'There. Lit, and it stays lit. Sedge is out there now, apologising to the wisps, one at a time. By name.'),
  DK('dk_ridge', 'The Ones Who Knocked', 'halvard', ['nl_vow'], 16, 'dusk_ridge', [30, -122],
    'Eleven people in grey came to my gate last night in a snowstorm and knocked. I let them in. I gave them soup. In the morning every lamp on the east road was out, and there was a thank-you note under the pot.\nI am the Gate Warden of Frostwatch, and I have been robbed of the light by people who did the washing-up. Get it back. I will not have it said that I am soft.',
    'The Duskward went out along the snow east of Frostwatch.',
    'Good work. Do you know, they had darned the gate rope? It has been fraying since spring. I do not know what to do with people like that.'),
  DK('dk_kettle', 'Bad for Business', 'mott', ['nl_vow', 'm_lamps'], 18, 'dusk_kettle', [77, -126],
    'You lit five lamps on the Kettle road, and very handsome they were, and the Duskward had them out inside a week. "The road is resting," they told me. Roads do not rest! It is a road!\nIt is the one road in this country where nobody ought to be putting lamps out. You know why. See to it, would you? And light them again.',
    'The Duskward are on the Kettle road, between Glimmermere and Kettlehearth.',
    'Five lamps, all the way home. Una Softstep walked me through the whole argument again while you were out. I told her about the bend in the road. She went very quiet, and then she bought all my candles. She did not say what for.'),
  DK('dk_barrow', 'Forty in a Ring', 'brannoc', ['nl_linnet', 'b_barrows'], 20, 'dusk_barrow', [-118, -120],
    'There are Duskward out by the cairns, and I had them down as harmless. Then I heard that they have been carrying food to the Rimecult. Blankets, too. "They are cold," one of them told my sergeant, "and you had not thought of it."\nThat stung, I do not mind saying. But that camp is putting out signal lamps so the cult can move at night. Break it up.',
    'The Duskward camp lies between the Hushbarrows and the Rimecult Cairns.',
    'It is done, then. I have sent some blankets to the cairns. Do not write that down.'),
  DK('dk_gate', 'Ask Me Why', 'ostrava', ['nl_hush', 'o_fires'], 21, 'dusk_gate', [32, -166],
    'My own man put out my own watch fire because some people in the snow asked him nicely. Wynn Ash. Best eyes on the wall. He is standing over there, waiting for me to decide something.\nThe ones who asked him are still out there. Go and un-ask them. And I want those fires where I can see them.',
    'The Duskward are out in the snow east of Northgate.',
    'The wall is lit. I asked him why, in the end. He said, "It was so tired, Captain. You could hear it." I have commanded this gate for nine years, and I did not have an answer to that. He is on kitchen duty. I am thinking.'),
  DK('dk_mire', 'Black Night, Good Eels', 'maudrey', ['nl_confess', 'w_lamps'], 24, 'dusk_mire', [-18, -334, 16],
    'It is eel season, and half of my own town has gone Duskward on me. They want the causeway dark so that the eels will run. I have got people drowning on one side and people hungry on the other, and a stranger with a violet lantern telling them all that it is simple.\nIt is not simple. But the causeway stays lit. See to it.',
    'The Duskward are on the causeway, north of Murkholm.',
    'Thank you. Nettie Gloam has not spoken to me all day. She left an eel on my step, mind. It had a very reproachful look.'),
  DK('dk_reed', 'The Damp Library', 'iska', ['w_reedwatch', 'nl_confess'], 28, 'dusk_reed', [62, -432, 16],
    'Reedwatch sees everything, and here is what it sees. Grey boats, no lamps, every night, going out to the abbey. The old Duskward, the abbey ones. They are putting out the markers behind them so that nobody can follow.\nI do not mind what they believe. I mind that my scouts cannot find the channel home. Turn them back, and light the markers.',
    'The grey boats land east of Reedwatch, on the way to the Drowned Abbey.',
    'Markers are lit. They were rescuing books, it turns out. Books! Sister Morwen says one of them is a hundred years overdue and she would like a word with your Marshal.'),
  DK('dk_dune', 'Low Lamps, High Cloths', 'saffa', ['nl_awake'], 31, 'dusk_dune', [37, 262],
    'The Duskward are the only people in this desert who ever talked sense to me. Shade is life, they say, and I agree. Then they put out the lamps on the north wall, and the raiders walked in under it.\nI can agree with someone and still throw them out of my yard. So can you, I hope. Light the wall road again.',
    'The Duskward are out on the sand west of Dunehold.',
    'Good. Kasim gave me an hour of shade for nothing and told me that I was on the wrong side of history. I said, "Very likely. Stay out of my lamps."'),
  DK('dk_palm', 'One Cold Night', 'nadira', ['dk_dune'], 34, 'dusk_palm', [25, 331],
    'They mean it kindly. They want a black night for the palms, so that the fruit will set, and they have put out every lamp on the north road to get it. I want that fruit as much as they do.\nBut there are snappers in the reeds, and children on the path. I am the Keeper of the Well. I have to choose the children. Send them home, and light the path.',
    'The Duskward are on the road north-east of Palmwell.',
    'The path is lit. Ibbi wept. He is not wrong about the palms. When this is over, and there are real nights again, I am going to help him put out those lamps myself. For one evening. Do not tell your Marshal.'),
  DK('dk_bone', 'Company for the Dead', 'mara', ['dk_palm'], 35, 'dusk_bone', [-92, 331],
    'Fascinating people! They came all this way to sit with the bones. "They died of light," one told me. "Somebody should sit with them in the dark." I nearly joined in.\nBut they have put out my camp lamps and all of my trench markers, and I have got two students down a hole. Would you? I will want to interview them afterward, so do be gentle.',
    'The Duskward are sitting out at the east side of the Bonefield.',
    'Students recovered! One of them says that it was quite restful. I have written forty pages. I believe the Duskward may be the only people who have ever asked the bones a question and then waited.'),
  DK('dk_red', 'Lights Out in the Pit', 'garrick', ['dk_bone'], 36, 'dusk_red', [97, 405],
    'Right. Work. They are calling it a strike. Lights out in the pit until the sun behaves itself. I said the sun does not work for me. They said that nobody does, properly.\nThat Rook Tallis has a lovely voice, I will give him that. But I have got scorpions in the lower cut, and nobody can see them. Move them along, and get me my lamps.',
    'The Duskward pickets are at the top of the canyon, south-west of Redcliff Post.',
    'Lamps are on. They sang all the way out. My lads joined in on the chorus. I have had to give everybody Sundays off.'),
  DK('dk_ash', 'Those Who Mean Well', 'osric', ['nl_mirrors'], 38, 'dusk_ash', [-29, 402],
    'Two sorts of trouble in one valley. The cult wants no night. The Duskward want no lamps. They fight each other every evening, right in front of my gate, and then both of them ask me for water.\nI give it to them. But my lamps are the only thing between this camp and the sleepers. Push the grey ones back, Warden. I will handle the gold.',
    'The Duskward are out on the sand north-east of the temple.',
    'Quiet, for once. I will tell you what I think, and I never do. The cult is easy to fight, because they are wrong. The grey ones are hard, because they are nearly right.'),
];
export const END_IDS = ['nl_end'];

// ============================================================================================================
// 4. WHAT THE SHADOW SAYS
// ============================================================================================================
// It is tired, polite and never raises its voice. Each entry is a few lines, shown one after another in the middle of the screen.
export const PROLOGUE = ['Before the first lantern there was only the dark, and the dark did not know it was there.', 'Then somebody struck a light.', 'And behind everything the light touched, something opened its eyes.', 'That was three hundred years ago. It has been trying to close them ever since.'];
export const WHISPERS = {
  first: ['Oh. You covered it. Thank you.', 'Do you know what it is like, to have an edge? It is like never being let lie down.', 'I do not hate your little lights. I would only like them to stop.'],
  stays: ['Hello again, lamp-bearer. I am sorry about the tree. He was so hungry, and I only leaned.', 'I cannot lift a hand, you see. I have never had one.', 'But there is always somebody who is cold. There is always somebody who is sure.'],
  ninth: ['Good evening.', 'She used to stop here. Ada. She never asked me for anything.', 'I have been told I should let you all go home. I would like to. You keep bringing lamps.'],
  linnet: ['She was not lost. She was looking for a light that had one side closed.', 'I told her where he was. She went toward my voice. I am not a good thing to walk toward.', 'I did not know snow could do that. I know it now. I have thought about it a great deal.'],
  captain: ['He held it so tightly. All those men behind him, and his fingers frozen to the ring.', 'I told him he could put it down. That was kind. I still believe that was kind.', 'It is not my fault what a man becomes when he has only ever been one thing.'],
  abbey: ['I remember this house. They closed the lantern, to ask me what I wanted.', 'Nobody had ever asked. I was so surprised that I could not think what to say.', 'Then the door broke, and everyone was shouting, and the moment went by.'],
  mirrors: ['He was afraid of me, so he put me where he would not have to look.', 'I was down there a thousand years with the light standing on my back.', 'And your gold one saw those walls, and thought: this time, brighter.'],
  under: ['That was the worst of me. Thank you for letting it up.', 'I am lighter now. Is that the word? I have never been allowed to use it.', 'Go home, Warden. It is nearly time.'],
  noon: ['One of them put out my lanterns. The other gathered up the rest and carried them to me in a single hand.', 'I never told them a lie. I only told each of them that they were right.', 'One breath, Warden. And then nobody will ever have to be afraid of the dark, because there will be nobody, and it will not be dark. It will just be over.'],
};
// said as you go down through the Unlit Hall, and when it is over
export const FINALE = {
  enter: ['You brought yours. Everyone else had the sense to let go.'],
  half: ['Is it heavy? You could put it down.'],
  quarter: ['Two lanterns behind you. One gold, one grey. I have never seen them held side by side.'],
  fall: ['You are still holding it.', 'Three hundred years, and nobody has ever just stood there and held it, and looked at me.', 'Well. What now?'],
};
// what the hall says when the ending is chosen
export const END_LINES = {
  nl_end: ['So bright. I can hardly find myself.', 'Off the roads, then. Away from the doors. I heard you.', '... There is a side here with no light on it. It just fits. Did she make that for me?', 'Good night, Warden. Tell the ones in grey that I was never angry with them for trying.'],
};
// what the Duskward call out when a fight with them starts, and when they have had enough. They do not die: they drop their snuffers and run.
export const DUSK_CRIES = ['“Put it down, Warden! You are hurting it!”', '“We are not your enemies! The lamp is!”', '“Every light you hang, it bleeds a little more!”', '“Ask it what it wants! Just once, ask it!”', '“You took a vow. So did we!”', '“Nobody ever stood up for it but us!”', '“What is your light for, if there is nothing round it?”', '“We said please!”', '“Let it rest! That is all! Let it rest!”', '“You cannot have one without the other! You cannot!”'];
export const DUSK_RUNS = ['“Fine! Fine. We are going.” The snuffer clatters on the ground.', '“You will see. When it is all noon, you will see.”', 'The Duskward runs, and stops to blow out one more candle on the way.', '“I hope that you sleep well,” says the Duskward, and seems to mean it.', '“Same time tomorrow, then,” says the Duskward, limping off.', '“It does not blame you, you know,” the Duskward calls back. “That is the worst of it.”'];

// ============================================================================================================
// 5. BOSSES: what you notice as a fight starts (wake) and as it ends (fall)
// ============================================================================================================
export const BOSS_LINES = {
  rootjaw: { wake: 'Rootjaw stirs. The shadow behind him is bigger than he is.', fall: 'Rootjaw falls. His shadow does not.' },
  knox: { wake: 'Knox laughs. There are nine men in the camp and ten shadows on the wall.', fall: 'Knox drops. "It said there would be no more night watches," he mutters. "It said I could rest."' },
  bogmaw: { fall: 'Something dark slides out of the toad and away under the water, upstream, toward the north.' },
  ratking: { wake: 'The Rat King squeaks to somebody standing behind his throne. Nobody is standing behind his throne.', fall: 'The torches gutter. For a moment the crown casts a shadow with no head in it.' },
  hoarfang: { wake: 'Hoarfang\'s breath freezes your lantern glass. Something in the frost has written: PUT IT DOWN.', fall: 'The old winter lies down at last. The dark that was leaning on him straightens, and looks at you, and goes.' },
  barrowking: { wake: 'The Barrow King opens one eye against the lamps. "Who," he says, "left that burning?"', fall: 'The Barrow King closes his eyes. This time the dark that settles on him is only dark.' },
  skaldrun: { wake: '"Put it down," says Skaldrun, not unkindly. "I did. It stops hurting."', fall: 'Skaldrun falls. His right hand is still closed, as if round the ring of a lantern.' },
  grimrime: { wake: 'The ice behind Grimrime is black, and it is moving with him.', fall: 'The troll king\'s crown melts. So does the voice that told him to wear it.' },
  casimir: { wake: 'Lord Casimir smiles. "A gentleman in grey brought me such a pretty spoon."', fall: 'Casimir is dust. He never had a shadow. Tonight one gets up from where he fell.' },
  velmira: { wake: '"Two hundred years with that lamp in my eyes," says the Countess. "You have no idea how rude that was."', fall: 'The Countess goes out like a candle. Up at the crypt door, a lantern lights by itself.' },
  weeper: { wake: 'The Sentinel is still guarding the great lantern. It has not been there for a hundred years.', fall: 'The water stops running. "Did they agree?" he asks. "In the end?"' },
  rotheart: { wake: 'The Rotheart has grown round something that is not there: the shape of a very large lantern.', fall: 'The Rotheart splits. A hundred years of dark comes out of it like bats, and heads south.' },
  leviathan: { wake: 'The Leviathan comes up from water no light has ever touched.', fall: 'The great shape sinks. The water below it is dark, and quiet, and just water.' },
  gristle: { wake: '"It wants a new heart," says Gristle, stirring. "I am only the cook."' },
  gloomtooth: { wake: 'Gloomtooth sniffs at your lantern. "He said you would have one of those."' },
  murgle: { wake: 'Murgle raises the tide. All the lamps in the hall lean away from him.' },
  grinmaw: { wake: 'It is noon, and Grinmaw has no shadow at all.', fall: 'As Grinmaw falls, a shadow comes hurrying over the sand from somewhere else, and lies down beside him.' },
  saltqueen: { wake: 'The salt is so bright it hurts. The Matriarch has never once seen the night.' },
  sandmaw: { wake: 'Sandmaw comes up out of the only cool dark place for miles. You are standing on his roof.' },
  jadeback: { wake: 'Jadeback has eaten everything in the shade. He is looking at your shadow.' },
  marrowlord: { wake: 'The Marrowlord\'s bones throw no shadow on the white ground. He keeps looking for it.' },
  stingmother: { wake: 'The Stingmother has dug her nest deep, away from the light. You cannot say you blame her.' },
  solenne: { wake: '"Say it with me," calls Solenne. "No dusk. No doubt. No dark."', fall: 'Solenne falls with his eyes open, still staring at the sun. Slowly, for the first time in years, he blinks.' },
  tyrant: { wake: 'The glass goes black from underneath. Ten thousand nights turn over in their sleep.', fall: 'Ashmaw comes apart into plain, cool, ordinary dark, and blows away over the dunes like birds.' },
  sunking: { wake: '"Is it still noon?" asks Pharos. "They promised me it would always be noon."', fall: 'Pharos closes his eyes. "Oh," says the king who was afraid of the dark. "Is that all it is?"' },
  zephyrine: { wake: 'Even up here, above the weather, every cloud has a dark side.' },
  kethran: { wake: 'Kethran\'s soldiers fell in. Behind each of them, something else falls in too.' },
  colossus: { wake: 'The Colossus stands up, and up. It has been put together by something that wanted hands.' , fall: 'The bones are just bones. Whatever wanted hands so badly will have to go on wanting.' },
  elderwurm: { wake: 'The Elder is older than the first lantern. It remembers when nobody was afraid of this.' },
  empress: { wake: 'In the deep of the hive it is warm, and black, and full of mothers. You are the only light. They do not like it.' },
  rootcast: { wake: 'You know this shape. It turns its head, just as Ysolde said.', fall: 'It folds up, very small, like something being put away.' },
  sablehand: { wake: '“I have read your vow,” says Sable. “Did you ever read ours? I will mind what the lantern casts. Who is minding it, Warden? You?”', fall: 'Sable sits down against the wall. “It had nobody,” she says. “It had nobody at all.”' },
  theshadow: {},
  captcast: { wake: 'The Captain\'s Shadow is counting under its breath. It gets to twelve, and starts again.', fall: '"Twelve," says the Captain\'s Shadow. "All here." And it puts the axe down.' },
};

// ============================================================================================================
// 6. THINGS YOU CAN ASK PEOPLE
// ============================================================================================================
// after / before: quests that must be finished / not yet finished. 
export const TOPICS = [
  { npc: 'maren', ask: 'Who lit the first lantern?', text: 'A woman on the hill where the watchtower stands. She had a child out in the dark, and she wanted him to see the way home. That is the whole tale, the way I had it.\nThere used to be another line at the end. My grandmother would start it, and look at the window, and stop.' },
  { npc: 'maren', ask: 'What was the other line?', after: 'nl_stays', text: '"She lit it, and he saw her, and so did something else."\nI asked her once why she kept that to herself. She said a story for children ought to finish one line before the end.' },
  { npc: 'pip', ask: 'What is the Order of Night Lanterns?', after: 'nl_wicks', text: 'The people who lit all this! In the stories they walk at night with lanterns, and nothing can touch them. Gran said they were real, and that they fell out.\nI said, over what? She said, over what a lantern is for. Which seemed silly to me. It is for seeing with. Isn\'t it?' },
  { npc: 'pip', ask: 'Which half would you join?', after: 'nl_table', text: 'Oh, the Dawnward. Definitely. Gold cloak and everything.\nOnly, I like it when I have lit the last post and I turn round, and the wood is all dark, and it is just me and it, and we both sort of nod. That is not very Dawnward, is it?' },
  { npc: 'corwin', ask: 'Tell me about Ada.', after: 'nl_table', text: 'She would walk out at night with one shutter closed and come back smelling of clover, and tell me where the foxes had been. I would say, one day you will break your neck. She would say, one day you will see an owl.\nI did see one, the spring after she went. I had forgotten my lantern.' },
  { npc: 'corwin', ask: 'Who was right, you or her?', after: 'nl_ninth', text: 'We never found out. That is not the sad part. The sad part is that it stopped.' },
  { npc: 'wenna', ask: 'What do you make of the Shadow?', after: 'nl_panes', text: 'I make it a cup of tea, most nights, and it goes cold, and I drink it in the morning.\nDo not look at me like that. If something is going to stand in my corner, it can have a cup of tea.' },
  { npc: 'ilse', ask: 'Do you ever doubt the vow?', after: 'nl_vow', text: 'Every night around four. Then somebody knocks, half frozen, and says they saw the light, and I stop doubting until the next night.\nBut I will tell you something. When I sit with the dying, I turn the lamp down. Nobody taught me that. They ask for it.' },
  { npc: 'ylva', ask: 'Why help the dark?', after: 'nl_hush', text: 'Put a seed on a windowsill, in the sun, and see what you get. Then put one in the ground, where it is black, and wait.\nPeople think I love death. I love what comes up.' },
  { npc: 'ylva', ask: 'What has it been asking you for?', after: 'nl_hush', text: 'At first, a little quiet. Then one lamp. Then a road. It never pushes. It says, "Only if you think it is right." And I found I had begun to think so before I had finished thinking.\nI said no to it last week. It was so gracious about it that I have not slept since.' },
  { npc: 'brannoc', ask: 'Do you trust the Order?', after: 'nl_vow', text: 'I trust the gold ones to turn up and the grey ones to tell me the truth. I would like one, just one, who did both.' },
  { npc: 'ostrava', ask: 'Did you know Skaldrun before?', after: 'nl_captain', text: 'He taught me to hold this gate. "Never let the lamp go out, Ines." I must have heard it a thousand times.\nNobody ever told him what to do if it did.' },
  { npc: 'ysmay', ask: 'Are you Dawnward?', after: 'nl_snuffer', text: 'To the bone. One lantern, one door, all my life. I was proud of how little I had seen of the world.\nI have been wondering lately what I would have done if someone had come to that door and asked, politely, whether the people inside could have the light out for an hour. I think I would have said no. I think I would have been very pleased with myself.' },
  { npc: 'doran', ask: 'Do vampires serve the Shadow?', after: 'nl_snuffer', text: 'They think it serves them. That is how it likes it.\nA thing with no hands does very well out of people who believe they are in charge.' },
  { npc: 'tull', ask: 'Does anyone else know?', after: 'nl_half', text: 'Cobb does. He has never said a word. He just leaves me an eel on Fridays.\nI expect half the Order lives like this, you know. Swearing one thing at the altar and doing the sensible thing at the water\'s edge.' },
  { npc: 'orvel', ask: 'You cast no shadow, Abbot.', after: 'nl_vows', text: 'No. I gave it back, the night the water came. It seemed the least I could do.\nIt is a curious way to be. Nothing behind me, and nothing much ahead. I do not recommend it. If you have a shadow, keep it. It only means that you are standing in some light.' },
  { npc: 'orvel', ask: 'What did the Shadow want?', after: 'nl_vows', text: 'We never heard. The door came in just as it drew breath.\nI have had a hundred years to think about that breath. I believe it was going to say thank you.' },
  { npc: 'halim', ask: 'Would you let the lantern go out?', after: 'nl_awake', text: 'No. Never. Please do not ask me again, because the second time I might say yes, and lie down right here on the step.' },
  { npc: 'saffa', ask: 'What do they say of the Order here?', after: 'nl_awake', text: 'That it is a fine thing for people who live where it is dark. Out here a shadow is where you put your baby and your water. Nobody in Dunehold has ever cursed one.' },
  { npc: 'nadira', ask: 'Is the well afraid of the dark?', after: 'nl_awake', text: 'The well is the dark. It is forty fathoms of it, and it has kept us alive for a thousand years. We say good night to it. Do they not do that, where you come from?' },
  { npc: 'mara', ask: 'What killed the thing in the Bonefield?', after: 'nl_awake', text: 'I thought it was hunger. Then I looked at the eyes. The sockets are enormous. It was made for the night, Warden, and somebody took the night away.' },
  { npc: 'lin', ask: 'Why did you join the cult?', after: 'nl_mirrors', before: 'an_3', text: "You would ask that.\nI wept every night, and I could not have told you what for. They said that there need never be another night. It was the kindest thing anybody had said to me. That is how it is done, you know. Nobody is ever recruited by a monster. It is always somebody being kind." }, // she does not know yet whom she lost: see the story "Anything but Why"
  { npc: 'lin', ask: 'Why did you join the cult?', after: 'an_3', text: "I had a little girl. That is why. Now I can say it.\nThey took her name so gently that I thanked them for it. Nobody is ever recruited by a monster, Warden. It is always somebody being kind." },
  { npc: 'tamsa', ask: 'What do you see for me?', after: 'nl_under', text: 'A stair. A lantern. Three people talking at once, each of them half right.\nAnd you, looking at your own hand on the shutter, and knowing already what you will do.' },
  { npc: 'aldreth', ask: 'Why drive back the dark?', text: 'Because I have carried people out of it. Some of them were breathing.\nMy brother talks about shape and meaning. I am sure that it is all very beautiful. I have never yet pulled a meaning out of a snowdrift at four in the morning.' },
  { npc: 'aldreth', ask: 'Were you and Vesper close?', after: 'nl_roll', text: 'He could not sleep in the dark. I used to sit on the end of his bed and hold the lantern until he dropped off. I told him there was nothing there. I told him every night.\nAnd then he grew up and went to ask it. I suppose he had to find out which of us was lying.' },
  { npc: 'aldreth', ask: 'How are you, Marshal?', after: 'nl_confess', before: 'nl_noon', text: 'Upright.\nI keep starting to be angry with him, and then I remember her thumb in that wax. She was not dragged away. She was going to visit her uncle. I do not know what to do with that. So I am doing something else.' },
  { npc: 'aldreth', ask: 'You helped it, in the end.', after: 'nl_noon', before: 'nl_shadow', text: 'Yes. I gathered every light in the land and carried it to the thing\'s own front door, and I felt so sure.\nIf I ever tell you again that I am certain, Warden, sit on me.' },
  { npc: 'vesper', ask: 'Why help the Shadow?', text: 'If you broke a man\'s leg, would you call him wicked for limping? We gave it an edge. We gave it a name. It was everything, and we made it something, and it has hurt ever since.\nAnd without it, what is your lantern for? A light with nothing around it is not a light. It is just blindness, in white.' },
  { npc: 'vesper', ask: 'What does your sister get wrong?', after: 'nl_marshal', text: 'She thinks that I do not love people as much as she does.\nWhat she gets right is that people get hurt when I am clever. I would take it kindly if you did not tell her I said so.' },
  { npc: 'vesper', ask: 'Can you live with it?', after: 'nl_confess', before: 'nl_noon', text: 'I do not think that I am meant to. I get up. I trim the wick. I go and find something that is frightened, and I sit with it.\nLinnet wrote me eleven letters. I have only ever been able to open ten.' },
  { npc: 'vesper', ask: 'Did it lie to you?', after: 'nl_noon', before: 'nl_shadow', text: 'Never once. That is what I would warn people about. It said, "If they went out, I could rest." I heard, "and then all would be well." It let me hear it.' },
  { npc: 'vesper', ask: 'What was in the last letter?', after: 'nl_shadow', text: 'I opened it on the stairs. It says, "Dear Uncle, Mother is wrong about you, and you are wrong about her, and I am coming on Thursday to tell you both. Leave a light on. Not too much of one."' },
  { npc: 'osanne', ask: 'Pip Wickhollow says hello.', text: 'There is still a Wick? In the village? And he lights the lamps?\nOh, that is nice. Is he warm enough? Tell him to wear a hat. No. Tell him ... tell him I can see them from here. I always could.' },
  { npc: 'osanne', ask: 'What is the Shadow, really?', text: 'It is what stands behind my boy, when I hold up the light. That is all. I never could have one without the other.\nI did not mind it, really. It has the same ears.' },
  // --- the Duskward, one in every part of the land ---
  { npc: 'sable', ask: 'What do you want?', text: 'The same as you. An end to it. You think that it ends when the last corner is lit. I think that it ends when the last lamp is out and it can finally lie down.\nOne of us is a monster, Warden. I have looked at it from both sides, and I sleep very well.' },
  { npc: 'sable', ask: 'Does Vesper know what you do?', after: 'nl_panes', text: 'Vesper sits with it and holds its hand. It has not got a hand. That is the whole trouble with Vesper.\nHe taught me that it was in pain. Then he was surprised when I went and did something about it.' },
  { npc: 'sable', ask: 'A girl died on that road.', after: 'nl_linnet', text: 'I know. I was carrying the ladder.\nI was seventeen. He never put out another road by himself after that. So who do you suppose has been doing it?' },
  { npc: 'sable', ask: 'You could still stop.', after: 'nl_dawn', text: 'You lit the abbey. I saw it from nine miles off. Do you know what I heard? It screamed, Warden. Not a big scream. The kind you make into a pillow.\nNo. I could not still stop.' },
  { npc: 'merle', ask: 'What is wrong with a lamp?', text: 'One? Nothing. I have one. It is the next four hundred I mind.\nYou lot never put up a lamp and think, there, that is enough. You think, look, now I can see where the next one goes.' },
  { npc: 'merle', ask: 'The Dark Mile is lit again.', after: 'dk_downs', text: 'So I see. So everybody sees, for miles. I had a lad up there who had never seen the Milk Road, and he was crying, it was so lovely, and then: clunk. Lamp.\nTwo carters in a pond. Yes. I know. I took them some soup.' },
  { npc: 'dob', ask: 'Is the ground really against lamps?', text: 'Lads take a lamp down, they look at the lamp. Lads go down dark, they listen. Rock talks before it falls. You cannot hear it over all that looking.' },
  { npc: 'dob', ask: 'A man walked off the spoil heap.', after: 'dk_quarry', text: 'Aye. I put those lamps out, and he walked off the edge. I went to see him. Brought him a pie.\nI do not say that we get everything right, Warden. I say we have got a point.' },
  { npc: 'sedge', ask: 'What are the wisps?', text: 'What is left when a lamp goes out and nobody comes. They are the only little lights that ever learned to live in the dark. You would think both sides would be pleased.\nTamsin puts up a lamp and they fly straight at it, poor things. By morning there is one less.' },
  { npc: 'sedge', ask: 'The path has to stay lit.', after: 'dk_fen', text: 'I know about the Miller\'s boy. I was the one who pulled him out.\nI did it in the dark, mind you. I knew where he was. I could hear him. You keep your path. I will be about.' },
  { npc: 'torvin', ask: 'Do you serve the Shadow?', text: 'Serve it? No. I keep it company in the winter. It gets so little of that from your side.\nYou people treat a long night like a burglar. Up here it is just the season. The bears manage.' },
  { npc: 'torvin', ask: 'They knocked at the gate in a snowstorm.', after: 'dk_ridge', text: 'And they were let in, and fed. That is what a gate is for. And then they put your lamps out, and that is what we are for. Halvard was very hurt about it.\nI told them to do the washing-up. I hope that they did.' },
  { npc: 'una', ask: 'Why does a midwife side with the dark?', text: 'Nine months, Warden. In the dark, in the warm, not seen by anybody, turning into someone. You did that. Everyone you have ever met did that.\nAnd then some fool holds up a lamp and says, "Welcome to the world." As if you had not been in it.' },
  { npc: 'una', ask: 'You know what happened on that road.', after: 'nl_linnet', text: "Mine was the last door she knocked on. She came in to warm her hands, and she had one side of her lantern closed, and frost on the glass, like ferns. She said that she was going to see her uncle. I said, mind the bend.\nI have argued for the dark all my life, and I still do. But I keep a candle in the window on that side of the house, and I do not discuss it." },
  { npc: 'wynn', ask: 'Why did you put out the fire?', text: 'Third watch. Snow. You sit there and you feed it, and feed it, and it eats everything you have got, and past the edge of it there is something standing. Not coming in. Just standing there, like it had been told to wait outside.\nI thought, how long has it been out there? That is all I thought. And my hand did it.' },
  { npc: 'wynn', ask: 'Would you do it again?', after: 'dk_gate', text: 'I peel potatoes now. I think about it over the potatoes.\nIf something had come over that wall, I would have killed nineteen people for being polite to the weather. I know that. And I still wonder if it was cold.' },
  { npc: 'nettie', ask: 'Surely people matter more than eels?', text: 'Spoken like someone who has had their supper. What do you think that people are made of? Up here it is eel.\nThe dark feeds this town. It always has. You will notice that nobody ever built it a shrine.' },
  { npc: 'nettie', ask: 'The causeway is staying lit.', after: 'dk_mire', text: 'So Maudrey tells me. And how many are we this week? All of us. Yes. I can count.\nI am still right about the eels.' },
  { npc: 'morwen', ask: 'What is in the library?', text: 'Every question the Order was too busy to ask. "What does it want?" "Does it sleep?" "Who was it before?" That last one has only got one page, and someone has torn it out.\nThe Dawnward had a library too. It was all oil bills.' },
  { npc: 'morwen', ask: 'The abbey is lit again.', after: 'nl_dawn', text: 'It is. I hated it for about an hour. And then I found my old seat, in the choir, on the grey side. It still has my name scratched in it. I have not been able to see that for years.\nDo not look so pleased with yourself.' },
  { npc: 'kasim', ask: 'You sell shade?', text: 'The Dawnward sell oil, and nobody laughs at them! What is shade? It is the Shadow, my friend, working for a living. It keeps your water cool. It keeps your baby alive. And at night you put up a big lamp and you call it names.' },
  { npc: 'kasim', ask: 'Raiders came in under a dark wall.', after: 'dk_dune', text: 'Yes. Those lamps. I told them, not the wall lamps, my friends, never the wall lamps. Nobody listens to a man who sells shade.\nFine. You may have the wall. The rest of the desert I am still negotiating.' },
  { npc: 'ibbi', ask: 'What do you want from us?', text: 'One night! One! All the lamps in Palmwell, out, from dusk until the owl. The palms will do the rest. I have asked Nadira every spring for ten years, and every spring there are snappers, or children, or both.' },
  { npc: 'ibbi', ask: 'Did you ever get your dark night?', after: 'nl_under', text: 'The night after that thing went over! It was so black, I walked into my own donkey! And in the morning, Warden, look. Look up. Those are flowers.\nI do not know what you let out of that crater. If you see it, tell it the dates are on me.' },
  { npc: 'tallis', ask: 'What do you sing about?', text: 'Whatever is down there. You sing a line in the dark, and it comes back to you from the far end, only lower. The old lads say that is the echo. The old lads say all sorts.\nIt is always in tune. I will say that for it.' },
  { npc: 'tallis', ask: 'There are scorpions in that pit.', after: 'dk_red', text: 'There are. They glow in the dark, you know. Blue as anything. The only time you cannot see a scorpion is when some helpful soul turns on a lamp.\nGarrick does not want to hear it. We got Sundays out of him, though.' },
  { npc: 'selim', ask: 'What was in the mirror?', text: 'Light. Only light. They tell you to look until there is nothing else in you. One day there is not.\nPeople ask me if I live in darkness now. No. That is the horror of it. I live in noon. I would give anything for the dark.' },
  { npc: 'selim', ask: 'Do you hate the Dawnward?', after: 'nl_mirrors', text: 'I hear a great deal, now. I heard your Marshal stand in front of those stones for an hour, and I heard her breathing change.\nI do not hate her. I know that breath. It is the one you take before you look straight at something and stop looking at anything else.' },
  { npc: 'grette', ask: 'What do you do in the caves?', text: 'I put things back. Somebody goes in with a torch, and the bats leave, and the moss dies, and the troll wakes up in a temper. I go in after and make it dark again, and everybody settles down.\nThen in come your lot, with a torch.' },
  { npc: 'grette', ask: 'There were Duskward down in the hollow.', after: 'nl_snuffer', text: 'Sitting in front of the big door, were they? They do that. They think that if they keep the lamps out, whatever is behind it will sleep. Half the time they are right.\nThe other half, along you come.' },
];

// ============================================================================================================
// 7. HOW PEOPLE GREET YOU AS THE STORY MOVES (the last line that fits is used)
// ============================================================================================================
export const GREETINGS = [
  { npc: 'maren', after: 'nl_wicks', text: 'Pinched, he says. By an order out of a nursery rhyme. I would laugh, but my grandmother never did.' },
  { npc: 'maren', after: 'nl_stays', text: 'Every lantern in the vale is lit, thanks to you. I have started keeping one in the window. Old habits. Other people\'s, but still.' },
  { npc: 'maren', after: 'homecoming', text: 'You have seen more of this land than anyone I ever knew. Sit a while. Tell me about the two with the lanterns. Are they speaking yet?' },
  { npc: 'maren', after: 'nl_noon', text: 'Mind the step. I know. There is nothing to see it by.' },
  { npc: 'maren', after: 'nl_end', text: 'Bright as noon out there, and it is past ten. I have hung thicker curtains. Come in, dear, come in.' },
  { npc: 'pip', after: 'lanterns', text: 'Every lantern on my posts is shining. I polished them twice. Well, three times.' },
  { npc: 'pip', after: 'nl_stranger', text: 'He told you? He just told you? I had a whole speech ready about catching him. It had a pause in it and everything.' },
  { npc: 'pip', after: 'nl_noon', text: 'I have tried every match in the box. They burn fine. The wicks just look at me.' },
  { npc: 'pip', after: 'nl_end', text: 'I am out of a job, nearly! They never go out! I go round and polish them, and they sort of hum.' },
  { npc: 'ysolde', after: 'nl_stays', text: 'I have tracked everything that walks in this vale. That is the first thing I ever met that left a trail with no feet.' },
  { npc: 'hedda', after: 'nl_table', text: 'Same rooms as last time for those two, and still at opposite ends of the hall. I put the salt halfway, so that one of them will have to ask.' },
  { npc: 'corwin', after: 'nl_table', text: 'Evening. I left the shutter closed on one side tonight. Just to see. It is not so bad.' },
  { npc: 'wenna', after: 'nl_panes', text: 'Oh, it is you. Sit. Not there, that is where it sits.' },
  { npc: 'ilse', after: 'nl_vow', text: 'The Marshal ate something. Half a bowl. I am counting it as a miracle.' },
  { npc: 'ylva', after: 'nl_hush', text: 'Softly, please. They have only just gone off.' },
  { npc: 'ylva', after: 'nl_end', text: 'It is the last properly dark place in the north, now. We get owls from miles around. I have asked for nothing else. You people can have the roads.' },
  { npc: 'ysmay', after: 'nl_snuffer', text: 'I look at the wick every hour now. Not because I think that it will go out. Because I think I ought to look at it.' },
  { npc: 'tull', after: 'nl_half', text: 'Ah, my colleague! Half bright this evening, thank you, and how are you?' },
  { npc: 'orvel', after: 'nl_vows', text: 'You came back. Most people, once they have heard it was their own fault too, find that they are busy.' },
  { npc: 'halim', after: 'nl_awake', text: 'Still burning. Still here. One of us is going to have to blink.' },
  { npc: 'halim', after: 'nl_end', text: 'It burns by itself now, all night long. I slept, Warden. I slept until noon, and nothing happened.' },
  { npc: 'lin', after: 'nl_mirrors', text: 'I have started sitting outside after sunset. A little longer each night. It gets easier. So they tell me.' },
  { npc: 'aldreth', after: 'nl_marshal', text: 'Warden. Shutters open.' },
  { npc: 'aldreth', after: 'nl_vow', text: 'You found me by the fire. I am not cold. I am only sitting near it.' },
  { npc: 'aldreth', after: 'nl_confess', text: 'We came by separate boats, and we did not wave.' },
  { npc: 'aldreth', after: 'nl_dawn', text: 'Shutters open. You took the vow twice, now. I only ever managed it the once.' },
  { npc: 'aldreth', after: 'nl_noon', text: 'Do not be kind to me. There is no time.' },
  { npc: 'aldreth', after: 'nl_end', text: 'Not one lost, Warden. I count them in every morning. My brother counts the stars, and reads me the total over breakfast, as if it were a bill.' },
  { npc: 'vesper', after: 'nl_ask', text: 'You came back, and in the evening, too. That is good manners. Mind the candle, it has had a long day.' },
  { npc: 'vesper', after: 'nl_panes', text: 'Quietly, if you would. This is one of the few places left where nobody is shouting at it.' },
  { npc: 'vesper', after: 'nl_confess', text: 'She looked at me, across the water. She did not look away first. I have been living on that.' },
  { npc: 'vesper', after: 'nl_dawn', text: 'You lit the abbey. I asked the drowned to forgive you. They said that it was rather nice to see each other.' },
  { npc: 'vesper', after: 'nl_noon', text: 'I can feel it, over the hill. It is not even gloating. It is just holding its breath.' },
  { npc: 'vesper', after: 'nl_end', text: 'I still think that five is too many. I say so every evening. She says, "Noted," and passes the bread. It is the happiest argument I have ever had.' },
  // --- the Duskward ---
  { npc: 'vesper', after: 'nl_roll', before: 'nl_stays', text: 'A gold pin. Well. She asks very nicely, does she not? I will not pretend that I am not sorry. Sit down anyway. We are allowed to like each other.' },
  { npc: 'sable', after: 'nl_ninth', text: 'So you are the one who has been lighting them again behind me. Do you know how many I did last night? Do not tell me yours. I would only have to start over.' },
  { npc: 'sable', after: 'nl_panes', text: 'You climbed a mountain to put a light on the top of it. I followed you up. Guess what I did on the way.' },
  { npc: 'sable', after: 'nl_linnet', text: 'This road. You would pick this road. Go on, then, say it. Everybody does.' },
  { npc: 'sable', after: 'nl_captain', text: 'A hundred years this lamp has been dead, and nobody in the crypt has complained. I call that a reference.' },
  { npc: 'sable', after: 'nl_confess', text: 'He told her, then. He told her, and now he feels better. I hope that it was worth it. I still have forty lamps to do before morning.' },
  { npc: 'sable', after: 'nl_dawn', text: 'Too bright down here to think. Look at it. This is what you want everywhere, is it? This?' },
  { npc: 'sable', after: 'nl_awake', text: 'Your Marshal is collecting flames in jars. Taking them down off the walls, one after another, all the way from the north. She is better at my job than I am. Nobody is going to thank me for telling you that.' },
  { npc: 'sable', after: 'nl_mirrors', text: 'It is nearly over. Can you not feel it? It has gone so quiet. Go home, Warden. Say good night to somebody.' },
  { npc: 'merle', after: 'nl_noon', text: 'Every star. All of them, all at once. I ought to be happy. Why am I not happy? Warden, put one back. Just one.' },
  { npc: 'dob', after: 'nl_noon', text: 'Well, I got what I wanted. I cannot hear the rock. I cannot hear anything.' },
  { npc: 'sedge', after: 'wisps', text: 'You snuffed some of them. I heard. I had names for those ones. I am not going to shout. I am going to tell you the names.' },
  { npc: 'sedge', after: 'nl_noon', text: 'The wisps have gone. All of them. Even they went out. It was not meant to be everything.' },
  { npc: 'torvin', after: 'nl_noon', text: 'This is not winter. I know winter. Winter has a spring in it.' },
  { npc: 'una', after: 'nl_noon', text: 'I have a mother due tonight, and I cannot see my own hands. There. I said it. Are you pleased?' },
  { npc: 'wynn', after: 'dk_gate', text: 'Kitchen duty. She asked me why, in the end. I do not think that she liked the answer. But she asked.' },
  { npc: 'wynn', after: 'nl_noon', text: 'It is not standing outside any more, Warden. It came in.' },
  { npc: 'nettie', after: 'nl_noon', text: 'Black as your boot out there, and not one eel. Not one. They are all lying on the bottom. They are frightened.' },
  { npc: 'morwen', after: 'nl_vows', text: 'So Orvel told you who sank us. All of us, he says. That is very like him. I had been so sure that it was them.' },
  { npc: 'morwen', after: 'nl_noon', text: 'I have sat in the dark for sixty years, asking it questions. Tonight it is all around me, and there is nobody in it. That is not what I meant. That is not what any of us meant.' },
  { npc: 'kasim', after: 'nl_noon', text: 'Shade, shade everywhere, and not a customer to stand in it. It is worth nothing, friend. You need a sun to sell shade.' },
  { npc: 'ibbi', after: 'nl_noon', text: 'One night, I said. One. When does it stop?' },
  { npc: 'tallis', after: 'nl_noon', text: 'I sang a line into it this evening. It did not come back.' },
  { npc: 'selim', after: 'nl_noon', text: 'They tell me it is dark. I am sorry. I would have liked to see that.' },
  { npc: 'grette', after: 'nl_noon', text: 'Went down to check on the fish. They cannot see, so they did not know. They came right up to my hand, though. They never do that.' },
  { npc: 'merle', after: 'nl_end', text: 'Too many. Far too many. I have written to your Marshal. But she moved the one by my window, so that I can see the Plough. I am writing to her again tomorrow.' },
  { npc: 'dob', after: 'nl_end', text: 'Lamps back on. Headache back on. Never been so glad of a headache. Do not tell Pike.' },
  { npc: 'sedge', after: 'nl_end', text: 'They came back, every one of them, and brought some friends. You are still wrong about lamps. You were right about that one.' },
  { npc: 'torvin', after: 'nl_end', text: 'A good, long, ordinary night, with a morning on the end. You see? That was all I ever wanted. Now turn that one down a bit.' },
  { npc: 'una', after: 'nl_end', text: 'It was a girl. She yelled at the lamp. I told her mother, that one is ours.' },
  { npc: 'wynn', after: 'nl_end', text: 'I am back on the wall. I keep the fire in. And I wave, now and then, at whatever is past the edge of it. Where it is meant to be.' },
  { npc: 'nettie', after: 'nl_end', text: 'Eels are running. Lamps are lit. I do not understand it and I will not be drawn on it. Here, have a pie.' },
  { npc: 'morwen', after: 'nl_end', text: 'I found that missing page. It was in the Dawnward stacks, behind the oil bills. "Who was it before?" It says, "Nobody. We were the first people it ever met." I have been thinking about our manners.' },
  { npc: 'kasim', after: 'nl_end', text: 'Business has never been better! The sun is out, the lamps are lit, and everybody wants to stand next to something. I still say that you are wrong. But buy an hour, you look hot.' },
  { npc: 'ibbi', after: 'nl_end', text: 'Dates! Look at them! And Nadira gave me one night a year, in writing. One! I am going to win the other three hundred and sixty-four.' },
  { npc: 'tallis', after: 'nl_end', text: 'It is singing back again. A bit further off than it used to be. Still in tune.' },
  { npc: 'selim', after: 'nl_end', text: 'Someone sat down beside me last night, on my left, where there is no lamp. It did not say anything. Neither did I. It was good company.' },
  { npc: 'grette', after: 'nl_end', text: 'You lit the roads, and you left me the caves. I can live with that. So can the fish.' },
  { npc: 'aldreth', after: 'ls_7', text: "Shutters open, Warden. Alder is teaching me to say thank you to them. I feel ridiculous. I have not missed an evening." },
  { npc: 'vesper', after: 'ls_7', text: "Alder and I are writing a book of manners for lamplighters. We are stuck on the first page. We cannot agree on who should be named first, and each of us insists that it is the other one." },
];

// ============================================================================================================
// 8. NEW WORDS FOR QUESTS THAT WERE ALREADY THERE (what you do in them has not changed)
// ============================================================================================================
export const REWRITE = {
  // --- Mossbrook Vale ---
  tusks: { done: 'The farmers are already singing about you. Badly, but with feeling. Take this jerkin. It belonged to my late husband, and it never fit him either.\nIt is not only boars, you know. Beasts do not break fences for turnips. Something is frightening them out of the wood at night.' },
  lanterns: { offer: 'My lanterns are going out. Three hundred years this village has kept them, and they are going out on my watch! And some small grabby thing has been carrying them off and dropping them all over the Glowcap Wood, north-east up the road.\nThey still glow a little, so you can spot them between the mushrooms. Could you bring five back? Walk up to one and tap Pick up.',
    done: 'Oh, they are not even cracked! You have a gentle hand for someone carrying that much sword. Here, my spare charm. It is lucky. Mostly.\nFunny. The oil is still full. So why did they go out?' },
  thieves: { done: 'Eight! My lanterns can sleep easy tonight. So can I. Take these, I saved up all my tips from the inn.\nI asked one of them why, you know. A grubber. I said, why my lanterns? And it pointed behind me. There was nobody there. Just my shadow.' },
  signals: { done: 'I can see them from the inn window! Four little stars on the roads. You are a natural lamplighter.\nMy gran used to say every lantern is a promise. Somebody was here, and they thought about whoever comes next.' },
  wolves: { done: 'Seven! The Rise is quiet for the first time in weeks. Take my old brigandine. It has turned more teeth than I can count.\nThey were not hunting, Warden. I read the tracks. They were running from something, and whatever it was did not leave any.' },
  beacon: { offer: 'Grubbers stealing lanterns, wolves on the Rise. Something is stirring the whole vale, and it likes us better in the dark. In the old days the beacon at the watchtower north of here burned every night. That hill is where the first lantern was ever lit, or so the tale goes.\nClimb up and light it again. Let us see what does not like it.',
    done: 'I saw it from my window. The whole vale did. And I saw something else in its light: the brambles in the hollow to the north-east are moving. All the shadows in the vale were pointing the same way, and it was not away from the beacon.\nWe are not done yet, Warden.' },
  stillwater: { done: 'The boats were out at dawn today. Old Hessa sent you a fish. I kept the fish. Take this instead.\nHessa says the lurkers only came up on the nights when the lake road lantern was dark. Every time. As if they had been told.' },
  mirelights: { done: 'You did it! The Sunkmire looks almost friendly from the hill now. Almost.\nI counted the lurkers tonight, out past the lights. They were just sitting there, all in a row, right on the edge of the dark. They looked a bit sad, if I am honest.' },
  hollowroad: { done: 'The last post is lit! You can see the whole hollow from the road now. Here, take my best lantern charm. It has never let me down.\nWarden? When it caught, I saw Rootjaw\'s shadow on the hill. He was asleep. It was not.' },
  rootjaw: { offer: 'Old Rootjaw. A tree that learned to hunger, asleep in Bramble Hollow since before the lanterns were lit. He is not clever. He did not plan this. But when the lights went out, something bent down and spoke in his ear, and he has been hungry in our direction ever since.\nGo north-east past the Glowcap Wood. Clear his rootlings first. When he raises his roots to slam, step out of the red ring.' },
  aftermath: { done: 'The vale is quiet. Truly quiet. Take this bow-string charm I braided. Hunters only give these to hunters.\nBut I have stopped hunting at dusk. There is a moment when the light goes and every shadow in the wood gets longer at once, all together, like something breathing in.' },
  roadsouth: { offer: 'The vale is safe, Warden, but it is not only our lanterns that went dark. It is every road I have a letter from. Hedda Brightwater keeps the inn at Wayrest, south of Hollowmere on the road past the farm. She has written twice asking for help.\nTake her my answer: you.' },
  // --- the downs, the quarry, the fen ---
  moths: { done: 'My guests are back on the porch. You should hear them telling the story. You are seven feet tall in it.\nOne of them asked me why moths would hate a lantern. I said they do not. They love it. That is what is so awful about them.' },
  ninefold: { offer: 'My grandmother said the Order of Night Lanterns raised the ninefold stones, back when there was such a thing, and that they once kept the moths away. Touch the old marks on three of them and say the words: Light, stay. That is all. Probably.',
    done: 'I saw a light flash over the hill! Grandmother was right. Do not tell her I doubted.\nShe always said there were two halves to those words, mind. "Light, stay." And then something else, quieter, that she had to say to the ninth stone. She never told me what.' },
  bluebells: { offer: 'Stonebells grow only around the ninefold stones. My wife Ada loved them. She used to go up there in the evenings with her lantern half closed and sit. It has been a year today. Would you pick me five? I would go, but the moths...' },
  nightwatch: { done: 'Peace and quiet at last. You are always welcome at my fire.\nAda used to say a night watch is not there to stop the night. It is there to keep it company.' },
  whitehart: { done: 'I never thought I would see it fall. It was a beautiful beast, but it was a killer. Take this, carved from one of its antlers.\nDid you notice? White as snow, that hart, and it had the blackest shadow I ever saw. As if the one had been taken out of the other.' },
  lamps: { done: 'Lit and working. My lads say thank you. They would say it themselves, but they are shy.\nThey did not drop these because of the beetles, by the way. They told me last night. They dropped them because the lamps went out, all five, one after another, coming down the tunnel toward them.' },
  orders: { done: 'Signed by Knox Varrow. He used to work this quarry, before Pike fired him for stealing. But read the bottom. "He says to leave the grain and take the lamp oil. All of it."\nWho robs a cart for lamp oil? And who is "he"? Take this charm, it was folded in the letter.' },
  knox: { done: 'Finished, is he? Good. I fired that man for stealing, and I would do it again.\nThe lads found his stores. Four hundred barrels of lamp oil, and not one drop burned. He was not selling it, Warden. He was just making sure that nobody else had it.' },
  k_shamans: { done: 'Ahh. Listen to that. Nothing at all. Beautiful.\nI wrote down the words, for a laugh. "Big Dark behind the chair, Big Dark, tell us where." It rhymes. I did not laugh as much as I thought I would.' },
  k_king: { offer: 'Gnawbert, the Rat King. Fat as a feast-day goose, wearing a golden crown three sizes too big, sitting on a throne of stolen junk with a cheese wheel on top. Laugh if you like, but do not let him hit you with that sceptre.\nAnd have a look behind the throne for me. They leave the best of the loot there, in the dark, and it never gets touched. That is not like rats. Rats do not do offerings.' },
  wisps: { offer: 'Marsh wisps lead travelers off the paths and into the deep water. Old Wenna says each one is a lantern that nobody put out properly. I say they are a menace. Six of them, at the south edge of the fen. Snuff them out.' },
  wisplights: { done: 'No more faces at the window. Thank you, dear. Here, my old fen coat. It has never let water in.\nThey were not trying to frighten me, you know. They kept coming to the glass because my lamp was lit. Everybody wants to come in by the fire.' },
  totems: { done: 'The water already looks calmer. The old ones knew what they were doing.\nThat slime, though. I put some on a rag by the lamp. It has no color. It is not black at all. It is just that the light does not come back out of it.' },
  bogmaw: { done: 'Bogmaw is gone. The water is already clearing. Take this, it was pulled from his gullet, and I cleaned it. Twice.\nThere were eleven lanterns in there with it. He had been eating them. What does a toad want with a lantern?' },
  northletter: { offer: 'Aldous Pell, the trapper at Frostwatch Lodge, sent a frozen bird with a note. Something terrible is coming down from the ridge, and it comes at night, and it puts the fires out as it comes. He needs a fighter.\nGo north, Warden. And take a spare wick.' },
  // --- Frostwatch and the snow ---
  braziers: { offer: 'Old braziers line the path to the den. My Order set them there. When they burn, the cold beasts keep away. Light four of them.\nYou do not need to say anything when you do it. We used to. "I will stand beside it until morning." But only if you mean to.' },
  wardstones: { done: 'I felt the stones wake from here. He knows you are coming now. Be ready.\nHe is only an old wolf, and an old winter. But something has been whispering to him all night long, just past the edge of the firelight. I heard it. It sounded so reasonable.' },
  homecoming: { offer: 'Go home, Warden. Elder Maren will want to hear it from you. From the downs to the ridge, the roads are open. Tell her that. And tell her to keep a lamp lit. It got up when he fell, you know. The dark behind him. It got up and went north.',
    done: 'You have walked the whole land, Warden. The downs, the quarry, the fen, the ridge. Every lantern is lit, and every road is open. Hollowmere will sing about you for three hundred years.\nNorth, you say. It went north. Then you had better eat something, and I had better find you a warmer coat.' },
  b_signal: { done: 'I can see the line of them from the wall. Five little sparks reaching north. Good work.\nTwo of my guards swear that a sixth one lit itself, far out on the ice, and moved about for a while. Somebody walking with a lantern, they say. A young woman. Then they say it was the ale.' },
  t_lamps: { done: 'Four lamps on the ice. It looks like a village again. Maybe the others will come back.\nMy uncle always kept a fifth, with a tin side turned to the water, so as not to scare the fish. He said that a good light knows when to look away.' },
  h_rimeling: { done: 'Eight shattered. The frost is retreating from the shelf. Thank you, child.\nCold is not a thing, you know. My mother taught me that. It is only what is left when the warmth has gone out. So who is it that has been walking about in it?' },
  m_lamps: { done: 'Now that is a road a trader can love. Five little lights all the way home.\nThere is a sixth hook, at the bend. Nobody hangs a lamp on that one. The Marshal\'s girl went missing there, eleven winters back. We just walk past it quickly.' },
  y_lamps: { offer: 'Each barrow has a lamp at its door. Low, and shuttered on the inside, so that the sleepers do not have to look at it. When those lamps burn, the dead stay in. Five have gone out. Light them.' },
  y_zealots: { offer: 'I know who robbed the barrows. The Rimecult. People come to them half dead with cold, or grief, and are told they can stop feeling it. All they have to do is give up their fire. They camp at the cairns northwest of here. Six of them, Warden.' },
  y_sigils: { done: 'These are not prayers. They are orders. Someone called Skaldrun is leading these people. Look at the mark, though. A sun with a line scratched through it.\nI know that sun. That is the mark of the Dawnward.' },
  y_king: { offer: 'The Barrow King was the greatest of the old rulers. He asked for one thing when he died: to be left in the dark. Now his grave is robbed and there are lights in his face, and something sits by his head and tells him it is our fault.\nHe waits in the great mound at the south end of the hills. Lay him to rest, Warden. Gently, if you can. Firmly, if you must.' },
  y_rest: { offer: 'Tell Brannoc the barrows sleep. And tell him about Skaldrun. The Rimecult is gathering at Northgate, and the barrows were only the beginning.\nAnd tell him this, from me. The dead did not wake because it got dark. They woke because something in the dark got lonely.' },
  o_fires: { offer: 'The cult put out our watch fires two nights ago. They did not storm the wall. They stood out there in a ring, forty of them, without one torch between them, and asked us nicely. And one of my own men got up and did it for them.\nLight all four. We need eyes on the snow.' },
  o_altars: { done: 'All three broken. The zealots will feel that.\nThere was nothing on them, you know. No idol, no blood. Just a dead lantern on each one, polished until it shone.' },
  o_skaldrun: { offer: 'This is it, Warden. Skaldrun waits at the Icebound Cairn. He is a giant of a man wrapped in ice, with an axe as long as a sledge. He carried a lantern once. He held this very gate.\nWhen he raises the axe, get out of the red ring. When he calls, his zealots come. End him, and the north is free.' },
  o_scatter: { done: 'The Rimecult is finished. I will write it in the Northgate book myself.\nSix of them walked up to the gate this morning and asked if they could sit by the fire. I said yes. I hope you would have too.' },
  // --- the snow caves ---
  rf_shamans: { done: 'The singing has stopped. Listen. You can hear the water dripping again.\nI got a few of the words. They were singing the lights out. They think there is a king under the king, and that he will come when the last fire dies.' },
  rf_crown: { offer: 'The runes, the fetishes, the singing. It all points the same way. The trolls are making a crown of ice for their king, Grimrime. When he wears it the whole mountain will freeze solid, and not one fire will burn on it again. Now who would want that? Not trolls. Trolls like a hot dinner.\nThe pieces are laid out round his throne. Steal five of them.' },
  rf_word: { offer: 'You have done more for this mountain than anyone in my lifetime. But there is worse on the far side of the snow. Sister Ysmay is a Night Lantern, one of the last who still keeps a post alone. She guards the old crypts in the west. Her lantern has gone out, and the dead are stirring. Go to her.' },
  dw_lantern: { offer: 'The Duskwine Crypts were sealed two hundred years ago, and my Order set a lantern to burn at the door forever. Last month the lantern went out. Now there are footprints in the snow every morning, leading from the crypt door and back again.\nDoran is a hunter. Talk to him before you go down.' },
  dw_candles: { done: 'I can see the glow from up here. That is a good sign.\nWe used to hang two lamps in every shrine, one bright and one shuttered. I always wondered why. I thought that perhaps one was a spare.' },
  dw_pages: { done: 'Oh. Oh, no. They have not been hiding. They have been waiting for their Countess to wake. And listen to this: "The one with no hands has promised us that the door will open. It needs only a friend among the lamps."\nA friend among the lamps, Warden. One of us.' },
  dw_casimir: { offer: 'One mask in the gallery is newer than the rest. Lord Casimir Vael. He was the first one up the stair when the lantern went out, that very night, dressed for dinner. As if somebody had told him the hour.\nHe walks the gallery every night. Find him there and finish him.',
    done: 'Casimir is dust? Good. He had a note in his pocket. "The lamp will be out by midnight. I ask only that your people sleep, and trouble no one." It is signed with a little half moon.\nSomebody believed they were doing a kindness. Ysmay will want to hear this.' },
  dw_velmira: { done: 'She is gone. Truly gone. The lantern at the door is burning again, all by itself. I think that means the crypt can rest at last.\nWhen it lit, for a moment I saw all the shadows in the snow turn round and look at it. Not angry. Just the way you look up when somebody comes in.' },
  // --- Blackmire ---
  w_lamps: { offer: 'The causeways are the only safe ground in Blackmire. Lamps mark the way, but the mist puts them out. Brother Tull says that it is not the mist. He says it very quietly, and then he changes the subject. Light five, south of town.' },
  u_motes: { offer: 'When a wisp is snuffed, it leaves a mote of light. They were lanterns once, you know, ours, from before the abbey sank. In my lamps, those motes burn for a year. It is a kind of going home. Six motes, please.' },
  u_shrines: { done: 'I felt them wake. The rot will think twice now.\nDid you see the backs of them? Everyone looks at the side that glows. There is a little hollow at the back of each, turned to the water. People used to leave bread in it. For whoever was on the other side.' },
  u_moths: { done: 'My lamps are burning bright again. Thank you, Warden. Well. Most of them. Most of the way round.' },
  w_abbey: { offer: 'Far to the southeast is the Drowned Abbey. It was the mother house of the Night Lanterns, before it went under. One old abbot still keeps its bells. Abbot Orvel. He sent word that something is wrong at the Rotgrove. Go to him.' },
  a_sentinels: { offer: 'The abbey guards drowned with it, and the rot has raised them. They walk the old cloister, still guarding a lantern that is not there. Half of them wore the sun and half wore the moon, and they drowned side by side with their hands on the same door.\nLay eight of them to rest.' },
  a_bells: { done: 'Listen. They ring true. It has been a hundred years.\nI rang them that night, you know. I rang them for help. I ought to have been ringing them for quiet.' },
  a_weeper: { done: 'He is free. He was a good man, and he deserved to rest. Take his seal. He would want it carried by someone brave.\nHe had one order that night: let nobody through the door. Both halves gave it to him. He did as he was told, by everyone.' },
  a_rotheart: { offer: 'Now you know where the rot comes from. The Rotgrove, at the very bottom of Blackmire. When the great lantern fell, its light went out all at once, and the dark that it had been holding back came down in one piece. It landed there. A tree grew round it. We call it the Rotheart.\nWhen it lifts its roots, get out of the red ring. When it calls, the shamblers come. Destroy it, Warden, and let Blackmire breathe.' },
  a_home: { done: 'The Rotheart is gone? Then the mire will heal, and Murkholm will grow old in peace. From the snowy north to the bottom of Blackmire, there is no road you have not made safe. Every lamp in Murkholm will burn for you tonight.\nCobb saw it leave. A great dark shape, going over the mountains, south. He said that it looked tired. I told him shapes do not look tired. He said this one did.' },
  // --- the desert: the quests that open and close each part ---
  ds0_0: { offer: 'Peace to you, traveller. You have come a long way. This lantern is the last one the Order keeps before the sand, and I am the last one keeping it. Things come up from the desert at night to put it out. Lately they come at noon.\nThe pass below runs south to Dunehold, the first town of the Sunscar. Captain Saffa Dunmore holds it with too few swords. Go down and tell her Brother Halim sent you.',
    done: 'Halim sent you? Is he sleeping yet? No, I did not think so.\nThen you are welcome, and you are needed. Up north I hear you are all afraid of the dark. Down here it is the other thing. There is a cult at the temple that wants the sun never to set. The desert is waking up, Warden, and we are at its door.' },
  ds0_38: { offer: 'Here is the situation. Everything on these dunes is running from the south, and one animal is driving it. Grinmaw the Packlord. My scouts say he hunts at high noon, and throws no shadow, and that the pack is afraid of him too.\nHe is out on the dunes south-east of Dunehold, at the head of the jackals. End it.' },
  ds0_39: { done: 'That is the end of it here. Sit, rest a moment.\nMy men have started a game. At noon they stand in the yard and check that they all still have one. A shadow, I mean. They laugh about it. They do it every day.' },
  ds1_0: { offer: 'You have done all I could ask here. Oren Saltwhistle has asked for you by name. Somebody has been buying up lamp oil and glass jars from here to the coast, he says. A woman in gold. He wants to know if he should be charging her more.' },
  ds1_32: { offer: 'Ah, my friend! The saltpan is so white now that my drivers go blind on it, and the crabs that live there have grown as big as carts. The biggest is the Salt Matriarch. She has never seen a night in her life. Nothing out there has. Find her in the far west of the saltpan, and end it.' },
  ds2_32: { offer: 'Straight to it, then. Old Sandmaw. He used to come up after dark, once or twice a year, and we would leave him a goat. Now it is never dark enough for him, and he comes up whenever he likes. Find him in the south-east of the Red Dunes, and end it.' },
  ds3_0: { offer: 'You have done all I could ask here. Go south, to Palmwell. The water there comes from so far down that it has never been warm. Nadira Palmward keeps the well. She says that the dark in it is getting thin. I do not know what that means, and I did not like how she said it.' },
  ds3_40: { offer: 'The well is worried. Jadeback the Glutton has crawled into the shallows, and he lies on top of all the shade there is. The little things that need it are dying in the sun. He was a small toad once, a shy one. Find him on the west side of the lake, and end it.' },
  ds4_34: { offer: 'I have a theory. These bones belonged to creatures that lived by night. When the night stopped, so did they, all in one season. And something has been walking among them ever since, trying to work out what it lost. The Marrowlord. It is at the heart of the Bonefield. End it. Kindly, if you can manage that and still have your arms.' },
  ds4_35: { done: 'Well done. Truly, well done. That is the end of it here.\nI found a tablet under where it stood. "In the fifth year of the noon, the owls came down and walked." That is all it says. I keep reading it.' },
  ds5_40: { offer: 'Right. Work. The Stingmother has dug so deep under my canyon to get away from the light that the whole west wall is hollow. I do not hate her for it. I would like to be out of this sun myself. But I have forty men under that wall. She is in her nest at the south-west end. End it.' },
  ds6_0: { offer: 'You again. Good. The trouble that is burning my canyon comes from the Sunken Temple, and Captain Osric Vane watches it from Ashcamp. There is a woman with him who used to be one of them. Ask her why anybody would want it to be noon forever. I would like to know. Then I would like it to stop.' },
  ds6_7: { offer: 'Sit. This is hard to say. They are not wicked, most of them. They are people who could not face another night, and somebody with a kind voice told them there need not be one. Now they want the same for everybody, whether we like it or not. Kill 11 of them, before they get the mirrors turned.' },
  ds6_10: { offer: 'The seals once kept the sleepers in the vaults. Do you know why they are called sleepers? They were the ones who gave in. The third year of the noon, the fourth. They crept down there and shut the door behind them, just to have some dark. Put the seals back. Let them have it. See to 4 temple seals round the temple steps.' },
  ds6_42: { offer: 'Report, Warden. High Priest Solenne has the last of the old king\'s mirrors on the high floor of the Sunken Temple. When he turns them, the sun stays where it is. We would have a day or two to enjoy it, Lin says, and then we would start to notice the trees. He is up there now. End it.' },
  ds6_43: { done: 'Good work. Here, you have earned this. That is the end of it here.\nWe broke the mirrors. All but one. Someone had already unscrewed it and packed it out, very neat, days ago. There was straw on the floor, and a glass jar.' },
  ds7_0: { offer: 'Eyes on the temple. No. Not anymore. Eyes east. Elder Tamsa is at the temple camp, and she says that the thing under the glass is awake. She has dreamed about it for forty years. She says it is not a monster. She says it is a debt.' },
  ds7_1: { offer: 'Report, Warden. The old king set sunstones round the crater to hold the night down. We need them to hold for one more day. Wake them before you go to face it. See to 4 sunstones round the rim of the crater.' },
  ds7_26: { offer: 'The sands are restless. Ashmaw, the Dune Tyrant. A thousand years of nights that were not allowed to happen, lying one on top of the other, under glass. It has burned this desert because it does not know how to do anything else. Find it in the middle of the Glass Crater, and let it go.',
    done: 'It is over. The glass has gone quiet for the first time in my life. Tonight it will get dark here, properly dark, and we will all sit outside and hold hands, and nobody will light a thing until the morning.\nThe whole desert will sing your name, Warden, whether you like it or not.' },
};

// ============================================================================================================
// 9. VILLAGERS' STANDING LINES, AND THE HEROES
// ============================================================================================================
export const HELLO = {
  maren: 'The lanterns along our roads have burned for three hundred years. This autumn, one by one, they are going dark. Nobody has seen who does it. Everybody has seen the dark come up a little closer afterward.',
  ysolde: 'Keep your voice low. The wolves on the Rise have sharper ears than any guard dog. And lately I could swear that something else is listening.',
  ilse: 'Sit by the fire and get some feeling back in your fingers. I am Sister Ilse, of the Night Lanterns, what is left of us. Then we will talk about what is coming down the mountain.',
  ylva: 'Speak softly near the barrows. The old kings sleep lightly these days. Too many lamps, if you ask me. People hardly ever do.',
  tull: 'A lamp in the mire is a promise that someone is still keeping watch. I keep a great many promises. I keep most of them all the way round.',
  orvel: 'This was the mother house of the Night Lanterns. It sank a hundred years ago, and I have been keeping its bells ever since. Some of us did not leave when the water came.',
  halim: 'The lantern at the top of the pass has burned for two hundred years, and there has always been one of us awake beside it. Lately, things have come out of the desert to put it out. I am so very awake.',
  ysmay: 'The crypts below were sealed with lantern light. The light has gone out, and the ones it held are waking. Will you carry a lantern down with me?',
  lin: 'I wore the sunburst once. I know every prayer they chant and every lie inside them. The first one is that there is such a thing as too much night. Ask me anything about the cult. Anything but why I joined.',
  tamsa: 'I have seen the crater in my dreams for forty years. Glass, and fire, and something huge beneath it that only wants to be let up. You have come to wake it. Or end it. I am not sure that there is a difference.',
};
export const TITLE_TAG = 'Three hundred years ago somebody lit the first lantern, and the dark has wanted it out ever since. Take up yours, Warden.';
export const HERO_BLURB = {
  bram: 'A broad-shouldered lantern warden from Hollowmere. Wardens swear to the road, not to either half of the Order. Starts with a sword.',
  morrow: 'A pale wanderer who came back from the old barrows with glowing eyes. The dark had Morrow for a while, and gave Morrow back. Starts with a bone staff.',
  wren: 'A quiet scout from the Thornwood who knows every trail in the vale, and walks most of them without a light. Starts with a bow.',
  corin: 'A lantern paladin of the old Dawn Order, which is what the Dawnward called themselves before anyone had to choose. Carries a sword and a burning lantern in place of a shield.',
};
// what Vesper adds the first time you meet him, depending on who you are playing
export const HERO_ASIDE = {
  bram: 'You are a Warden, I see. We used to have so many of you. The ones who just got on with it.',
  morrow: 'Wait. I know those eyes. It had you, did it not? And it let you go. It has never told me why. Did it tell you?',
  wren: 'You walked up here without a light, and you did not trip once. My people would like you very much.',
  corin: 'And you are one of my sister\'s. No, do not get up. Your lantern is beautiful. Would you mind turning it a little? Thank you.',
};

// ============================================================================================================
// 10. DESERT TALK: one of these is added when a desert villager thanks you, so the story moves along through the small jobs
// ============================================================================================================
// part number (0 Dunehold, 1 the saltpan, 2 the Red Dunes, 3 Palmwell, 4 the Bonefield, 5 Redcliff, 6 the temple, 7 the crater), then who says it
export const DESERT_TALK = {
  0: {
    halim: ['I dreamed last night. That means I slept. Please do not tell the Marshal.', 'My vow says "until morning". Nobody ever wrote down what to do if the morning was worse.', 'A camel driver laughed at my lantern today. "Bringing light to the desert," he said. I have been thinking about it ever since.'],
    saffa: ['We hang our lamps low here and our cloths high. You people up north do it the other way about.', 'A woman in gold came through the gate, asking after old mirrors. Very civil. Eyes like a furnace.', 'The raiders had tents once. They sold the cloth for lamp oil. Who tells a man to sell his own shade?'],
    oren: ['Somebody has bought every glass jar in Dunehold. I sold her the last forty myself. She did not haggle! I felt robbed.', 'My camels will not cross at noon now. They stand there and look at the ground, as though they had dropped something.', 'You know what the best cargo is, my friend? Shade. If I could fold it, I would be a king.'],
    ilsa: ['The dunes are moving faster than they should. As though something underneath had rolled over.', 'I navigate by shadows. On Tuesday, for about an hour, there were none to go by.', 'There is an old scouts\' rule. Trust a man who sits in the shade, and ask the other one what he is trying to prove.'],
  },
  1: {
    ilsa: ['It does not get dark on the salt anymore. Not all the way. It gets to grey, and then it seems to think better of it.', 'I found a lantern out there, lit, on a pole, with nobody near. Gold paint. It was so bright that you could not see it.', 'Crabs are night creatures. Think about that for a while. I have been trying not to.'],
    halim: ['I walked down to see the salt for myself. So much light! I wanted to kneel. Then I wanted to go home.', 'The Marshal wrote to me. "Soon you can rest, brother." I read it four times, and I still cannot say why it frightened me.', 'I met a Duskward woman on the road, and we shared some bread. She was kind. I was taught that they would not be.'],
    oren: ['My drivers have started wearing their hats at midnight. I asked why. They said, why not?', 'The Wains tell me they have a big job on, up north. Hush-hush. Hundreds of little jars, packed in straw. "Fragile," they say. "And warm."', 'You can buy anything in this desert but a good night\'s sleep. I have tried. I had the money and everything.'],
  },
  2: {
    ilsa: ['Everything that lives out here is digging. Not for water. Down. Just down.', 'I put my ear to the sand last night. It was like listening at a bedroom door.', 'They say the red came from the sunset, the last one, before the old king stopped them. It had nowhere else to go.'],
    oren: ['A fellow in grey bought me dinner. Vesper, he said his name was. He asked after his sister. He paid for her dinner too, and she was not there.', 'I asked that fellow in grey what he sells. He said, "An hour." I said, how much? He said that was the trouble.', 'Between you and me, I have taken to leaving one lamp unlit in the wagon. The mules prefer it. So do I. Do not tell the captain.'],
    saffa: ['I buried two men who walked into the noon with their arms open. Smiling, both of them. I would give a lot to know what they were told.', 'My grandmother used to say "good shade to you". I thought that it was just a thing old people said.', 'Your Order has two halves, I hear. In my trade we call that a flank with nobody on it.'],
  },
  3: {
    nadira: ['I let a lamp down the well last night to see how deep it went. The well blew it out. Politely.', 'The water told my mother that the night is only the shadow of the world. Even the whole world has one. I find that a comfort.', 'If you lit up every drop of this lake, there would be nowhere for the fish to be.'],
    tobi: ['Best fishing is at dusk. Was. We get about a quarter of an hour of it, these days.', 'I saw two lanterns across the lake, one gold and one grey, walking along opposite shores. Same pace. All the way round.', 'The snappers used to sleep. That is all that is wrong with them, you know. I am the same without my eight hours.'],
    yusel: ['I had a shutter for sale. A lantern shutter, tin, very old. A man in grey held it for an hour, and put it back, and wept, and bought a spoon.', 'Everything has a dark side, my friend, and I price them separately.', 'I am told that the Dawnward pay in gold and the Duskward pay in favors. I have a great many spoons, and a very strange address book.'],
    mara: ['The oldest pictures here show the sun with a face. The next oldest show it with its eyes closed. Somebody has scratched those out.', 'I am trying to find the word for "night" in the temple writing. There are nine for "noon". I think they lost it on purpose.', 'Did you know a date palm will not fruit without a cold, dark night? This whole oasis is living on savings.'],
  },
  4: {
    nadira: ['The dead here were laid with their faces covered, against the light. We thought it was for modesty. It was mercy.', 'I sat with a sick child in the Bonefield camp. She asked me to turn the sun down. I have never wanted to do anything so much.', 'Your Marshal left a jar at my well, with a flame in it. "For safe keeping," she said. It was gone in the morning, and so were the Wains.'],
    tobi: ['Not much fishing out here. I have been lying in the ribs of something. Lovely and cool. You can see why it stayed.', 'I do not mind the dead, really. They are very good at being in the dark. We could all learn from that.', 'I saw the big shape go over last night, the one they talk about. It stopped above the bones for a while. I think that it was paying its respects.'],
    mara: ['I have found the king\'s name. Pharos. It means "the one who left a light on". I am sure he meant it kindly.', 'Every skeleton is facing the same way. West. They were all watching for a sunset.', 'There is a scribe here who recorded his last wish: "One night. I would give the whole library." I had to go outside for a bit.'],
  },
  5: {
    vey: ['Read this track. Four men, walking. Then four men, running. No one is chasing them. They have seen their own shadows, and there are five.', 'Scorpions glow, you know, in the dark. It is the prettiest thing. My apprentice is twenty, and she has never seen it.', 'I tracked a grey man and a gold woman for a day. They camp a mile apart. Each one gets up in the night, and looks to see if the other fire is still burning.'],
    yusel: ['The brigands are selling dawn in bottles. It is lamp oil and paint. I admire it. I bought six.', 'A child asked me for something to keep under her bed. For the thing that lives there. She thought it might be cold. I gave her a blanket. No charge.', 'I have been offered a very great deal of money for one good night. I looked in all the boxes.'],
    garrick: ['Shift work was simple once. Day crew, night crew. Now I have day crew, and some men who cry.', 'Mines are honest. It is dark, you know it is dark, so you bring a lamp. Nobody down there ever wanted to get rid of either one.', 'If that Marshal wants to light up the whole world, she can come and see what my lads look like after a week of it.'],
  },
  6: {
    lin: ['There is a prayer they say at the hour when dusk ought to be. "Not yet, not yet, not yet." I still wake up saying it.', 'The last king\'s bedroom has forty windows. No curtains. I used to dust it. I used to think how lucky he was.', 'Your friend in the gold cloak and I had a long talk. She lost a child as well. I ought to have lied to her about the mirrors.'],
    tamsa: ['Forty years of dreams, and in every one there is a small light on a hill, a long way north, and a woman who will not put it down.', 'The young ones ask me what stars are for. I said, for counting, when you cannot sleep. They said, but then you would have to be able to sleep.', 'You and I will talk about Ashmaw soon. Do not hate it before we do. It makes the job so much harder.'],
    osric: ['I have held a watch for thirty years. You stare into the dark, and you wait for it to do something. Nobody tells you what to do when there is no dark to stare into.', 'One of the cultists surrendered to me. He asked for a blanket over his head. I gave him mine. He slept for three days.', 'If you ask me, and nobody has, those two lantern people ought to be locked in a room with one candle.'],
  },
  7: {
    osric: ['The glass is warm at midnight. It is like standing on something\'s back.', 'I had the men write home. I said it was for morale.', 'We saw carts go by on the north road last week, a dozen of them, glowing right through the canvas. Wains. They waved.'],
    nadira: ['I came because the well told me to. It said, "Somebody of mine is down there."', 'It is not anger that makes the glass so hot, I think. It is all that wanting to go home.', 'When this is done, I am going to sit in the dark and do nothing at all. I have been planning it for days.'],
    tamsa: ['My grandson asked if Ashmaw has a mother. I said that in a way, we are.', 'I had the dream again. The woman on the hill looked up this time. She looked so tired, and she was looking at you.', 'Somebody has to say sorry to it. I have been practicing. It is harder than you would think, with a thing that size.'],
  },
};

// ============================================================================================================
// 11. THE UNLIT HALL: the place under the Old Watchtower, and what is in it
// ============================================================================================================
// chambers: [x, z, radius, extra roof height, columns, name]; tunnels: [from, to, width, bend] (see caves.js)
export const STORY_CAVE = { id: 'unlit', name: 'The Unlit Hall', ox: CAVE_OX, oz: CAVE_OZ, entry: 0, exit: 7, glow: 0x9a8aff, pal: 'dark', dungeon: true, open: false,
  nodes: [[0, 0, 13, 2, 0, 'The Cold Stair'], [6, 48, 17, 5, 2, 'Hall of Cast-Offs'], [-56, 88, 20, 7, 2, 'Where Rootjaw Stands'], [56, 94, 16, 5, 2, 'The Wick Store'], [0, 146, 24, 8, 4, 'The Captain’s Watch'], [-58, 192, 16, 5, 2, 'The Shuttered Gallery'], [0, 246, 30, 12, 0, 'Behind the First Lantern'], [0, -24, 7, 0, 0]],
  edges: [[7, 0, 13, 0], [0, 1, 14, 0.05], [1, 2, 13, -0.15], [1, 3, 13, 0.15], [2, 4, 12, 0.2], [3, 4, 12, -0.2], [4, 5, 12, -0.15], [5, 6, 12, 0.2], [4, 6, 13, 0]] };
export const STORY_PAL = { strata: [0x322e42, 0x3c374e, 0x2a2738, 0x48425c, 0x2f2b3e], floorA: 0x2e2b3a, floorB: 0x423d54, roof: 0x14121c, roof2: 0x1e1b2a, stal: [0x4a4462, 0x3a3550, 0x6a6290], face: 0x2a2738, ground: 0x6a7a4a, tfloor: [0x4a465a, 0x3a3648], cfloor: 0x322e40, flame: [0x8a7aff, 0xe8e0ff], glow: 0x7a6aff, warm: 0x8a80d8, arch: [0x5a5868, 0x4a4858], drip: 0x2a2738, boulder: [0x8a8a86, 0x76766f, 0x9a9a92] };
export const STORY_MOUTH = { cave: 'unlit', d: DOOR_AT, noRidge: true };

const SHADE = { tunic: 0x16141f, legs: 0x0d0b13, boot: 0x0a0910, skin: 0x0c0a12, eyeGlow: 0xe8e0ff };
const boss = o => Object.assign({ hp: 4.4, dmg: 0.95, atk: 2.3, move: 3.6, aggro: 13, range: 4.2, r: 1.2, top: 4, elite: true, boss: true, dboss: true, respawn: 60, junk: [] }, o);
export const STORY_MOBS = {
  castoff: { name: 'Cast-Off', lv: [39, 40], hp: 1.1, dmg: 1, atk: 2.1, move: 3.8, aggro: 8, range: 2.2, r: 0.6, top: 2.2, snare: true, look: Object.assign({}, SHADE, { robe: true, hat: 'hood', hatc: 0x12101a }), junk: [['Cut Shadow', 4], ['Cold Wick', 3]] },
  gloamhound: { name: 'Gloam Hound', lv: [39, 40], hp: 1, dmg: 1, atk: 1.9, move: 5.2, aggro: 9, range: 2.0, r: 0.8, top: 1.6, pack: true, bleed: true, model: 'wolf', shade: true, junk: [['Tuft of Dusk', 4], ['Cold Paw Print', 3]] },
  wickeater: { name: 'Wick-Eater', lv: [39, 40], hp: 0.9, dmg: 1, atk: 2.0, move: 4.2, aggro: 9, range: 2.4, r: 0.8, top: 2.8, spit: true, fly: true, model: 'moth', shade: true, junk: [['Grey Moth Dust', 4], ['Chewed Wick', 3]] },
  rootcast: boss({ name: 'What Rootjaw Cast', lv: [40, 40], range: 4.3, r: 2.2, top: 6.6, model: 'rootjaw', shade: true, summon: 'castoff', summonLv: 39, slamMsg: 'The shadow roots rise off the floor. Get out of the red ring!', callMsg: 'It calls whatever else has nobody to belong to!' }),
  captcast: boss({ name: 'The Captain’s Shadow', lv: [40, 40], hp: 4.8, scale: 1.9, top: 4.2, frenzy: true, summon: 'gloamhound', summonLv: 39, slamMsg: 'The Captain’s Shadow lifts his axe. Get out of the red ring!', callMsg: '“Twelve,” he calls. “Form up!” Something forms up.', look: Object.assign({}, SHADE, { big: true, plate: 0x1c1a28, cape: 0x12101c, helm: 0x201e2c, sword: true, bladeC: 0x3a3650, beard: true, hair: 0x14121c }) }),
  sablehand: boss({ name: 'Sable Marrin', lv: [40, 40], hp: 4.6, scale: 1.25, top: 2.8, range: 3.2, r: 0.8, move: 4.6, frenzy: true, spit: true, snare: true, summon: 'dusk_hall', summonLv: 39, slamMsg: 'Sable swings her lantern up. Get out of the red ring!', callMsg: '“Duskward!” Sable shouts. “To me! Put it out! Put it out!”', look: SABLE.look }),
  theshadow: boss({ name: 'The Shadow', lv: [40, 40], hp: 6.4, dmg: 1, scale: 2.2, r: 1.3, top: 5, spit: true, aggro: 15, summon: 'castoff', summonLv: 39, slamMsg: 'The dark draws itself in around you. Get out of the red ring!', callMsg: '“I have no hands,” says the Shadow. “But I have never been short of volunteers.”', look: Object.assign({}, SHADE, { robe: true, cape: 0x0c0a14, hat: 'hood', hatc: 0x0c0a12, tunic: 0x0e0c15, thin: true, eyeGlow: 0xffffff }) }),
};
// The Duskward who go about putting out lamps. [name, level, extra look, extra ways of fighting]. They are people, and they run away when they are beaten.
const GREY = { tunic: 0x57516e, legs: 0x2e2a38, robe: true, hat: 'hood', hatc: 0x443e5a, pole: true };
const DUSKWARD = {
  dusk_vale: ['Duskward Snuffer', 5, {}, {}],
  dusk_downs: ['Duskward Stargazer', 8, { hatc: 0x3a3a6a }, {}],
  dusk_quarry: ['Duskward Tunneller', 10, { big: true, robe: false, tunic: 0x5a5058 }, {}],
  dusk_fen: ['Duskward Wisp-Minder', 12, { hatc: 0x3a5048 }, { snare: true }],
  dusk_ridge: ['Duskward Winterer', 15, { tunic: 0x7a7a90, hatc: 0x5a5a72 }, {}],
  dusk_kettle: ['Duskward Lamp-Snuffer', 17, {}, { spit: true }],
  dusk_barrow: ['Duskward Barrow-Sitter', 19, { hatc: 0x2e2a40 }, { snare: true }],
  dusk_gate: ['Duskward Watch-Breaker', 20, { tunic: 0x6a6a80, robe: false }, {}],
  dusk_troll: ['Duskward Cave-Warden', 21, { tunic: 0x6a6a80 }, { snare: true }],
  dusk_crypt: ['Duskward Crypt-Sitter', 23, { tunic: 0x4a3a58 }, { spit: true }],
  dusk_mire: ['Duskward Eeler', 23, { tunic: 0x4a5a5a, robe: false }, {}],
  dusk_rot: ['Duskward Root-Tender', 25, { tunic: 0x4a5244 }, { snare: true }],
  dusk_mud: ['Duskward Mud-Walker', 27, { tunic: 0x5a5048 }, {}],
  dusk_reed: ['Duskward Abbey-Keeper', 27, { hatc: 0x2a2440 }, { spit: true }],
  dusk_deep: ['Duskward Deep-Listener', 29, { tunic: 0x3a4a62 }, { spit: true }],
  dusk_dune: ['Duskward Shade-Bearer', 30, { hatc: 0x5a4a7a }, {}],
  dusk_wurm: ['Duskward Sand-Listener', 33, { tunic: 0x6a5a62 }, { snare: true }],
  dusk_palm: ['Duskward Night-Gardener', 33, { tunic: 0x4a5a58 }, {}],
  dusk_bone: ['Duskward Bone-Sitter', 34, { tunic: 0x6a6472 }, { snare: true }],
  dusk_hive: ['Duskward Hive-Whisperer', 36, { tunic: 0x6a5a48 }, {}],
  dusk_red: ['Duskward Picket', 35, { big: true, robe: false }, {}],
  dusk_storm: ['Duskward Cloud-Watcher', 37, { tunic: 0x5a6280 }, { spit: true }],
  dusk_ash: ['Duskward Mirror-Breaker', 37, { hatc: 0x5a4a7a }, { spit: true }],
  dusk_vault: ['Duskward Tomb-Sitter', 39, { tunic: 0x5a4a62 }, { spit: true }],
  dusk_hall: ['Hand of the Shadow', 39, { tunic: 0x2a2234, hatc: 0x1e1828 }, { spit: true }],
};
for (const [id, [name, lv, look, how]] of Object.entries(DUSKWARD)) STORY_MOBS[id] = Object.assign({ name, lv: [lv, lv + 1], hp: 1, dmg: 1, atk: 2, move: 4.3, aggro: lv < 9 ? 6 : 7.5, range: 2.2, r: 0.55, top: 2.1, respawn: 45, dusk: true,
  look: Object.assign({}, GREY, { skin: [0xd9a77e, 0xb8805a, 0xe8b890][lv % 3], hair: 0x2a1a1a }, look), junk: [['Pinched Wick', 2], ['Silver Snuffer', 5], ['Grey Ribbon', 3]] }, how);

const room = (i, m, n) => { const o = STORY_CAVE.nodes[i]; return { m, x: CAVE_OX + o[0], z: CAVE_OZ + o[1], r: Math.max(0, o[2] - 4), n, pk: [2, 3] }; };
const one = (i, m, dz = 0) => { const o = STORY_CAVE.nodes[i]; return { m, x: CAVE_OX + o[0], z: CAVE_OZ + o[1] + dz, r: 0, n: 1 }; };
export const STORY_SPAWNS = [room(1, 'castoff', 11), room(3, 'wickeater', 4), room(3, 'gloamhound', 3), one(2, 'rootcast'), one(4, 'captcast'), one(5, 'sablehand', 3), one(6, 'theshadow', 4)];
// where they are: [who, x, z, spread, how many]. The first list is the open land (one camp for each quest above, then smaller bands); the second is every cave and dungeon.
const OUT = [
  ['dusk_vale', -10, -38, 4, 12], ['dusk_downs', -14, 137, 4, 13], ['dusk_quarry', 122, 67, 4, 13], ['dusk_fen', -112, -14, 4, 13],
  ['dusk_ridge', 30, -122, 4, 12], ['dusk_kettle', 77, -126, 4, 12], ['dusk_barrow', -118, -120, 4, 12], ['dusk_gate', 32, -166, 4, 12],
  ['dusk_mire', -18, -334, 9, 10], ['dusk_reed', 62, -432, 9, 10],
  ['dusk_dune', 37, 262, 4, 13], ['dusk_palm', 25, 331, 4, 13], ['dusk_bone', -92, 331, 4, 13], ['dusk_red', 97, 405, 4, 13], ['dusk_ash', -29, 402, 4, 13],
  // smaller bands on the way between places
  ['dusk_vale', -60, 36.1, 3.3, 5], ['dusk_vale', 36.4, 19.7, 3, 5], ['dusk_downs', 45.5, 132.5, 3.8, 6], ['dusk_quarry', 94.5, 14.3, 3.5, 5],
  ['dusk_fen', -116.5, 13.5, 1.8, 5], ['dusk_ridge', -42.4, -123.8, 1.9, 5], ['dusk_kettle', 130.9, -134.8, 3.8, 5], ['dusk_barrow', -101.8, -109.4, 3.5, 5],
  ['dusk_gate', -29.1, -158.5, 3.8, 5], ['dusk_reed', 0, -510, 8.3, 5], ['dusk_dune', 10.9, 276.1, 3.4, 6], ['dusk_palm', -34.5, 321.5, 4.3, 6],
  ['dusk_bone', -101.8, 357.9, 4.3, 5], ['dusk_red', 116.4, 350.6, 4.3, 6], ['dusk_ash', 10.9, 423.4, 4, 6], ['dusk_ash', -85.5, 423.4, 3.8, 5],
];
export const DUSK_SPAWNS = { out: OUT,
  // [who, cave, x, z, spread, how many]: in most caves they sit in front of the last door, keeping the lamps out so that whatever is behind it can sleep
  under: [['dusk_quarry', 'warren', -72, 172, 10, 3], ['dusk_fen', 'burrow', 0, 222, 5, 3], ['dusk_troll', 'trollhold', -78, 190, 10, 3], ['dusk_crypt', 'crypt', 0, 46, 12, 3], ['dusk_deep', 'drowned', 0, 198, 5, 3], ['dusk_rot', 'rotroot', 0, 198, 5, 3], ['dusk_mud', 'mudwallow', 0, 198, 5, 3],
    ['dusk_vault', 'vaults', 0, 198, 5, 3], ['dusk_storm', 'storm', 0, 198, 5, 3], ['dusk_bone', 'marrow', 0, 198, 5, 3], ['dusk_wurm', 'wurmhollow', 0, 198, 5, 3], ['dusk_hive', 'hive', 0, 198, 5, 3]] };
const CAVE_AT = { warren: 0, burrow: 600, trollhold: 1300, crypt: 1950, drowned: 2600, rotroot: 3200, mudwallow: 3800, vaults: 4400, storm: 5000, marrow: 5600, wurmhollow: 6200, hive: 6800 };
export const STORY_AREAS = [{ name: 'Behind the First Lantern', x: CAVE_OX, z: CAVE_OZ + 246, r: 32 }, { name: 'The Unlit Hall', x: CAVE_OX, z: CAVE_OZ + 120, r: 210 }];

// ============================================================================================================
// 12. PUTTING IT INTO THE GAME (called once from data.js, before the land is laid out at full size)
// ============================================================================================================
// Dec 30: old errands that a dungeon's story has taken over: old id -> the story's quest. The errand stays in the list for whoever has it or has done it, and is never offered again (main.js, qAvail)
export const GONE = {};
function takeOver(q, old, by) { // the story's quest asks for what the errands asked for, at the same spots, and pays what they paid
  const olds = old.map(i => by[i]), obj = []; q.old = old; q.rw = { xp: 0, gold: 0 };
  for (const o of olds) { GONE[o.id] = o.gone = q.id; q.rw.xp += o.rw.xp; q.rw.gold += o.rw.gold; if (o.rw.item) q.rw.item = o.rw.item;
    for (const x of o.obj) { const same = obj.find(y => ['t', 'm', 'what', 'item'].every(k => y[k] === x[k])); if (same) same.n = Math.max(same.n, x.n); else obj.push(Object.assign({}, x, x.area || (o.area.x === olds[0].area.x && o.area.z === olds[0].area.z) ? {} : { area: Object.assign({}, o.area) })); } } // things in another room get that room's circle
  for (const x of q.obj) if ((x.t === 'collect' || x.t === 'use') && q.area) x.area = Object.assign({}, q.area); // what the story adds may lie outside the dungeon: a circle of its own on the map
  q.obj = [...obj, ...q.obj]; q.nodes = [...olds.flatMap(o => o.nodes || []), ...(q.nodes || [])]; if (!q.nodes.length) q.nodes = null; q.area = Object.assign({}, olds[0].area); return q;
}
export function addStory({ AREAS, MOBS, SPAWNS, NPCS, QUESTS }) {
  const by = Object.fromEntries(QUESTS.map(q => [q.id, q])), npc = Object.fromEntries(NPCS.map(n => [n.id, n]));
  for (const [id, t] of Object.entries(HELLO)) if (npc[id]) npc[id].hello = t;
  for (const [id, r] of Object.entries(REWRITE)) if (by[id]) Object.assign(by[id], r);
  // the desert's small jobs: a line of story on the thanks, spread evenly over each villager's quests in that part
  for (const [part, who] of Object.entries(DESERT_TALK)) for (const [giver, lines] of Object.entries(who)) {
    const qs = QUESTS.filter(q => q.id.startsWith('ds' + part + '_') && q.giver === giver && !q.to && !REWRITE[q.id]);
    lines.forEach((l, i) => { const q = qs[Math.floor((i + 0.5) / lines.length * qs.length)]; if (q) q.done += '\n' + l; });
  }
  // "near" spots: worked out from where that villager stands. dx and dz are steps in the finished world, so storyplay.js adds them; here only the villager's own spot is used
  const spot = o => { const n = npc[o.near]; return n ? { x: n.x, z: n.z } : { x: 0, z: 55 }; };
  const stretch = z => z > -238 ? 5.5 : 1; // how much bigger the finished world is than the design map
  for (const n of STORY_NPCS) {
    const m = Object.assign({}, n), first = n.stops.find(s => s.at || s.near);
    if (m.place === 'cave') { m.x = CAVE_OX; m.z = CAVE_OZ + 252; } else if (first.at) [m.x, m.z] = first.at; else Object.assign(m, spot(first));
    NPCS.push(m); npc[m.id] = m;
  }
  for (const n of LIVES) { const m = Object.assign({}, n, { x: npc.greta.x, z: npc.greta.z, ry: 0, late: true }); NPCS.push(m); npc[m.id] = m; } // the city puts them in their places (frost-city.js)
  const tales = TALES.map(t => Object.assign(Q(t.id, t.name, t.giver, t.req, t.lv, t.obj, t.area, t.offer, t.prog, t.done, { to: t.to, nodes: t.nodes.length ? t.nodes : null, item: t.item }), { asks: t.asks, tale: t.tale })).map((q, i) => (TALES[i].old ? takeOver(q, TALES[i].old, by) : q)), shared = new Set(tales.flatMap(q => (q.old || []).flatMap(i => by[i].nodes || [])));
  for (const q of [...STORY_QUESTS, ...tales]) {
    if (q.area.near) q.area = (a => { const p = spot(a); return Object.assign(p, { r: a.r / stretch(p.z), near: a.near }); })(q.area);
    if (q.nodes) q.nodes = q.nodes.map(nd => { if (nd.city || shared.has(nd)) return nd; if (nd.n === 1) nd = Object.assign({}, nd, { r: 0, spot: true }); if (!nd.near) return nd; const p = spot(nd); return Object.assign({}, nd, p, { r: nd.r / stretch(p.z) }); });
    QUESTS.push(q);
  }
  for (const q of QUESTS) for (const k of ['offer', 'done']) if (q[k].includes('\n')) q[k] = q[k].replace(/\n/g, '\n\n');
  Object.assign(MOBS, STORY_MOBS); AREAS.unshift(...STORY_AREAS);
  // the land is stretched after this, and with it the number of creatures in each spot (7.5 times in the south, 2.5 in the snow): undo that, so "how many" means how many
  for (const [m, x, z, r, n] of OUT) SPAWNS.push({ m, x, z, r, n: n / (z > -86 ? 7.5 : z > -238 ? 2.5 : 1), pk: [2, 3] });
  for (const [m, cave, x, z, r, n] of DUSK_SPAWNS.under) SPAWNS.push({ m, x: CAVE_OX + x, z: CAVE_AT[cave] + z, r, n, pk: [3, 3] });
  SPAWNS.push(...STORY_SPAWNS);
}
