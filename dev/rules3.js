const T=require('targaryen'),A=require('assert'),r=require('../database.rules.json');const U={};for(const u of 'oabcz')U[u]={n:u,k:u,at:1};delete U.z;
let D=T.database(r,{config:{owner:'o',invite:'xxxx'},members:{b:'xxxx'},users:U,names:{o:'o',a:'a',b:'b',c:'c'},ashz:{},rooms:{ABCD:{host:'a',mem:{a:{n:'a'}}}}});
const w=(u,p,v,ok)=>{const x=D.as({uid:u}).write('/'+p,v,undefined,Date.now());A.equal(x.allowed,ok,[u,p,JSON.stringify(v)].join(' '));if(x.allowed)D=x.newDatabase},rd=(u,p,ok)=>A.equal(D.as({uid:u}).read('/'+p).allowed,ok,u+' read '+p);
// nobody becomes a friend without the other side
w('a','fr/a/b',true,false);w('a','fr/b/a',true,false);w('c','fr/a/b',true,false);w('a','frq/b/a',1,true);w('c','frq/b/a',2,false);w('a','frq/a/a',1,false);w('a','frq/zz/a',1,false);
w('a','fr/a/b',true,false);w('b','fr/b/a',true,true);w('b','fr/a/b',true,true);w('b','frq/b/a',null,true);rd('a','fr/a',true);rd('b','fr/a',false);rd('a','frq/b',false);rd('a','frq/b/a',true);rd('b','frq/b',true);
w('a','fr/a/b',null,true);w('a','fr/b/a',null,true);w('a','fr/a/b',true,false);w('a','fr/a/o',false,true);w('a','fr/o/a',false,true);w('c','fr/a/o',null,false);w('a','fr/a/b','x',false);
// ten
w('a','ten/a',{b:50,ms:40000,at:1},true);w('a','ten/a',{b:40,ms:30000,at:1},false);w('a','ten/a',{b:50,ms:45000,at:1},false);w('a','ten/a',{b:50,ms:30000,at:1},true);w('a','ten/a',{b:60,ms:90000,at:1},true);w('a','ten/a',{b:101,ms:9000,at:1},false);w('a','ten/a',{b:100,ms:10,at:1},false);w('b','ten/a',{b:70,ms:9000,at:1},false);w('a','ten/a',null,false);rd('b','ten',true);
w('a','ext/a/xg',1,true);w('a','pro/a/b1','n1',true);w('a','pro/a/b2','n4',false);
// thrown out: loses everything, the record stays, and can be let back in
w('a','ban/b',true,false);w('o','ban/o',true,false);w('o','ban/b',true,true);rd('b','users',false);rd('b','rooms/ABCD',false);rd('b','ashz',false);rd('b','ban/b',true);w('b','ext/b/xg',1,false);w('b','users/b',{n:'b',k:'b',at:2},false);w('b','names/bb','b',false);w('o','ban/b',null,true);rd('b','users',true);
console.log('rules3 ok');
