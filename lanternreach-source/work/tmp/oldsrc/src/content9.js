// Dec 25: a cart driver in every main town. Each one takes you to any main town you have already reached on foot.
// The rule: every new zone's main town gets a driver too, added to TOWN_ORDER and given one here.
const D = (id, name, title, x, z, ry, look, hello, carter) => ({ id, name, title, x, z, ry, look, hello, carter });
export const NPCS9 = [
  D('perrin', 'Perrin Wain', 'Carter of Wayrest', -4.5, 106.5, 2.4, { tunic: 0x6a5a3a, legs: 0x4a3a2a, skin: 0xd8a880, hair: 0x7a4a2a, hat: 'hood', hatc: 0x6a4a2a },
    'Cousin to Jory and Oskar. There are Wains with carts in every town worth the name. Tell me where, and I will have you there before the tea goes cold.', 'Wayrest'),
  D('gunnar', 'Gunnar Wain', 'Sledge Driver of Kettlehearth', 102, -146.5, -1.2, { tunic: 0x5a4a3a, legs: 0x3a3024, skin: 0xd8a880, hair: 0xc8c8c8, beard: true, hat: 'hood', hatc: 0x3a5a6a },
    'My dogs know every road from here to the desert. Well, the dogs know the snow. The ponies take over after that.', 'Kettlehearth'),
  D('elsie', 'Elsie Wain', 'Punt Driver of Murkholm', 8, -282, 0.9, { tunic: 0x4a5a3a, legs: 0x3a3a2a, skin: 0xd0a080, hair: 0x3a2a1a, hat: 'hood', hatc: 0x4a5a3a },
    'I pole the punt to the edge of the mire, and my cart waits there. Mind the bog, keep your hands inside, and do not feed the frogs.', 'Murkholm'),
  D('tamsinw', 'Tamsin Wain', 'Caravan Driver of Dunehold', 57, 267, 2.6, { tunic: 0xc89a62, legs: 0x5a4a32, skin: 0xb07850, hair: 0x2a1a1a, hat: 'hood', hatc: 0xd8c090 },
    'The camels hate the snow, but they will go if I ask nicely. Anywhere you have been, I can take you.', 'Dunehold'),
  D('rafi', 'Rafi Wain', 'Caravan Driver of Palmwell', -1, 362, -2.2, { tunic: 0x8a6a3a, legs: 0x4a3a2a, skin: 0x9a6a48, hair: 0x1a1a1a, hat: 'hood', hatc: 0xc8a870 },
    'Palmwell to anywhere, and back again. The youngest Wain, the fastest camels.', 'Palmwell'),
];
// the main towns, south to north to desert, and which driver works where (Dec 27: the Dunehold driver's id is tamsinw, because Tamsin Reed the fen guide already has tamsin)
export const TOWN_ORDER = ['Hollowmere', 'Wayrest', 'Frostwatch', 'Kettlehearth', 'Murkholm', 'Dunehold', 'Palmwell'];
export const CARTERS = { jory: 'Hollowmere', perrin: 'Wayrest', oskar: 'Frostwatch', gunnar: 'Kettlehearth', elsie: 'Murkholm', tamsinw: 'Dunehold', rafi: 'Palmwell' };
