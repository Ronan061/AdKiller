// Dec 25: every town trader sells gear for its own part of the world, so gold stays worth having all the way to level 40.
// Each trader stocks a weapon, a coat and a charm at a few levels across its zone, as rare (blue) gear: better than the
// common and uncommon things creatures drop, below what dungeon bosses give. The potion is sold everywhere.
const RM3 = 1.7;
const price = (L, k) => Math.round(3.2 * Math.pow(L, 1.85) * 1.25 * (k === 'c' ? 0.8 : 1) / 5) * 5 + 20;
const W = L => Math.round((2 + L * 1.3) * RM3), A = L => Math.round((6 + L * 6) * RM3);
const C = L => ({ cr: Math.max(1, Math.round((1 + L * 0.4) * RM3)), rg: Math.max(1, Math.round(L * 0.5)) }); // regen kept at the uncommon rate so fights stay as hard as tuned on Dec 24
// trader: levels, and for each level the weapon, coat and charm names
const STOCK = {
  tobbin: [[3, 'Hollowmere Shortsword', 'Warden\'s Quilted Coat', 'Lamplighter\'s Token'], [5, 'Tobbin\'s Tempered Blade', 'Studded Leather Jerkin', 'Acorn Charm of Luck'], [7, 'Farmguard Longsword', 'Boar-Hide Coat', 'Mossy River Stone'], [9, 'Valewatch Longsword', 'Ringmail Shirt', 'Wolf-Fang Necklace']],
  pike: [[9, 'Quarryman\'s Longsword', 'Quarry Leather Coat', 'Copper Miner\'s Ring'], [11, 'Ridgewatch Longsword', 'Ringmail Hauberk', 'Lucky Pickaxe Charm'], [13, 'Quarry-Forged Blade', 'Coppervein Mail', 'Coppervein Ring'], [15, 'Deepcut Greatsword', 'Stonewarden Mail', 'Granite Heart Amulet']],
  brann: [[15, 'Coldiron Longsword', 'Frostwatch Furcoat', 'Snowmelt Ring'], [17, 'Northgate Warblade', 'Frostwatch Scalemail', 'Icicle Pendant'], [19, 'Rimeheart Greatsword', 'Coldiron Hauberk', 'Frostbite Brooch']],
  mott: [[19, 'Kettlehearth Longsword', 'Furlined Hauberk', 'Hearthstone Charm'], [21, 'Kettlehearth Greatsword', 'Snowdrift Plate', 'Kettle-Brass Ring'], [23, 'Glacier-Forged Warblade', 'Ironbear Mail', 'Pine-Resin Amulet']],
  nessa: [[23, 'Murkholm Longsword', 'Stiltwalker Coat', 'Bog-Pearl Ring'], [25, 'Mirebound Blade', 'Stiltwalker Mail', 'Reed-Woven Charm'], [27, 'Drowned Oak Greatsword', 'Bogiron Mail', 'Marsh-Light Locket'], [29, 'Blackmire Warblade', 'Bogiron Plate', 'Heron-Feather Amulet']],
  oren: [[30, 'Dunehold Sabre', 'Sandsilk Brigandine', 'Caravan Compass Charm'], [32, 'Saltwind Longsword', 'Dunerunner Scale', 'Camel-Bone Ring'], [34, 'Palmwell Longsword', 'Oasis Scale Coat', 'Sunstone Amulet'], [36, 'Redcliff Warblade', 'Sunforged Hauberk', 'Mirage-Glass Brooch']],
  rasha: [[31, 'Sunspan Sabre', 'Lanternweave Coat', 'Blown-Glass Ring'], [33, 'Bridgewarden Longsword', 'Caravan Scale', 'Orange-Blossom Charm'], [35, 'Sundial Greatsword', 'Terrace Guard Mail', 'Prism Amulet'], [38, 'Nine-Year Pane Blade', 'Domeglass Hauberk', 'Saffron Locket']],
  yusel: [[34, 'Tinker\'s Clockwork Blade', 'Brass-Riveted Coat', 'Tinker\'s Gear Ring'], [36, 'Glasswind Longsword', 'Saltglass Mail', 'Oasis Pearl Locket'], [38, 'Sunscar Greatsword', 'Templeguard Plate', 'Scarab Seal Amulet'], [40, 'Sunken Temple Warblade', 'Gilded Temple Hauberk', 'Eye of the Sun Charm']],
};
export const SHOPS = {};
for (const [id, rows] of Object.entries(STOCK)) {
  SHOPS[id] = [{ n: 'Health Potion', k: 'p', price: 8 }];
  for (const [L, w, a, c] of rows) SHOPS[id].push(
    { n: w, k: 'w', r: 3, l: L, d: W(L), price: price(L, 'w') },
    { n: a, k: 'a', r: 3, l: L, h: A(L), price: price(L, 'a') },
    Object.assign({ n: c, k: 'c', r: 3, l: L, price: price(L, 'c') }, C(L)));
}
