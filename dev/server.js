// local stand-in for the realtime database: every read and write goes through the real rules file
const http=require('http'),fs=require('fs'),path=require('path'),WS=require('ws'),T=require('targaryen');
const rules=JSON.parse(fs.readFileSync(path.join(__dirname,'../database.rules.json')));
let D=T.database(rules,{}),log=[];const cl=new Set();
const val=p=>{let v=D.root.$value?D.root.$value():D.root.val();for(const k of p.split('/').filter(Boolean))v=v&&v[k];return v===undefined?null:v};
const ser=v=>JSON.parse(JSON.stringify(v===undefined?null:v),(k,x)=>x&&x['.sv']==='timestamp'?Date.now():x);
const clean=v=>{if(v===null||typeof v!=='object')return v;const o={};let n=0;for(const k in v){const x=clean(v[k]);if(x!==null&&x!==undefined){o[k]=x;n++}}return n?o:null};
const can=(c,op,p,v)=>{const A=c.uid?{uid:c.uid}:null,d=D.as(A);const r=op==='r'?d.read('/'+p):d.write('/'+p,v,undefined,Date.now());if(op==='w'&&r.allowed)D=r.newDatabase;if(!r.allowed)log.push([c.uid,op,p]);return r.allowed};
const fire=()=>cl.forEach(c=>c.subs.forEach((s,id)=>{if(!can(c,'r',s.p)){c.send({ev:id,err:1});c.subs.delete(id);return}const j=JSON.stringify(val(s.p));if(j!==s.j){s.j=j;c.send({ev:id,v:JSON.parse(j)})}}));
const raw=(p,v)=>{D=T.database(rules,(()=>{const r=val('')||{};const ks=p.split('/');let o=r;ks.slice(0,-1).forEach(k=>o=o[k]=o[k]||{});if(v===null)delete o[ks.at(-1)];else o[ks.at(-1)]=v;return clean(r)||{}})())};
let ver=''; // a pretend version stamp, to test the update screen
const srv=http.createServer((q,s)=>{const u=q.url.split('?')[0];if(u==='/__log'){s.end(JSON.stringify(log));return}if(u==='/__val'){s.end(JSON.stringify(val(decodeURIComponent(q.url.split('?')[1]||''))));return}
  if(u==='/__v'){ver=q.url.split('?')[1]||'';return s.end('ok')}
  if(ver&&(u==='/'||u==='/index.html')){if(ver==='down'){q.socket.destroy();return}s.setHeader('content-type','text/html;charset=utf-8');return s.end(fs.readFileSync(path.join(__dirname,'../site/index.html'),'utf8').replace(/((?:js|css)\/[a-z]+\.(?:js|css))"/g,'$1?v='+ver+'"'))}
  if(u==='/js/config.js'){s.setHeader('content-type','text/javascript');s.end('const FB=null,DEV=true;');return}
  const f=path.join(__dirname,'../site',u==='/'?'index.html':decodeURIComponent(u));if(!fs.existsSync(f)){s.statusCode=404;return s.end()}
  s.setHeader('content-type',{'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webmanifest':'application/json'}[path.extname(f)]||'');s.end(fs.readFileSync(f))});
new WS.Server({server:srv}).on('connection',w=>{const c={uid:null,subs:new Map(),bye:[],send:o=>w.readyState===1&&w.send(JSON.stringify(o))};cl.add(c);
  w.on('message',m=>{m=JSON.parse(m);const ok=(e,v)=>c.send({id:m.id,ok:e,v});
    if(m.t==='auth'){c.uid=m.uid;return ok(1)}
    if(m.t==='get')return can(c,'r',m.p)?ok(1,val(m.p)):ok(0);
    if(m.t==='on'){if(!can(c,'r',m.p)){ok(0);return}c.subs.set(m.id,{p:m.p,j:JSON.stringify(val(m.p))});return c.send({ev:m.id,v:val(m.p)})}
    if(m.t==='off'){c.subs.delete(m.k);return}
    if(m.t==='set'){const r=can(c,'w',m.p,clean(ser(m.v)));ok(r?1:0);if(r)fire();return}
    if(m.t==='upd'){let r=true;for(const k in m.v)r=can(c,'w',m.p+'/'+k,clean(ser(m.v[k])))&&r;ok(r?1:0);fire();return}
    if(m.t==='bye'){c.bye=c.bye.filter(b=>b[0]!==m.p);if(!m.cancel)c.bye.push([m.p,m.v]);return ok(1)}});
  w.on('close',()=>{cl.delete(c);c.bye.forEach(([p,v])=>can(c,'w',p,v));fire()})});
srv.listen(+process.env.PORT||8200,()=>console.log('up'));
