/* Zauberwürfel: Modell und Löser nach der Anfängermethode in 7 Schritten, aus Florians App Wohlzeit (nur Regeln, keine Anzeige).
   Flächen: 0 oben U, 1 rechts R, 2 vorn F, 3 unten D, 4 links L, 5 hinten B. Farbe eines Aufklebers = Nummer seiner Heimatfläche.
   CB.mv(c, 'R'|"R'"|'R2') dreht; CBS.solve(c) → [{ st: Schritt 0–6, seq: [Züge] }], Fläche 3 (Kompassrose) unten, 0 (Sonne) oben.
   CBS.weg(c) → derselbe Weg in erklärbaren Teilen: [{ st, art, k, muster: [Züge], mal, m: [alle Züge], f: [Symbole des Steins], lage }]
   k = Blickrichtung: Die Seite ORD[k] (F R B L) liegt vorne, dann passen die Buchstaben der Anleitung (CBS.buchstabe). */
(function (g) {
  'use strict';
  const CB=(()=>{
    const N=[[0,1,0],[1,0,0],[0,0,1],[0,-1,0],[-1,0,0],[0,0,-1]];
    const BAS=[[[1,0,0],[0,0,1]],[[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0]],[[1,0,0],[0,0,-1]],[[0,0,1],[0,-1,0]],[[-1,0,0],[0,-1,0]]];
    const ST=[];
    for(let f=0;f<6;f++){const n=N[f],[u,v]=BAS[f];for(let j=0;j<3;j++)for(let i=0;i<3;i++){const p=[0,1,2].map(k=>n[k]*1.5+u[k]*(i-1)+v[k]*(j-1));ST.push({f,i,j,p,n,c:[0,1,2].map(k=>n[k]+u[k]*(i-1)+v[k]*(j-1))});}}
    const rot=(p,ax,s)=>{const [x,y,z]=p;if(ax===0)return [x,-s*z,s*y];if(ax===1)return [s*z,y,-s*x];return [-s*y,s*x,z];};
    const key=(p,n)=>p.map(v=>Math.round(v*2)).join(',')+'|'+n.join(',');
    const IDX={};ST.forEach((s,k)=>{IDX[key(s.p,s.n)]=k;});
    /* Drehung um Achse ax (0 x,1 y,2 z), Schicht l (-1,0,1), Richtung s (+1 = mathematisch positiv) */
    const PC={};
    function perm(ax,l,s){const k=ax+'/'+l+'/'+s;if(PC[k])return PC[k];const P=new Int8Array(54);
      for(let a=0;a<54;a++){const st=ST[a];if(Math.round(st.c[ax])!==l){P[a]=a;continue;}const b=IDX[key(rot(st.p,ax,s),rot(st.n,ax,s))];P[a]=b;}return PC[k]=P;}
    /* Notation: Fläche im Uhrzeigersinn von außen = Drehung um ihre Normale mit s=-1 */
    const FACE={U:[1,1,-1],D:[1,-1,1],R:[0,1,-1],L:[0,-1,1],F:[2,1,-1],B:[2,-1,1]};
    function mv(c,m){const f=FACE[m[0]],t=m.length>1?(m[1]==='2'?2:-1):1;let st=c;for(let r=0;r<(t===2?2:1);r++){const P=perm(f[0],f[1],f[2]*(t===-1?-1:1));const o=new Int8Array(54);for(let a=0;a<54;a++)o[P[a]]=st[a];st=o;}return st;}
    const solved=()=>{const c=new Int8Array(54);for(let a=0;a<54;a++)c[a]=ST[a].f;return c;};
    const parse=s=>s.trim().split(/\s+/).filter(Boolean);
    const run=(c,seq)=>{(typeof seq==='string'?parse(seq):seq).forEach(m=>{c=mv(c,m);});return c;};
    const inv=seq=>parse(typeof seq==='string'?seq:seq.join(' ')).reverse().map(m=>m.length>1?(m[1]==='2'?m:m[0]):m+"'");
    /* Würfelchen */
    const CUB={};ST.forEach((s,k)=>{const q=s.c.join(',');(CUB[q]=CUB[q]||[]).push(k);});
    const cubies=Object.keys(CUB).map(q=>({p:q.split(',').map(Number),s:CUB[q]})).filter(c=>c.s.length>1);
    const isSol=(c,cb)=>cb.s.every(k=>c[k]===ST[k].f);
    const EDG=cubies.filter(c=>c.s.length===2),COR=cubies.filter(c=>c.s.length===3);
    const at=(f,i,j)=>f*9+j*3+i;
    return {N,ST,mv,run,inv,solved,parse,cubies,EDG,COR,isSol,at,perm,FACE,rot};
  })();
  /* Anfängermethode mit Weiß unten (D), Gelb oben (U). Liefert Schritte [{st,seq}] */
  const CBS=(()=>{
    const {mv,run,inv,EDG,COR,isSol,ST}=CB;
    const ORD=['F','R','B','L'];
    const rk=(alg,k)=>CB.parse(alg).map(m=>{const i=ORD.indexOf(m[0]);return i<0?m:ORD[(i+k)%4]+m.slice(1);});
    const lay=y=>c=>c.p[1]===y;
    const dE=EDG.filter(lay(-1)),dC=COR.filter(lay(-1)),mE=EDG.filter(lay(0)),uE=EDG.filter(lay(1)),uC=COR.filter(lay(1));
    let TL=null; /* sammelt erklärbare Teile, solange weg() läuft */
    const merk=(m,t)=>{if(TL&&m.length)TL.push(Object.assign({m:m.slice()},t));};
    const farben=(c,cb)=>cb.s.map(k=>c[k]);
    const all=(c,L)=>L.every(cb=>isSol(c,cb));
    const G=[c=>all(c,dE),c=>all(c,dE)&&all(c,dC),c=>all(c,dE)&&all(c,dC)&&all(c,mE),
      c=>G[2](c)&&uE.every(cb=>cb.s.every(k=>ST[k].f!==0||c[k]===0)),
      c=>G[2](c)&&all(c,uE),
      c=>G[4](c)&&uC.every(cb=>{const want=cb.s.map(k=>ST[k].f).sort().join(),have=cb.s.map(k=>c[k]).sort().join();return want===have;}),
      c=>all(c,CB.cubies)];
    /* Suche über Makros */
    function search(c,goal,alpha,maxD){if(goal(c))return [];
      for(let d=1;d<=maxD;d++){const path=[];const rec=(s,dd)=>{if(dd===0)return goal(s);for(let a=0;a<alpha.length;a++){if(path.length&&alpha[a].g!=null&&alpha[a].g===path[path.length-1].g)continue;path.push(alpha[a]);if(rec(run(s,alpha[a].m),dd-1))return true;path.pop();}return false;};
        if(rec(c,d)){const o=path.flatMap(x=>x.m);o.teile=path.slice();return o;}}
      return null;}
    const UU=['U',"U'",'U2'];
    const MOV=['U','D','R','L','F','B'].flatMap(f=>[f,f+"'",f+'2']).map(m=>({m:[m],g:m[0]}));
    function cross(c){const out=[];for(let n=0;n<4;n++){const done=dE.filter(cb=>isSol(c,cb));if(done.length===4)break;
        let best=null;for(const cb of dE){if(isSol(c,cb))continue;const g=s=>done.every(x=>isSol(s,x))&&isSol(s,cb);const r=search(c,g,MOV,6);if(r&&(!best||r.length<best.length)){best=r;best.cb=cb;}if(best&&best.length<=2)break;}
        if(!best)return null;const sf=best.cb.s.map(k=>ST[k].f).find(f=>f!==3);merk(best,{art:'kreuz',k:[2,1,5,4].indexOf(sf),f:[3,sf]});c=run(c,best);out.push(...best);}
      return {c,seq:out};}
    const slotK=cb=>{const x=cb.p[0],z=cb.p[2];return z===1&&x===1?0:x===1&&z===-1?1:z===-1&&x===-1?2:3;}; /* vorn-rechts je Rahmen */
    function corners(c){const out=[];const app=(a,t)=>{merk(a,t);c=run(c,a);out.push(...a);};
      for(let guard=0;guard<12&&!G[1](c);guard++){
        const tgt=dC.find(cb=>!isSol(c,cb));const cols=tgt.s.map(k=>ST[k].f).sort().join();const k=slotK(tgt);const sexy=rk("R U R' U'",k);
        let loc=COR.find(cb=>cb.s.map(q=>c[q]).sort().join()===cols);
        if(loc.p[1]===-1){app(rk("R U R' U'",slotK(loc)),{art:'eckeRaus',k:slotK(loc),f:farben(c,loc)});loc=COR.find(cb=>cb.s.map(q=>c[q]).sort().join()===cols);}
        for(let u=0;u<4&&!(loc.p[0]===tgt.p[0]&&loc.p[2]===tgt.p[2]);u++){app(['U'],{art:'eckeHin',k,f:farben(c,loc)});loc=COR.find(cb=>cb.s.map(q=>c[q]).sort().join()===cols);}
        for(let r=0;r<6&&!isSol(c,tgt);r++)app(sexy,{art:'eckeRein',k,f:tgt.s.map(q=>ST[q].f)});}
      return G[1](c)?{c,seq:out}:null;}
    const RI="U R U' R' U' F' U F",LI="U' L' U L U F U' F'";
    function middle(c){const out=[];const app=(a,t)=>{merk(a,t);c=run(c,a);out.push(...a);};
      for(let guard=0;guard<16&&!G[2](c);guard++){
        const e=uE.find(cb=>cb.s.every(k=>c[k]!==0));
        if(!e){const bad=mE.find(cb=>!isSol(c,cb));app(rk(RI,slotK(bad)),{art:'kanteRaus',k:slotK(bad),f:farben(c,bad)});continue;}
        const side=e.s.find(k=>ST[k].f!==0),top=e.s.find(k=>ST[k].f===0),col=c[side];
        let k=-1,us=0;for(let u=0;u<4;u++){let cc=c;for(let q=0;q<u;q++)cc=mv(cc,'U');const ed=uE.find(cb=>cb.s.some(x=>cc[x]===col&&ST[x].f===col)&&cb.s.every(x=>cc[x]!==0)&&cb.s.map(x=>cc[x]).sort().join()===e.s.map(x=>c[x]).sort().join());if(ed){us=u;break;}}
        const ff=[2,1,5,4].indexOf(col),fb=farben(c,e);for(let q=0;q<us;q++)app(['U'],{art:'kanteHin',k:ff,f:fb});
       const tc=c[uE.find(cb=>cb.s.some(x=>ST[x].f===col&&c[x]===col)&&cb.s.every(x=>c[x]!==0)).s.find(x=>ST[x].f===0)];
        const rightCol=[2,1,5,4][(ff+1)%4];app(rk(tc===rightCol?RI:LI,ff),{art:tc===rightCol?'kanteRechts':'kanteLinks',k:ff,f:fb});}
      return G[2](c)?{c,seq:out}:null;}
    const AL=(alg,vor)=>(vor?[[],['U'],["U'"],['U2']]:[[]]).flatMap(u=>[0,1,2,3].map(k=>({m:u.concat(rk(alg,k)),u,k})));
    const A4=AL("F R U R' U' F'"),A5=AL("R U R' U R U2 R'",true).concat(UU.map(m=>({m:[m],g:'U'}))),A6=AL("U R U' L' U R' U' L");
    function orient(c){const out=[];const app=(a,t)=>{merk(a,t);c=run(c,a);out.push(...a);};const fr=COR.find(cb=>cb.p[0]===1&&cb.p[1]===1&&cb.p[2]===1);const top=fr.s.find(k=>ST[k].f===0);
      for(let i=0;i<4;i++){const fb=farben(c,fr);for(let r=0;r<6&&c[top]!==0;r++)app(CB.parse("R' D' R D"),{art:'eckeDrehen',k:0,f:fb});if(!all(c,CB.cubies))app(['U'],{art:'naechsteEcke',k:0,f:[]});}
      const f=search(c,G[6],UU.map(m=>({m:[m]})),1);if(f==null)return null;app(f,{art:'ende',k:0,f:[]});return {c,seq:out};}
    function solve(c){const steps=[];let r;
      const push=(i,res)=>{if(!res)throw new Error('step '+i);steps.push({st:i,seq:simp(res.seq)});c=res.c;};
      push(0,cross(c));push(1,corners(c));push(2,middle(c));
      for(const [i,alpha,d] of [[3,A4,3],[4,A5,3],[5,A6,3]]){const s=search(c,G[i],alpha,d);if(s==null)throw new Error('step '+i);if(TL)oben(i,c,s.teile||[]);push(i,{c:run(c,s),seq:s});}
      push(6,orient(c));return steps;}
    /* Schritte 4–6: Teile aus der Suche benennen; lage = was vor dem Muster oben zu sehen ist */
    function oben(st,c,teile){for(const t of teile){
        if(t.k==null){merk(t.m,{art:'sonneEnde',k:0,f:[]});c=run(c,t.m);continue;}
        if(t.u.length){merk(t.u,{art:'sonneHin',k:t.k,f:[]});c=run(c,t.u);}
        const a=t.m.slice(t.u.length);let lage='';
        if(st===3){const an=uE.filter(cb=>cb.s.every(k=>ST[k].f!==0||c[k]===0));lage=!an.length?'punkt':an[0].p[0]===-an[1].p[0]&&an[0].p[2]===-an[1].p[2]?'linie':'winkel';}
        merk(a,{art:['kreuzOben','sonneKante','eckenTausch'][st-3],k:t.k,f:[],lage});c=run(c,a);}}
    function weg(c){TL=[];let roh;const teile=[];
      try{solve(c);roh=TL;}finally{TL=null;}
      const ST7={kreuz:0,eckeRaus:1,eckeHin:1,eckeRein:1,kanteRaus:2,kanteHin:2,kanteRechts:2,kanteLinks:2,kreuzOben:3,sonneHin:4,sonneKante:4,sonneEnde:4,eckenTausch:5,eckeDrehen:6,naechsteEcke:6,ende:6};
      const EINZELN={kreuz:1,eckeHin:1,kanteHin:1,sonneHin:1,sonneEnde:1,naechsteEcke:1,ende:1};
      for(const t of roh){const l=teile[teile.length-1];
        if(l&&l.art===t.art&&l.k===t.k&&t.art!=='kreuz'&&t.art!=='kreuzOben'&&t.art!=='sonneKante'&&(EINZELN[t.art]||l.muster.join()===t.m.join()&&t.f.slice().sort().join()===l.f.slice().sort().join())){l.m=EINZELN[t.art]?simp(l.m.concat(t.m)):l.m.concat(t.m);if(EINZELN[t.art])l.muster=l.m;else l.mal++;}
        else{const m=EINZELN[t.art]?simp(t.m):t.m;teile.push({st:ST7[t.art],art:t.art,k:t.k,f:t.f,lage:t.lage||'',muster:m,mal:1,m});}}
      return teile.filter(t=>t.m.length);}
    /* Zug als Buchstabe der Anleitung, wenn Seite ORD[k] vorne liegt: O U R L V H */
    const buchstabe=(m,k)=>{const i=ORD.indexOf(m[0]),z=i<0?m[0]:ORD[(i-k+4)%4];return {U:'O',D:'U',R:'R',L:'L',F:'V',B:'H'}[z]+(m[1]==="'"?'’':m[1]||'');};
    function simp(seq){const o=[];const val=m=>m.length>1?(m[1]==='2'?2:3):1;
      for(const m of seq){const l=o[o.length-1];if(l&&l[0]===m[0]){const v=(val(l)+val(m))%4;o.pop();if(v)o.push(m[0]+(v===1?'':v===2?'2':"'"));}else o.push(m);}
      return o;}
    return {solve,weg,buchstabe,G,simp,stage:c=>{let i=0;while(i<7&&G[i](c))i++;return i;}};
  })();
  g.WUERFEL = { CB, CBS };
})(typeof window !== 'undefined' ? window : globalThis);
