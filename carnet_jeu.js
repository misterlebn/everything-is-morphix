/* Branchement du carnet (carnet.js) dans Everything is Morphix (V01.04.00).
   Chargé en fin de page par <script src="carnet.js"> puis <script src="carnet_jeu.js">. À garder dans les sources de construction.
   Récompenses en éclats (talents) ; rien ne se perd si l'on saute un jour. */
(function(){
const EC=m=>10*m,ER=m=>40*m;
const en=()=>L_()==='en';
if(window.Carnet)Carnet.init({id:'morphix',lang:()=>L_(),data:()=>SAVE,persist:()=>save(),
 visible:()=>!$('title').hidden,canAuto:()=>!!SAVE.tuto&&((M().st.kill||0)>0||(M().st.raise||0)>0),pos:{left:'16px',top:'132px'},
 counters:()=>{const s=M().st;return{kill:s.kill||0,guard:s.guard||0,win:s.win||0,island:s.island||0,combo:s.combo||0,perfect:s.perfect||0,alpha:s.alpha||0,dead:s.dead||0,raise:s.raise||0,nkill:s.nkill||0,wave:s.wave||0,contract:s.contract||0,colossus:s.colossus||0,morph:s.morph||0,biome:s.biome||0,isl:s.isl||0,bit:s.bit||0,pick:s.pick||0,sell:s.sell||0,feed:s.feed||0,species:Object.values(SAVE.bestiary||{}).filter(v=>v>0).length,rank:(SAVE.ranch&&SAVE.ranch.best)||0,pet:(SAVE.ranch&&SAVE.ranch.petLvl)||0}},
 xp:{kill:4,guard:120,win:1500,island:250,combo:6,perfect:10,alpha:60,dead:150,raise:5,nkill:2,wave:120,contract:150,colossus:400,morph:40,biome:80,isl:150,bit:.5,pick:3,sell:30,feed:20,species:200,rank:250,pet:120},xpBase:500,xpStep:2600,
 give:(k,m)=>{ecAdd(k==='rare'?ER(m):EC(m))},
 cashTxt:m=>'+'+EC(m)+(en()?' shards':' éclats'),rareTxt:m=>'+'+ER(m)+(en()?' shards':' éclats'),cashIcon:'💎',rareIcon:'💠',
 unitHelp:()=>en()?'💎 = 10 shards, 💠 = 40 shards, to spend on talents.':'💎 = 10 éclats, 💠 = 40 éclats, à dépenser en talents.',
 toast:m=>toast(m),
 xpHelp:()=>en()?'Everything gives XP: creatures defeated, guardians, islands, combos, perfect dodges, alphas, soldiers raised, waves, contracts, new species tasted, slime ranks. Your daily challenges and trophies are still in their usual menus.':'Tout rapporte de l’XP : créatures vaincues, gardiens, îles, combos, esquives parfaites, alphas, soldats relevés, vagues, contrats, nouvelles espèces goûtées, rangs des slimes. Tes défis du jour et trophées restent dans leurs menus habituels.'});
})();
