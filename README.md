# Meal prep board

Live: https://griffinw1.github.io/meal-prep/

The board is built from three files:

| File | What's in it |
|---|---|
| `recipes.js` | The recipe library. Every recipe you might prep, with real quantities for one batch. |
| `foods.js` | One entry per thing you buy: aisle, photo, and how Central Market sells it (by the lb, each, or by the pack with size and price). |
| `engine.js` | Works out everything else: scales recipes by batches, converts units, adds the same food up across recipes, rounds up to whole packs, prices it, and builds the prep list, check-at-home list and cost per meal. |

`index.html` only says **which recipes and how many batches** (the `SPEC` block), plus an optional hand-written cook timeline.

## Try a combo without editing anything
Add `?r=` to the link, with `*N` for batches:

- `https://griffinw1.github.io/meal-prep/?r=pasta*2,bread`
- `?r=taco*3`

Each combo gets its own checklist.

## Plan a new shop
In `index.html`, change `SPEC.recipes`, give `SPEC.id` a new value (this starts a fresh checklist), update `when`, and delete `timeline` unless you write a new one. Without a timeline, the Cook tab lists each recipe's steps in turn.

## Add a recipe
1. Add it to `recipes.js`. Every ingredient that you buy gets `food:` (a key in `foods.js`) plus `qty` and `unit` for one batch. Spices and water are plain `{id, item, amount}` lines.
2. If a food is new, add it to `foods.js` with its Central Market product, price and pack size, then drop a 160 px photo at `img/<food>.webp` and credit it in `credits.html`.
3. Ids are permanent, because checkmarks are saved by id. Never reuse or renumber them.

Units: g, kg, oz, lb, ml, l, cup, tbsp, tsp, ea.
