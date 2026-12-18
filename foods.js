/* FOOD CATALOG: one entry per thing you buy, keyed by a permanent id (also the shop checkmark id: shop.<key>).
   base: the unit recipes are counted in: 'g', 'ml' or 'ea'.
   sold: how the store prices it
     {by:'lb', price}                       priced by weight: buy exactly what you need
     {by:'each', price, g, word}            priced per item; g = grams in one, word = 'medium' etc.
     {by:'pack', price, size, word, show}   priced per pack; size in base units, show = size as printed on the label
   ea: {g, word} optional, how big one piece is (for "about 3 cloves") when base isn't 'ea'.
   prep: how to name it in prep steps ("Dice the <prep>").
   optional: text if you might already have it at home (not counted in the total).
   Prices: Central Market Lovers Lane, centralmarket.com, Dec 17, 2026. */
window.FOODS={
 beef:{name:'93% lean ground beef',aisle:'Meat',img:'beef',base:'g',sold:{by:'lb',price:8.99},label:'CM Natural Angus 93% Extra Lean Ground Beef',note:'The leanest they list; there is no 96/4.'},
 chicken:{name:'Chicken breast',aisle:'Meat',img:'chicken',base:'g',sold:{by:'lb',price:7.50},ea:{g:280,word:'breast'},prep:'chicken',label:'CM Air-Chilled Boneless Skinless Chicken Breast',note:'Priced by the pack, so the cost is an estimate.'},

 sweetpotato:{name:'Sweet potatoes',aisle:'Produce',img:'sweetpotato',base:'g',sold:{by:'each',price:0.88,g:275,word:'medium'},prep:'sweet potatoes'},
 babypotato:{name:'Baby potatoes',aisle:'Produce',img:'babypotato',base:'g',sold:{by:'pack',price:5.98,size:680,word:'bag',show:'24 oz'},ea:{g:30,word:'potato'},label:"Melissa's Baby Medley Potatoes, 24 oz"},
 onion:{name:'Yellow onions',aisle:'Produce',img:'onion',base:'g',sold:{by:'each',price:0.54,g:150,word:'medium'},prep:'yellow onions'},
 redonion:{name:'Red onion',aisle:'Produce',img:'redonion',base:'g',sold:{by:'each',price:1.26,g:150,word:'medium'},prep:'red onion'},
 tomato:{name:'Cherry tomatoes',aisle:'Produce',img:'tomato',base:'g',sold:{by:'lb',price:4.99},ea:{g:14,word:'tomato'},prep:'cherry tomatoes',label:'On-the-vine cherry tomatoes'},
 spinach:{name:'Baby spinach',aisle:'Produce',img:'spinach',base:'g',sold:{by:'pack',price:3.14,size:142,word:'bag',show:'5 oz'},label:'H-E-B Organics Fresh Baby Spinach, 5 oz'},
 basil:{name:'Fresh basil',aisle:'Produce',img:'basil',base:'g',sold:{by:'pack',price:2.68,size:30,word:'bunch',show:'30 g'}},
 greenonion:{name:'Green onions',aisle:'Produce',img:'greenonion',base:'g',sold:{by:'pack',price:0.69,size:100,word:'bunch',show:'100 g'},ea:{g:15,word:'stalk'},prep:'green onions'},
 garlic:{name:'Garlic',aisle:'Produce',img:'garlic',base:'g',sold:{by:'pack',price:0.99,size:50,word:'head'},ea:{g:5,word:'clove'},prep:'garlic'},
 lemon:{name:'Lemon',aisle:'Produce',img:'lemon',base:'ea',sold:{by:'each',price:1.35,g:100,word:'medium'}},
 lime:{name:'Lime',aisle:'Produce',img:'lime',base:'ea',sold:{by:'each',price:0.98,g:65,word:''}},

 eggs:{name:'Large eggs',aisle:'Dairy & eggs',img:'eggs',base:'ea',sold:{by:'pack',price:2.86,size:12,word:'dozen'},label:'H-E-B Grade AA Cage Free Large Eggs, 12 ct'},
 eggwhite:{name:'Liquid egg whites',aisle:'Dairy & eggs',img:'eggwhite',base:'g',sold:{by:'pack',price:5.87,size:980,word:'carton',show:'32 oz'},label:'Bob Evans Liquid Egg Whites, 32 oz',note:'Cheaper than the 16 oz.'},
 boursin:{name:'Boursin Garlic & Fine Herbs',aisle:'Dairy & eggs',img:'boursin',base:'g',sold:{by:'pack',price:5.98,size:150,word:'block',show:'150 g'},note:'In the cheese case.'},
 parmesan:{name:'Parmigiano Reggiano wedge',aisle:'Dairy & eggs',img:'parmesan',base:'g',sold:{by:'pack',price:11.99,size:200,word:'wedge'},prep:'parmesan',label:'La Traversetolese Parmigiano Reggiano DOP',note:'Cheese counter; they can cut about 4 oz for less. Grate it yourself.'},
 mozzarella:{name:'Shredded part-skim mozzarella',aisle:'Dairy & eggs',img:'mozzarella',base:'g',sold:{by:'pack',price:2.98,size:227,word:'bag',show:'8 oz'},label:'H-E-B Low Moisture Part-Skim Mozzarella, shredded',note:'No reduced-fat shreds listed; this is the closest.'},
 yogurt:{name:'Nonfat plain Greek yogurt',aisle:'Dairy & eggs',img:'yogurt',base:'g',sold:{by:'pack',price:4.88,size:907,word:'tub'},label:'H-E-B 17g Protein Nonfat Greek Yogurt, Plain'},
 cottage:{name:'Fat-free cottage cheese',aisle:'Dairy & eggs',img:'cottage',base:'g',sold:{by:'pack',price:6.79,size:320,word:'tub',show:'11.3 oz'},label:'Glenisk Natural Fat Free Cottage Cheese',note:'The only fat-free one listed.'},
 butter:{name:'Whipped butter',aisle:'Dairy & eggs',img:'butter',base:'g',sold:{by:'pack',price:3.94,size:227,word:'tub',show:'8 oz'},label:'Land O Lakes Whipped Salted Butter',note:'No light butter listed.'},
 milk:{name:'Whole milk',aisle:'Dairy & eggs',img:'milk',base:'ml',sold:{by:'pack',price:2.04,size:1893,word:'jug',show:'½ gallon'},label:'H-E-B Whole Milk, ½ gal'},

 pasta:{name:'Egg pasta nests',aisle:'Pantry',img:'pasta',base:'g',sold:{by:'pack',price:4.79,size:250,word:'bag',show:'8.8 oz'},label:'Rummo Egg Nest Fettuccine, 8.8 oz'},
 broth:{name:'Chicken broth',aisle:'Pantry',img:'broth',base:'ml',sold:{by:'pack',price:2.48,size:946,word:'carton',show:'32 oz'},label:'CM Organics Free Range Chicken Broth'},
 tomatopaste:{name:'Tomato paste',aisle:'Pantry',img:'tomatopaste',base:'g',sold:{by:'pack',price:0.92,size:170,word:'can',show:'6 oz'},label:'H-E-B Tomato Paste'},
 chipotle:{name:'Chipotles in adobo',aisle:'Pantry',img:'chipotle',base:'g',sold:{by:'pack',price:1.99,size:198,word:'can',show:'7 oz'},label:'La Costeña Chipotle Peppers in Adobo Sauce'},
 pumpkin:{name:'Pumpkin purée',aisle:'Pantry',base:'g',sold:{by:'pack',price:2.48,size:425,word:'can',show:'15 oz'},label:'H-E-B Organics 100% Pure Pumpkin',note:'Not pie filling.'},
 syrup:{name:'Sugar-free maple syrup',aisle:'Pantry',img:'syrup',base:'ml',sold:{by:'pack',price:2.48,size:355,word:'bottle',show:'12 oz'},label:'Maple Grove Farms Sugar Free Syrup'},
 chips:{name:'Mini chocolate chips',aisle:'Pantry',img:'chips',base:'g',sold:{by:'pack',price:6.99,size:283,word:'bag'},label:'Ghirardelli Mini Semi-Sweet Chocolate Chips',note:"Lily's no-sugar-added: $7.98."},
 flour:{name:'All-purpose flour',aisle:'Pantry',img:'flour',base:'g',sold:{by:'pack',price:2.87,size:907,word:'bag',show:'2 lb'},label:'H-E-B Organics Unbleached All Purpose Flour',optional:'Skip if you have flour.'},
 whey:{name:'Vanilla whey protein',aisle:'Pantry',img:'whey',base:'g',sold:{by:'pack',price:32.37,size:907,word:'tub'},label:'CM Whey Protein Powder, Natural Vanilla',optional:'Skip if you have protein powder.'}
};
