'use strict';
const ru=document.documentElement.lang==='ru', l=(en,rs)=>ru?rs:en;
const $=s=>document.querySelector(s);
const menu=$('.menu'),nav=$('#nav');
function toggle(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const copy=$('#copy');
if(copy){
 let reset,txt=copy.querySelector('span'),old=txt.textContent;
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(document.querySelector('link[rel=canonical]').href);txt.textContent=copy.dataset.done;clearTimeout(reset);reset=setTimeout(()=>txt.textContent=old,1800)}
  catch{window.prompt(old,location.href)}
 }
}
const colors=['#65efd0','#ff827d','#75bdff','#b29aff','#ffbf77'],[mint,salmon,blue,purple,gold]=colors;
const mono='Plex,monospace',grid='#2a3845',ink='#95a7b9';
const f=(n,d=2)=>n.toLocaleString(l('en-US','ru-RU'),{minimumFractionDigits:d,maximumFractionDigits:d}).replace('-','−');
const signed=(n,d=2)=>(n>0?'+':'')+f(n,d),fix=x=>Math.round(x*100)/100;
const svg=(w,h,s)=>'<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+s+'</svg>';
const rect=(x,y,w,h,c,o=1,r=0)=>'<rect x="'+fix(x)+'" y="'+fix(y)+'" width="'+fix(w)+'" height="'+fix(h)+'" fill="'+c+'" opacity="'+o+'" rx="'+r+'"/>';
const line=(x,y,X,Y,c=grid,o=1,d='')=>'<path d="M'+fix(x)+' '+fix(y)+'L'+fix(X)+' '+fix(Y)+'" stroke="'+c+'" opacity="'+o+'" stroke-dasharray="'+d+'"/>';
const path=(s,c,width,fill='none')=>'<path d="'+s+'" stroke="'+c+'" stroke-width="'+width+'" fill="'+fill+'" stroke-linejoin="round" stroke-linecap="round"/>';
const dot=(x,y,c,r=3)=>'<circle cx="'+fix(x)+'" cy="'+fix(y)+'" r="'+r+'" fill="'+c+'"/>';
const text=(x,y,t,c=ink,a='start',size=11)=>'<text x="'+fix(x)+'" y="'+fix(y)+'" font-family="'+mono+'" font-size="'+size+'" fill="'+c+'" text-anchor="'+a+'">'+t+'</text>';
const fill=(id,c,up=false)=>'<defs><linearGradient id="'+id+'" x1="0" y1="'+(up?1:0)+'" x2="0" y2="'+(up?0:1)+'"><stop stop-color="'+c+'" stop-opacity=".23"/><stop offset="100%" stop-color="'+c+'" stop-opacity=".005"/></linearGradient></defs>';
const model=['1 − ASK',l('L2 · price','L2 · цена'),l('L2 · 6 inputs','L2 · 6 полей'),'XGBoost','LightGBM'];
const titles=[[l('Cumulative','Накопительно'),l('Daily','По дням')],[l('Filled','Сделки'),l('All requests','Все запросы')],['Brier','Log loss'],[l('Cumulative','Накопительно'),l('By block','По блокам')]];
const legendNames=[[l('Proportional','Пропорционально'),l('Back-first','С конца очереди')],['Dublin VPS','AWS Ireland'],[l('Price baseline','База по цене'),l('Fitted model','Обученная модель')],[l('Net PnL','Чистый PnL')]];
const pair=[[mint,salmon],[blue,mint],[ink,purple],[gold]];
function points(id,mode){
 const a=series[id];
 if(id===1){
  const sums=[0,1].map(k=>a.reduce((t,r)=>t+r[1+mode+k*2],0));
  return a.map(r=>({x:r[0],label:r[0]+l(' ms',' мс'),v:sums.map((t,k)=>100*r[1+mode+k*2]/t),count:sums.map((t,k)=>r[1+mode+k*2])}))
 }
 if(id===2)return a.map((r,i)=>({x:i,label:model[i],v:[r[1+mode]]}));
 if(id===3){
  let y=0;return a.map(([x,n,win])=>({x,v:[mode?n:(y+=n)],label:l('Markets ','Рынки ')+(x-5)+'–'+x,win}))
 }
 let x=0,u=0,v=0,all=[];
 for(const [date,n,p,q] of a){
  x+=n;u+=p;v+=q;
  const label=new Date(date+'T12:00Z').toLocaleDateString(l('en-GB','ru-RU'),{day:'numeric',month:'short',timeZone:'UTC'});
  if(mode){
   let prev=all[all.length-1];
   if(prev?.label===label){prev.v[0]+=p;prev.v[1]+=q;prev.n+=n}
   else all.push({label,v:[p,q],n,x:all.length+1})
  }else all.push({label,v:[u,v],x})
 }
 return all
}
function plot(el,id,mode,mini=false){
 let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
 let a=points(id,mode),cs=pair[id],small=w<450,sz=small?10:11.5;
 let s='',pos=[],maxX=a[a.length-1].x;
 let L=mini?1:id===2?(small?94:134):small?32:42,R=mini?w-1:w-(id===0&&!mode?small?56:76:id===3&&!mode?62:14),T=mini?6:17,B=mini?h-6:h-31;
 const X=t=>L+(R-L)*t;
 const at=(x,y,values,tip)=>pos.push({x,y,values,tip});
 if(id===2){
  const left=mode?.51:.17,right=mode?.57:.194,base=X((a[0].v[0]-left)/(right-left));
  const Y=i=>T+(B-T)*(i+.5)/5;
  if(!mini){
   for(let j=0;j<=3;j++)s+=line(X(j/3),T,X(j/3),B,grid,.9,'3 4')+text(X(j/3),h-6,f(left+(right-left)*j/3,mode?2:3),ink,'middle',sz);
   s+=line(base,T,base,B,ink,1,'3 5')
  }
  for(let [i,r] of a.entries()){
   let y=Y(i),x=X((r.v[0]-left)/(right-left)),c=i===0?ink:purple;
   if(!mini)s+=text(0,y+4,r.label,'#c1cede','start',sz);
   if(!mini)s+=line(L,y,R,y,grid)+rect(Math.min(base,x),y-(mini?1:2),Math.abs(base-x),mini?2:4,c,.68)+dot(x,y,c,mini?3.5:5);
   if(mini){
    const gap=a[i].v[0]-a[0].v[0],lo=series[2][i][4],hi=series[2][i][5];
    const x0=X(.32+lo*23),x1=X(.32+hi*23),mid=X(.32+gap*23);
    if(i===0)s=line(X(.32),0,X(.32),h,ink,1,'4 4');
    s+=line(L,y,R,y,grid,.46)+rect(x0,y-5,x1-x0,10,purple,.12,3)+line(x0,y,x1,y,c)+line(x0,y-4,x0,y+4,c)+line(x1,y-4,x1,y+4,c)+dot(mid,y,c,3.7);
   }else{
    let end=x>R-75;
    s+=text(x+(end?-10:10),y-10,f(r.v[0],5),c,end?'end':'start',sz)
   }
   at(x,y,[[x,y,c]],'<strong>'+r.label+'</strong><div>Brier <b>'+f(series[2][i][1],5)+'</b></div><div>Log loss <b>'+f(series[2][i][2],5)+'</b></div><div>Δ Brier <b>'+signed(series[2][i][3],5)+'</b></div>')
  }
 }else{
  let raw=a.flatMap(r=>r.v),min=Math.min(0,...raw),max=Math.max(...raw),steps=[];
  if(id===1){min=0;max=Math.ceil(max/10)*10;for(let j=0;j<=max;j+=10)steps.push(j)}
  else if(id===0&&!mode){min=-150;max=100;steps=[-150,-100,-50,0,50,100]}
  else{
   let dy=[2,5,10,15,20,25,40,50,75,100,125,150,200].find(k=>(max-min)/k<=5);
   min=Math.floor(min/dy)*dy;max=Math.ceil(max/dy)*dy;
   for(let p=min;p<=max;p+=dy)steps.push(p)
  }
  if(mini&&id===3){min=Math.min(...raw)-5;max+=5}
  const Y=t=>B-(t-min)/(max-min)*(B-T),bar=(mode&&(id===0||id===3))||id===1;
  const xp=(r,i)=>bar?X((i+.5)/a.length):X(r.x/maxX);
  if(!mini){
   for(let z of steps)s+=line(L,Y(z),R,Y(z),z===0?'#526372':grid,z===0?1:.8,z===0?'':'3 4')+text(L-9,Y(z)+4,(z<0?'−'+(-z):z)+(id===1?'%':''),ink,'end',sz);
   const count=small?3:5;
   for(let i=0;i<=count;i++){
    let ix=Math.round(i*(a.length-1)/count);
    let x=X(i/count),label;
    if(id===1){x=xp(a[ix],ix);label=a[ix].x}
    else if(id===0&&mode){x=xp(a[ix],ix);label=a[ix].label}
    else{let tick=Math.round(i*maxX/count);if(id===0&&i<count)tick=i*(small?3000:1800);x=X(tick/maxX);label=f(tick,0)}
    s+=line(x,T,x,B,grid,.6,'2 5')+text(x,h-6,label,ink,i===0?'start':i===count?'end':'middle',sz)
   }
  }else{
    for(let j=1;j<4;j++)s+=line(0,h*j/4,w,h*j/4,grid,.65,'3 4')
  }
  for(let [k,c] of cs.entries()){
   if(bar){
    const bw=(R-L)/a.length;
    a.forEach((r,i)=>{
     const x=xp(r,i),y=Y(r.v[k]),base=Y(0),wd=cs.length===1?.69:mode&&id===0?.41:.79;
     s+=rect(x+bw*((id===0?(k-.5)*.45:0)-wd/2),Math.min(y,base),Math.max(1,bw*wd),Math.abs(y-base),id===3&&r.v[k]<0?salmon:c,mini?.89:.91,Math.min(bw/7,1.7))
    })
   }else{
    let d='M'+L+' '+fix(Y(0))+a.map((r,i)=>'L'+fix(xp(r,i))+' '+fix(Y(r.v[k]))).join('');
    let uid=(mini?'sm':'ch')+id+k;
    let y=Y(a[a.length-1].v[k]);
    s+=fill(uid,c,k===1)+path(d+'L'+R+' '+fix(Y(0))+'Z','none',0,'url(#'+uid+')')+path(d,c,mini?1.9:2.25);
    if(!mini){
     const n=a[a.length-1].v[k],size=small?10.5:12.5;
     s+=dot(R,y,c,7).replace('circle','circle opacity=".15"')+dot(R,y,c,3.7)+text(R+8,y+4,signed(n),c,'start',size)
    }
   }
  }
  if(!mini)a.forEach((r,i)=>{
    const x=xp(r,i),y=Y(r.v[0]),label=r.label+(id===0?' · '+f(mode?r.n:r.x,0)+l(' markets',' рынков'):'');
    let tip='<strong>'+label+'</strong>';
    cs.forEach((c,k)=>{
     let v=id===1?f(r.v[k],1)+'% ('+r.count[k]+')':signed(r.v[k]);
     tip+='<div><span>'+legendNames[id][k]+'</span><b style="color:'+c+'">'+v+'</b></div>'
    })
    if(id===3)tip+='<div>'+l('Wins in block','Побед в группе')+' <b>'+r.win+'/6</b></div>';
    at(x,y,cs.map((c,k)=>[x,Y(r.v[k]),c]),tip)
  })
 }
 el.innerHTML=svg(w,h,s+'<g class="cursor"></g>');
 if(mini)return;
 let g=el.parentElement,tip=g.querySelector('.tip'),cursor=g.querySelector('.cursor'),sr=g.querySelector('.sr'),cur=-1;
 function hide(){tip.hidden=true;cursor.innerHTML='';cur=-1}
 function show(i,say=false){
   let row=pos[i];cur=i;
   cursor.innerHTML=(id===2?line(L,row.y,R,row.y,ink,.75,'4 3'):line(row.x,T,row.x,B,ink,.9,'4 4'))+row.values.map(([x,y,c])=>dot(x,y,'#08101a',5.4)+dot(x,y,c,3.5)).join('');
   tip.innerHTML=row.tip;tip.hidden=false;
   let tw=tip.offsetWidth,th=tip.offsetHeight;
   tip.style.left=Math.max(0,Math.min(w-tw,row.x+tw+16>w?row.x-tw-12:row.x+12))+'px';
   tip.style.top=Math.max(0,Math.min(h-th,row.y-th*.5))+'px';
   if(say)sr.textContent=tip.innerText
 }
 const select=e=>{
   let r=g.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
   let dist=j=>id===2?Math.abs(pos[j].y-y):Math.abs(pos[j].x-x);
   show(pos.reduce((best,p,j)=>dist(j)<dist(best)?j:best,0))
 };
 g.onpointermove=select;g.onpointerdown=select;
 g.onpointerleave=e=>{if(e.pointerType!=='touch')hide()};g.onblur=hide;
 g.onkeydown=e=>{
  if(e.key==='Escape')hide();
  let delta={ArrowRight:1,ArrowDown:1,ArrowUp:-1,ArrowLeft:-1,Home:-1e6,End:1e6}[e.key];
  if(delta){e.preventDefault();show(Math.max(0,Math.min(pos.length-1,cur+delta)),true)}
 };
 hide()
}
const chart=$('.chart'),id=+chart.dataset.i,box=$('.canvas'),buttons=$('.switch'),legend=$('.legend');
let mode=0;
function render(){
 buttons.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===mode)));
 let names=[...legendNames[id]],colors=[...pair[id]];
 if(id===3&&mode){names=[l('Positive','Плюс'),l('Negative','Минус')];colors.push(salmon)}
 legend.innerHTML=names.map((v,i)=>'<span><i style="background:'+colors[i]+'"></i>'+v+'</span>').join('');
 plot(box,id,mode);
}
titles[id].forEach((v,j)=>{let b=document.createElement('button');b.textContent=v;b.onclick=()=>{mode=j;render()};buttons.append(b)});
const obs=new ResizeObserver(entries=>entries.forEach(({target})=>{if(target===box)render();else plot(target,+target.dataset.i,0,true)}));
obs.observe(box);document.querySelectorAll('.spark').forEach(el=>obs.observe(el));
render();