/* RECIPE LIBRARY: every recipe you might prep, keyed by a permanent id. A plan picks recipes from here.
   Ingredient lines:
     {id, food, qty, unit, item, say, prep, how}
       food  = a key in foods.js (it goes on the shopping list); qty + unit = the amount for ONE batch
       unit  = g, kg, oz, lb, ml, l, cup, tbsp, tsp or ea (default: the food's base unit)
       say   = how to write the amount for one batch (optional; scaled batches are written by the engine)
       prep  = a mise-en-place verb ('Dice', 'Halve', 'Grate'…) and how = the rest (', ¾ in')
     {id, item, amount}   no food = pantry line (spices, water), never on the shopping list
   spices / staples: what to check at home.  gear: [{item, n}] pans etc.  mise: extra prep rows.
   Every id is permanent (checkmarks are saved by id): never reuse or renumber. */
window.RECIPES={
 taco:{name:'Taco Beef & Sweet Potato',short:'taco beef',tag:'Taco',author:'Your recipe',video:'',cover:['beef','sweetpotato','onion'],
  yield:{n:5,unit:'bowls'},nutrition:{calories:540,proteinContent:51,carbohydrateContent:49,fatContent:15},
  note:'Central Market has no 96/4 beef, so this uses 93/7 (about 40 kcal more a bowl).',
  ingredients:[
   {id:'taco.beef',food:'beef',qty:1000,item:'93/7 ground beef',say:'1,000 g'},
   {id:'taco.sweetpotato',food:'sweetpotato',qty:1000,item:'Sweet potato, diced ¾ in',say:'1,000 g, ~4 medium',prep:'Dice',how:', ¾ in'},
   {id:'taco.onion',food:'onion',qty:375,item:'Yellow onion, diced',say:'375 g, 2½ medium',prep:'Dice'},
   {id:'taco.spice1',item:'Chili powder, cumin, smoked paprika',amount:'2 tbsp, 2 tsp, 1½ tsp'},
   {id:'taco.spice2',item:'Garlic powder, onion powder, oregano',amount:'1 tsp each'},
   {id:'taco.salt',item:'Salt, pepper',amount:'1½ tsp (9 g), ½ tsp (1 g)'},
   {id:'taco.water',item:'Water',amount:'⅓ cup, 80 ml (80 g)'},
   {id:'taco.yogurt',food:'yogurt',qty:250,item:'Nonfat Greek yogurt (sauce)',say:'250 g, 1 cup'},
   {id:'taco.chipotle',food:'chipotle',qty:20,item:'Chipotles in adobo, minced (sauce)',say:'1–2 peppers, 20 g + 1 tbsp adobo'},
   {id:'taco.lime',food:'lime',qty:1,item:'Lime juice (sauce)',say:'1 lime, 2 tbsp (30 g)'},
   {id:'taco.sauceSpice',item:'Garlic powder, cumin, salt (sauce)',amount:'½ tsp (1.5 g), ¼ tsp (0.5 g), ½ tsp (3 g)'}],
  steps:[
   {id:'taco.st1',text:'Roast the sweet potatoes at 425°F for 25–30 min, flipping halfway. Spray, salt, ½ tsp cumin, ½ tsp chili powder.'},
   {id:'taco.st2',text:'Cook the onion 3–4 min, add the beef and break it up, 6–8 min.'},
   {id:'taco.st3',text:'Add the seasoning and water, simmer 2–3 min until coated.'},
   {id:'taco.st4',text:'Stir the sauce together and taste.'},
   {id:'taco.st5',text:'Portion 5 bowls; sauce in 2 oz side cups.'}],
  spices:['chili powder','cumin','smoked paprika','garlic powder','onion powder','oregano'],staples:['cooking spray','salt','pepper'],
  gear:[{item:'sheet pan',n:1},{item:'small sauce cup',n:5,perBatch:true}],
  mise:[{group:'Measure',id:'prep.tacoSpice',text:'Taco seasoning in a cup',amount:'see Taco'}]},

 bake:{name:'Crispy Potato Breakfast Bake',short:'egg bake',tag:'Bake',author:'FeastRecipes',video:'https://www.youtube.com/shorts/fI1C5GtoJ2U',
  yield:{n:6,unit:'squares'},nutrition:{calories:558,proteinContent:57,carbohydrateContent:35,fatContent:20},
  note:'His recipe plus 450 g more potato. Amounts the video doesn’t give were worked back from his macros; times are mine. Uses 93/7 beef and part-skim mozzarella (what Central Market has).',
  ingredients:[
   {id:'bake.potato',food:'babypotato',qty:1200,item:'Baby potatoes',say:'1,200 g, ~40'},
   {id:'bake.eggs',food:'eggs',qty:6,item:'Whole eggs',say:'6 large, 300 g'},
   {id:'bake.whites',food:'eggwhite',qty:485,item:'Liquid egg whites',say:'2 cups, 485 g'},
   {id:'bake.beef',food:'beef',qty:907,item:'93/7 ground beef',say:'907 g, 2 lb'},
   {id:'bake.herbs',item:'Sage, thyme, fennel seed crushed under a pan (or ¾ tsp ground fennel)',amount:'2 tsp (1.4 g), 1 tsp (1 g), 1 tsp (2 g)'},
   {id:'bake.spice',item:'Garlic powder, smoked paprika, chili flakes',amount:'1 tsp (3 g), 1 tsp (2.3 g), ½ tsp (1 g)'},
   {id:'bake.salt',item:'Salt, pepper: 1 tsp salt + ½ tsp pepper on the beef, ½ tsp salt + ½ tsp pepper in the eggs',amount:'1½ tsp (9 g), 1 tsp (2.3 g)'},
   {id:'bake.tomato',food:'tomato',qty:150,item:'Cherry tomatoes, halved',say:'150 g, ~10',prep:'Halve'},
   {id:'bake.mozz',food:'mozzarella',qty:113,item:'Shredded part-skim mozzarella, rinsed',say:'113 g, 1 cup'},
   {id:'bake.parm',food:'parmesan',qty:30,item:'Parmigiano Reggiano, finely grated',say:'30 g, ⅓ cup',prep:'Grate'},
   {id:'bake.scallion',food:'greenonion',qty:45,item:'Green onions',say:'45 g, 3 stalks',prep:'Slice'}],
  steps:[
   {id:'bake.st1',text:'Boil the potatoes in salted water until fork-tender, 12–15 min. Drain.'},
   {id:'bake.st2',text:'Spray a deep 9×13 and mash the potatoes flat into a crust. Spray, then a pinch of salt and pepper.'},
   {id:'bake.st3',text:'Bake at 425°F until golden and crisp, 25–30 min.'},
   {id:'bake.st4',text:'Brown the beef with the herbs, spices, 1 tsp salt and ½ tsp pepper.'},
   {id:'bake.st5',text:'Whisk the eggs and whites with ½ tsp salt and ½ tsp pepper, pour over the crust, add the beef and tomatoes.'},
   {id:'bake.st6',text:'Rinse the cheese in a strainer, squeeze it dry and scatter it over, then the parmesan.'},
   {id:'bake.st7',text:'Bake uncovered at 375°F until the centre is set (160°F), 25–35 min. Rest 10 min, add green onions, cut 6.'}],
  spices:['sage','thyme','whole fennel seed (you crush it)','garlic powder','smoked paprika','chili flakes'],staples:['cooking spray','salt','pepper'],
  gear:[{item:'9×13 dish',n:1,perBatch:true}],
  mise:[{group:'Measure',id:'prep.sausageSpice',text:'Sausage seasoning in a cup',amount:'see Bake'},
        {group:'Set out',id:'prep.pot',text:'Big pot of salted water on to boil',amount:''}]},

 pasta:{name:'Tomato Basil Boursin Chicken Pasta',short:'Boursin pasta',tag:'Pasta',author:'Adam Wolfe',video:'https://www.youtube.com/shorts/tzBxTYoldjA',
  yield:{n:6,unit:'meals'},nutrition:{calories:544,proteinContent:54,carbohydrateContent:34,fatContent:20},
  note:'His recipe with 2.5 lb chicken (was 2) and the whole Boursin block.',
  ingredients:[
   {id:'pasta.nests',food:'pasta',qty:227,item:'Pasta nests (Rummo egg fettuccine)',say:'227 g dry, 8 oz'},
   {id:'pasta.chicken',food:'chicken',qty:1134,item:'Chicken breast, diced',say:'1,134 g, ~4 breasts',prep:'Dice'},
   {id:'pasta.boursin',food:'boursin',qty:150,item:'Boursin Garlic & Fine Herbs',say:'150 g, 1 block'},
   {id:'pasta.tomato',food:'tomato',qty:340,item:'Cherry tomatoes, halved',say:'340 g, ~25',prep:'Halve'},
   {id:'pasta.redonion',food:'redonion',qty:150,item:'Red onion, diced',say:'150 g, 1 medium',prep:'Dice'},
   {id:'pasta.garlic',food:'garlic',qty:15,item:'Garlic, thinly sliced',say:'15 g, 3 cloves',prep:'Slice',how:' thinly'},
   {id:'pasta.spinach',food:'spinach',qty:30,item:'Fresh spinach',say:'30 g, a big handful'},
   {id:'pasta.paste',food:'tomatopaste',qty:48,item:'Tomato paste',say:'48 g, 3 tbsp'},
   {id:'pasta.oil',item:'Olive oil',amount:'13 g, 1 tbsp'},
   {id:'pasta.broth',food:'broth',qty:600,item:'Chicken broth',say:'600 ml (600 g), 2½ cups + a splash'},
   {id:'pasta.parm',food:'parmesan',qty:50,item:'Parmigiano Reggiano, finely grated',say:'50 g, ½ cup',prep:'Grate'},
   {id:'pasta.lemon',food:'lemon',qty:1,item:'Lemon zest',say:'1 lemon (~2 g zest)'},
   {id:'pasta.basil',food:'basil',qty:10,item:'Fresh basil',say:'10 g, a small handful'},
   {id:'pasta.herbs',item:'Oregano, basil, parsley (dried)',amount:'2 tsp (2 g), 1 tsp (0.7 g), 1 tsp (0.5 g)'},
   {id:'pasta.spice',item:'Garlic powder, chili flakes, pepper (no salt: the broth, Boursin and parmesan bring it)',amount:'1 tsp (3 g), ½ tsp (1 g), ½ tsp (1 g)'},
   {id:'pasta.chickenSpice',item:'For the chicken: garlic powder, Italian seasoning, paprika, salt, pepper',amount:'2 tsp (6 g), 2 tsp (2 g), 1 tsp (2.3 g), ½ tsp (3 g), ½ tsp (1 g)'}],
  steps:[
   {id:'pasta.st1',text:'Oven 400°F. Boursin in the centre of a 9×13, dry pasta nests around it.'},
   {id:'pasta.st2',text:'Tomatoes, onion, garlic and spinach around the nests. Add the tomato paste, seasoning, lemon zest and oil. Pour the broth over.'},
   {id:'pasta.st3',text:'Cover tightly with foil and bake 40 min until the pasta is tender. Stir halfway; add broth if dry.'},
   {id:'pasta.st4',text:'Meanwhile season the chicken and cook it to 165°F.'},
   {id:'pasta.st5',text:'Stir into a creamy sauce, add the chicken and parmesan, then taste and salt only if it needs it. Top with basil, divide into 6.'}],
  spices:['oregano','dried basil','parsley','garlic powder','chili flakes','Italian seasoning','paprika'],staples:['olive oil','salt','pepper','foil'],
  gear:[{item:'9×13 dish',n:1,perBatch:true}],
  mise:[{group:'Measure',id:'prep.pastaSpice',text:'Pasta and chicken seasonings, two cups',amount:'see Pasta'}]},

 bread:{name:'Chocolate Chip Protein Pumpkin Bread',short:'pumpkin bread',tag:'Bread',author:'Adam Wolfe',video:'https://www.youtube.com/shorts/ibHE93PQ4W8',snack:true,
  yield:{n:6,unit:'slices'},nutrition:{calories:306,proteinContent:18,carbohydrateContent:36,fatContent:10},
  note:'A snack, not a meal. His recipe plus ⅓ cup mini chocolate chips, with whole milk instead of almond milk and whipped butter instead of light butter.',
  ingredients:[
   {id:'bread.flour',food:'flour',qty:188,item:'All-purpose flour',say:'188 g, 1½ cups'},
   {id:'bread.whey',food:'whey',qty:60,item:'Vanilla whey protein',say:'60 g, 2 scoops'},
   {id:'bread.eggs',food:'eggs',qty:3,item:'Large eggs',say:'3, 150 g'},
   {id:'bread.pumpkin',food:'pumpkin',qty:245,item:'Pumpkin purée',say:'245 g, 1 cup'},
   {id:'bread.cottage',food:'cottage',qty:170,item:'Fat-free cottage cheese, blended',say:'170 g, ¾ cup'},
   {id:'bread.milk',food:'milk',qty:80,item:'Whole milk',say:'80 ml (83 g), ⅓ cup'},
   {id:'bread.syrup',food:'syrup',qty:60,item:'Sugar-free maple syrup',say:'60 ml (~65 g), ¼ cup'},
   {id:'bread.butter',food:'butter',qty:20,item:'Whipped butter, melted',say:'20 g, 2 tbsp'},
   {id:'bread.leaven',item:'Baking powder, baking soda',amount:'2 tsp (9 g), ½ tsp (2.5 g)'},
   {id:'bread.spice',item:'Pumpkin pie spice, vanilla, salt',amount:'2 tsp (3.5 g), 1 tsp (4 g), ¼ tsp (1.5 g)'},
   {id:'bread.chips',food:'chips',qty:55,item:'Mini chocolate chips',say:'55 g, ⅓ cup, plus a few'}],
  steps:[
   {id:'bread.st1',text:'Oven 350°F. Line a 9×5 loaf pan with parchment.'},
   {id:'bread.st2',text:'Whisk the wet: eggs, pumpkin, blended cottage cheese, milk, butter, syrup, vanilla.'},
   {id:'bread.st3',text:'Whisk the dry: flour, protein, baking powder, soda, spice, salt. Toss the chips in the dry so they don’t sink.'},
   {id:'bread.st4',text:'Fold wet into dry until just combined. Into the pan; press a few chips on top.'},
   {id:'bread.st5',text:'Bake about 50 min (check at 40; foil if browning). Cool 15–20 min in the pan, cut 6.'}],
  spices:['pumpkin pie spice'],staples:['baking powder','baking soda','vanilla','salt','parchment'],
  gear:[{item:'9×5 loaf pan',n:1,perBatch:true}],
  mise:[{group:'Measure',id:'prep.cottage',text:'Blend the cottage cheese smooth',amount:'170 g'}]}
};
