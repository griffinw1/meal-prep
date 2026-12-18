/* ENGINE: plan (recipes × batches) → everything the page shows.
   1. scale each recipe's ingredients by its batches
   2. convert every amount to the food's base unit (g / ml / ea)
   3. add the same food up across recipes
   4. round up to what the store sells (by the lb, each, or whole packs) and price it
   5. build the prep list, check-at-home list and the cost each recipe actually uses */
(function(){
const U={g:['g',1],kg:['g',1000],oz:['g',28.35],lb:['g',453.6],ml:['ml',1],l:['ml',1000],cup:['ml',240],tbsp:['ml',15],tsp:['ml',5],ea:['ea',1]};
const DENS={ml:1}; // g per ml when a food counted in g is written in ml (water-like is close enough for home cooking)
function toBase(qty,unit,food){
  unit=unit||food.base; const u=U[unit]; if(!u)throw new Error('Unknown unit '+unit);
  let [kind,f]=u, v=qty*f;
  if(kind===food.base)return v;
  if(kind==='ml'&&food.base==='g')return v*(food.gPerMl||DENS.ml);
  if(kind==='g'&&food.base==='ml')return v/(food.gPerMl||DENS.ml);
  const each=food.ea?food.ea.g:(food.sold&&food.sold.g);
  if(kind==='ea'&&food.base==='g'&&each)return v*each;
  if(kind==='g'&&food.base==='ea'&&each)return v/each;
  throw new Error(`Can't turn ${unit} into ${food.base} for ${food.name}`);
}
const n0=x=>Math.round(x).toLocaleString('en-US');
const trim=x=>String(+x.toFixed(2));
const plural=(w,n)=>!w||n===1?w:/^(dozen|medium|large|small)$/.test(w)?w:/(ch|sh|s|x|o)$/.test(w)?w+'es':w+'s';
function mass(g){const lb=g/453.6;return `${lb>=10?Math.round(lb):trim(Math.round(lb*10)/10)} lb (${g>=1000?trim(Math.round(g/100)/10)+' kg':n0(g)+' g'})`;}
function fmt(v,food){ // an amount in base units, written for people
  if(food.base==='ea'){const r=Math.round(v*2)/2;return `${r} ${plural(food.sold&&food.sold.word||'',r)}`.trim();}
  const s=food.base==='g'?(v>=1000?`${n0(v)} g`:`${n0(v)} g`):`${n0(v)} ml`;
  const e=food.ea||(food.sold&&food.sold.by==='each'&&food.sold);
  if(e&&e.g){const r=v/e.g,k=Math.max(1,r>=4?Math.round(r):Math.round(r*2)/2);return `${s}, ~${k} ${plural(e.word,k)}`.replace(/ +$/,'');}
  return s;
}
const money=n=>'$'+n.toFixed(2);

window.buildPlan=function(spec,R,F){
  const picks=spec.recipes.map(p=>{const r=R[p.ref];if(!r)throw new Error('No recipe '+p.ref);return {r,id:p.ref,b:p.batches||1};});
  const need={}; // food → {total, by:{recipeId: qty}}
  const recipes=picks.map(({r,id,b})=>{
    const ing=r.ingredients.map(i=>{
      if(!i.food)return {id:i.id,item:i.item,amount:b===1?i.amount:`${i.amount} ×${b}`};
      const f=F[i.food]; if(!f)throw new Error('No food '+i.food+' in foods.js');
      const v=toBase(i.qty,i.unit,f)*b;
      const n=need[i.food]||(need[i.food]={total:0,by:{},tags:[]}); n.total+=v; n.by[id]=(n.by[id]||0)+v; if(!n.tags.includes(r.tag))n.tags.push(r.tag);
      return {id:i.id,img:f.img,item:i.item,amount:b===1&&i.say?i.say:fmt(v,f)};
    });
    return {'@type':'Recipe',id,name:r.name+(b>1?` ×${b}`:''),author:r.author,video:r.video,cover:r.cover,snack:!!r.snack,
      recipeYield:{n:r.yield.n*b,unit:r.yield.unit},nutrition:r.nutrition,note:(b>1?`${b} batches: the amounts above are already ×${b}; the steps are written for one batch, so use ${b} of each pan and portion into ${r.yield.n*b}. `:'')+(r.note||''),
      recipeIngredient:ing,recipeInstructions:r.steps};
  });

  // shopping list + what each recipe actually uses
  const use={}; picks.forEach(p=>use[p.id]=0);
  const shop=Object.keys(F).filter(k=>need[k]).map(k=>{
    const f=F[k],s=f.sold,v=need[k].total; let amount,cost,price,unitCost;
    if(s.by==='lb'){cost=v/453.6*s.price;unitCost=s.price/453.6;price=`${money(s.price)}/lb`;
      amount=mass(v)+(f.ea?`, roughly ${Math.max(1,Math.round(v/f.ea.g))}`:'');}
    else if(s.by==='each'){const g=f.base==='ea'?1:s.g,c=Math.max(1,Math.ceil(v/g-0.15));cost=c*s.price;unitCost=s.price/g;price=`${money(s.price)} each`;
      amount=f.base==='ea'?`${c}${s.word?' '+s.word:''}`:`${c} ${s.word} (${c*s.g>=1000?trim(Math.round(c*s.g/100)/10)+' kg':n0(c*s.g)+' g'})`;}
    else {const c=Math.max(1,Math.ceil(v/s.size-0.02));cost=c*s.price;unitCost=s.price/s.size;price=c>1?`${money(s.price)} each`:money(s.price);
      amount=s.word==='dozen'?`${c} dozen`:c>1?`${c} × ${s.show?s.show+' ':''}${plural(s.word,c)}`:`${s.show?s.show+' ':'1 '}${s.word}`;
      if(v<c*s.size*0.6&&f.base!=='ea')amount+=` (need ${fmt(v,f).split(', ')[0]})`;}
    for(const [rid,q] of Object.entries(need[k].by))use[rid]+=q*unitCost;
    return {id:'shop.'+k,aisle:f.aisle,img:f.img,name:f.name,amount,label:f.label,price,cost:Math.round(cost*100)/100,
      for:need[k].tags.join(', '),note:f.note,optional:f.optional};
  });
  const AISLE=['Meat','Produce','Dairy & eggs','Pantry','Frozen','Bakery'];
  shop.sort((a,b)=>(AISLE.indexOf(a.aisle)+99)%99-(AISLE.indexOf(b.aisle)+99)%99);

  // check at home: spices, staples, gear
  const uniq=a=>[...new Set(a)];
  const spices=uniq(picks.flatMap(p=>p.r.spices||[])), staples=uniq(picks.flatMap(p=>p.r.staples||[]));
  const gear={}; picks.forEach(({r,b})=>(r.gear||[]).forEach(g=>{gear[g.item]=(gear[g.item]||0)+g.n*(g.perBatch?b:1);}));
  const nMeals=recipes.filter(r=>!r.snack).reduce((a,r)=>a+r.recipeYield.n,0);
  const gearTxt=[...Object.entries(gear).map(([k,n])=>n>1?`${n} × ${k}`:k),`about ${nMeals} containers`].join(', ');
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  if(spices.length)shop.push({id:'shop.spices',aisle:'Check at home',name:'Spices',amount:'only what’s run out',note:cap(spices.join(', '))+'.'});
  if(staples.length)shop.push({id:'shop.staples',aisle:'Check at home',name:'Staples',amount:'oil, spray, baking',note:cap(staples.join(', '))+'.'});
  shop.push({id:'shop.gear',aisle:'Check at home',name:'Gear',amount:'pans, foil, containers',note:cap(gearTxt)+'.'});

  // mise en place: one row per food + verb, amounts split by recipe when shared
  const chop={};
  picks.forEach(({r,id,b})=>r.ingredients.forEach(i=>{if(!i.prep)return;const k=i.food+'|'+i.prep;
    const c=chop[k]||(chop[k]={food:i.food,verb:i.prep,how:i.how||'',by:[]});c.by.push([r.tag.toLowerCase(),toBase(i.qty,i.unit,F[i.food])*b]);}));
  const chopItems=Object.values(chop).map(c=>{const f=F[c.food],tot=c.by.reduce((a,x)=>a+x[1],0);
    return {id:'prep.'+c.food,img:f.img,text:`${c.verb} the ${f.prep||f.name.toLowerCase()}${c.how}`,
      amount:c.by.length>1?c.by.map(([t,v])=>`${fmt(v,f).split(', ')[0]} for the ${t}`).join(', '):fmt(tot,f)};});
  const extra=g=>picks.flatMap(({r,b})=>(r.mise||[]).filter(m=>m.group===g).map(m=>({...m,amount:b>1&&m.amount&&!/^see/.test(m.amount)?m.amount+' ×'+b:m.amount})));
  const pans=Object.entries(gear).filter(([k])=>/dish|pan/.test(k));
  const prep=[{group:'Chop',items:chopItems},{group:'Measure',items:extra('Measure')},
    {group:'Set out',items:[...(pans.length?[{id:'prep.pans',text:'Pans ready: '+pans.map(([k,n])=>n>1?`${n} × ${k}`:k).join(', '),amount:''}]:[]),...extra('Set out')]}]
    .filter(g=>g.items.length);

  // the cook: a hand-written timeline if the plan has one, otherwise each recipe's steps in order
  const timeline=spec.timeline||picks.flatMap(({r,b})=>r.steps.map((s,i)=>({id:s.id,t:i?'':r.tag+(b>1?' ×'+b:''),text:s.text})));

  const name=spec.name||(s=>s.length>1?s.slice(0,-1).join(', ')+' & '+s[s.length-1]:s[0])(picks.map(p=>p.r.short+(p.b>1?` ×${p.b}`:'')));
  return {id:spec.id,name:name[0].toUpperCase()+name.slice(1),when:spec.when,store:spec.store,storeAddress:spec.storeAddress,priced:spec.priced,
    cookNote:spec.cookNote||'',recipes,shop,prep,timeline,use};
};
})();
