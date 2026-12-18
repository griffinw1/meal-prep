# Meal prep board

Redesign shipped Dec 17, 2026 (tokens, aisle-sorted Shop with packshots, mise-en-place Cook, schema.org-shaped PLAN, permanent ids + migration, credits.html).
Pumpkin purée has no licensed photo yet, so it shows text only.

## Next: make it work for any set of recipes (Griffin, Dec 17)
Griffin wants the board to be "dynamic for any recipe, or any group of recipes I'm bulk shopping/cooking for".
Plan (see the /reframe answer in chat):
- A plan = a list of recipe references + a batch multiplier each (`{recipe:'bake', batches:2}`). Shop, Cook, Macros and Cost are
  all computed from it, not hand-written.
- Ingredients become structured: quantity + unit + canonical food (`{food:'onion-yellow', qty:375, unit:'g'}`). Aggregate across
  recipes into one list, roll up to buyable pack sizes, and map each food to a store product (Central Market label, price, aisle).
- Recipe source of truth = the Overworld cookbook (`~/OverworldData/kitchen/reels/*.json` + `import/kitchen.json`), not a copy
  inside this page. Do the redesign (steps 1–7 above) first, then this.


**Done Dec 17:** recipes.js + foods.js + engine.js (scale, convert, aggregate, round to packs, price). See README.md. Still open: macros are typed per recipe rather than computed from USDA data; pulling recipes from the Overworld cookbook; refreshing prices.
