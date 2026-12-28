// One picture per word: drawWord(ctx, key, size) paints the word's
// illustration into the square (x, y)–(x + size, y + size) of a Canvas 2D
// context. Every app draws the same procedural art, no image files.
import { wordFor } from './words.js';
import { strokeShape } from './render/shapes.js';
import { paintItemIcon } from './render/items.js';
import { drawPlush } from './render/plushies.js';
import { drawTvAnimal } from './render/tvAnimals.js';
import { drawCountingHand } from './render/countingHand.js';
import { drawRestaurantDish } from './render/restaurant.js';
import { drawFruit, drawShape, TEACHING_FRUITS } from './render/teaching.js';
import * as O from './render/objects.js';
import { drawFlowerBloom } from './render/flowers.js';
import { drawVegetable } from './render/vegetables.js';

// Before a color is chosen, things are drawn in this neutral teal (not one
// of the ten taught colors).
export const NEUTRAL = '#459e9d';

// Garden flowers in their most usual color (red rose, pink tulip, yellow sunflower).
const FLOWER_HEX = { rose: '#e5484d', tulpe: '#f48fb1', sonnenblume: '#f5b942' };

// Tall heads (the horse's ears, the unicorn's horn) sit a little lower so
// the picture stays inside its square.
const ANIMAL_DROP = { pferd: 8, einhorn: 10 };

const PLUSH_FUR = { hase: '#f4eee4', fuchs: '#e8792f', panda: '#34383b', pinguin: '#69a9dc', teddybaer: '#bd8655' };

// Objects authored in a centered 120-unit square (objects.js).
const OBJECTS = {
  'food:brot': O.bread, 'food:broetchen': O.breadRolls, 'food:waffeln': O.waffles, 'food:muffins': O.muffins,
  'food:suppe': O.soup, 'food:nudeln': O.noodles, 'food:reis': O.rice, 'food:salat': O.salad,
  'food:pfannkuchen': O.pancakes, 'food:kuchen': O.cake, 'food:eis': O.iceCream, 'food:kekse': O.cookies, 'food:obst': O.fruit,
  'drink:wasser': O.water, 'drink:milch': O.milk, 'drink:saft': O.juice, 'drink:tee': O.tea,
  'fruit:zitrone': (c) => O.citrus(c, true), 'fruit:himbeere': O.raspberry, 'fruit:kokosnuss': O.coconut,
  'animal:hund': (c) => O.pet(c, 'dog'), 'animal:katze': (c) => O.pet(c, 'cat'),
  'toy:ball': O.ball, 'toy:puppe': O.doll, 'toy:auto': (c) => O.toyCar(c), 'toy:bauklotze': O.blocks,
  'toy:teddybaer': (c) => drawPlush(c, 'teddybaer', PLUSH_FUR.teddybaer, 0, 0, 104),
  'nature:pflanze': O.pottedPlant, 'nature:busch': O.shrub,
  'farm:scheune': O.barn, 'farm:traktor': O.tractor, 'farm:heu': O.hay, 'farm:futter': O.feed,
  'farm:eimer': O.bucket, 'farm:schwamm': O.sponge,
};

function paintSwatch(ctx, hex) {
  // A round blob of paint with a highlight; the outline keeps white visible.
  ctx.fillStyle = hex; ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
  strokeShape(ctx, 3);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.beginPath(); ctx.ellipse(-14, -16, 10, 6, -0.6, 0, Math.PI * 2); ctx.fill();
}

// Paints the word centered on the current origin, in 120 units.
function paint(ctx, word) {
  const [category, id] = word.key.split(':');
  if (OBJECTS[word.key]) { OBJECTS[word.key](ctx); return; }
  switch (category) {
    case 'color': paintSwatch(ctx, word.hex); return;
    case 'number': drawCountingHand(ctx, word.count, 0, -4, 0.7); return;
    case 'shape': drawShape(ctx, id, 0, 0, 0.8); return;
    case 'fruit': if (TEACHING_FRUITS.includes(id)) drawFruit(ctx, id, 0, 0, 0.8); return;
    case 'food': drawRestaurantDish(ctx, id, 0, 0, 110); return;
    case 'animal':
      if (PLUSH_FUR[id]) drawPlush(ctx, id, PLUSH_FUR[id], 0, id === 'hase' ? 8 : 0, id === 'hase' ? 82 : 88);
      else drawTvAnimal(ctx, id, 0, ANIMAL_DROP[id] ?? 0, 0.8);
      return;
    case 'clothing': paintItemIcon(ctx, id, NEUTRAL, 120); return;
    case 'garden':
      if (FLOWER_HEX[id]) { ctx.translate(-60, -60); drawFlowerBloom(ctx, id, FLOWER_HEX[id], 120); }
      else drawVegetable(ctx, id, 0, 4, 120);
      return;
  }
}

export function hasPicture(key) { return !!wordFor(key); }

// Draws the word for `key` (a universe key or an alias). Returns false,
// drawing nothing, when the key isn't a universe word.
export function drawWord(ctx, key, size, x = 0, y = 0) {
  const word = wordFor(key);
  if (!word) return false;
  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.scale(size / 120, size / 120);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  paint(ctx, word);
  ctx.restore();
  return true;
}
