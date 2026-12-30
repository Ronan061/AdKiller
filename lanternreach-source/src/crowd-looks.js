// The people of the street: who they are and what they wear. They have no names and nothing to say, so nobody mistakes them for someone with a quest.
const L = (tunic, legs, skin, hair, o) => ({ tunic, legs, skin, hair, ...o });
export const CROWD = [ // [name, words from the wardrobe, look]
  // the sand
  ['cs1', 'wrap full robe', L(0xe0c89a, 0x6a4a34, 0x94603e, 0x2a1c14, { robe: true, beard: true, hat: 'hood', hatc: 0xd8d0c0 })], ['cs2', 'f long robe scarf', L(0x2a7f8a, 0x4a3426, 0xa9704a, 0x1a1210, { robe: true })],
  ['cs3', 'wrap short jerkin', L(0xc8843a, 0x5a4030, 0x8a5a3a, 0x1a1210, { hat: 'hood', hatc: 0xa8402f })], ['cs4', 'f bun work', L(0xe8dcc0, 0x7a4a5a, 0x9a6844, 0x241710, { apron: 0xb8472c })],
  ['cs5', 'old full robe cowl', L(0x8a6a4a, 0x5a4030, 0x7a4a2e, 0xd8d4cc, { robe: true, beard: true })], ['cs6', 'f wrap jerkin bracer', L(0xa83a44, 0x4a3a34, 0xb07850, 0x2a1c14, { hat: 'hood', hatc: 0xe0b060 })],
  // the snow
  ['cw1', 'fur full coat scarf', L(0x4a5a78, 0x3a2f28, 0xd9a07c, 0x3a2418, { beard: true })], ['cw2', 'f fur braid coat', L(0x7a3a34, 0x3f3530, 0xe6b48f, 0xb98a4a, {})],
  ['cw3', 'cap moustache work jerkin', L(0x6a7a6a, 0x3a3230, 0xc98a62, 0x6a4a2d, {})], ['cw4', 'f long robe shawl', L(0x5a4a6a, 0x2f2a30, 0xe2b896, 0x8a3a1c, { robe: true })],
  ['cw5', 'old long coat shawl', L(0x6a5a48, 0x3a3230, 0xd9a07c, 0xc8c4bc, { beard: true })], ['cw6', 'f bun work scarf', L(0x3f6a6c, 0x4a3a30, 0xc98a62, 0x3a2418, { apron: 0xc8b890 })],
  // the vale and its farms
  ['cv1', 'straw short work jerkin', L(0xc9b48a, 0x5a4632, 0xd9a07c, 0x7a4a24, { beard: true, hatc: 0x9a4a34 })], ['cv2', 'f braid work', L(0x5f7f9a, 0x6a4a3a, 0xe6b48f, 0xa8642c, { apron: 0xe4dcc8 })],
  ['cv3', 'cap moustache waistcoat', L(0xd8ccb0, 0x4a4038, 0xc98a62, 0x4a3020, { hatc: 0x5a6a4a })], ['cv4', 'f straw long', L(0x8a9a5a, 0x6a4632, 0xd9a07c, 0x5a3420, { hatc: 0xb8543a })],
  ['cv5', 'old long shawl', L(0x7a5a4a, 0x4a3a30, 0xd8a684, 0xcfc8bc, { beard: true })], ['cv6', 'f bun scarf', L(0xa8553f, 0x4a3a34, 0xb9805a, 0x2a1c14, {})],
  // the marsh
  ['cm1', 'wide full coat', L(0x5a6a58, 0x3a3a34, 0xc98a62, 0x4a3a2a, { beard: true, hatc: 0x4a5248 })], ['cm2', 'f hoodless long shawl', L(0x4a6a72, 0x3f3a34, 0xe2b896, 0x5a3a24, {})],
  ['cm3', 'hood jerkin bracer', L(0x6a5a3a, 0x3a362e, 0xb9805a, 0x2a2018, { hat: 'hood', hatc: 0x54624a })], ['cm4', 'f braid work scarf', L(0x7a6a8a, 0x3f3a38, 0xd9a07c, 0x8a5a2c, { apron: 0x9aa088 })],
];
