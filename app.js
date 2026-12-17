'use strict';
const formVideos = {
  "press": "I9UGs5ixSnk",
  "push": "WDIpL0pjun0",
  "row": "yl9mfRPICwk",
  "curl": "lDKwWXnzxDY",
  "hammer": "3Jg2F7DcEAc",
  "raise": "6a-sO62TN5E",
  "tri": "1Yv9K95xdWE",
  "wall": "jAUeJV4TCus",
  "squat": "Pw6x-xj7xow",
  "goblet": "JxhPHvR88rw",
  "split": "iYE6eIaL2G4",
  "reverse": "0SHCQLa-gms",
  "bridge": "R1OXPHRqehw",
  "calf": "cqDMYUaIXvw",
  "hip": "g9FtnmsIYgI",
  "clam": "Rh1DAGZTkBc",
  "heel": "UN2cAhJCWTE",
  "bird": "LaLKNS7mxrk",
  "march": "_Ox0N-Ab3Sc",
  "step": "mSX_hByjKFc",
  "scap": "dmj4HXLBtJg",
  "ankle": "CRgmHELYh3A",
  "breath": "9jpchJcKivk",
  "reach": "CC0Lbl5MRkI",
  "balance": "rjDSlhc3eE8",
  "side": "kXJlJcxVles",
  "marchiso": "0DsWtB2HR6U"
};
const $=id=>document.getElementById(id);
const localDate=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
const current=localDate(), todayIndex=plan.findIndex(d=>d.date===current), base=todayIndex<0?(current<plan[0].date?0:plan.length-1):todayIndex;
let active=base, month=plan[base].date.slice(0,7);
let log;try{log=JSON.parse(localStorage.getItem('home-reps-v1'))||{}}catch{log={}}
const persist=()=>{try{localStorage.setItem('home-reps-v1',JSON.stringify(log));}catch{}};
const fmt=new Intl.DateTimeFormat('en-US',{weekday:'long',month:'long',day:'numeric',timeZone:'UTC'});
const groups={Upper:'Upper body',Lower:'Lower body',Full:'Full body',Easy:'Active recovery'};
function calendar(){
 $('dec').setAttribute('aria-pressed',month==='2026-12');$('jan').setAttribute('aria-pressed',month==='2027-01');
 const grid=$('grid');grid.replaceChildren();
 const offset=(new Date(month+'-01T00:00:00Z').getUTCDay()+6)%7;
 for(let i=0;i<offset;i++)grid.append(document.createElement('span'));
 for(let i=1;i<=31;i++){const date=month+'-'+String(i).padStart(2,'0'), idx=plan.findIndex(d=>d.date===date);const b=document.createElement('button'); b.textContent=i;b.disabled=idx<0;if(idx>=0){b.setAttribute('aria-label',fmt.format(new Date(date))+(log[date]?.done?', done':''));b.setAttribute('aria-pressed',idx===active);b.dataset.today=date===current;b.dataset.done=!!log[date]?.done;b.onclick=()=>choose(idx,true);}grid.append(b);}
}
function progress(){let n=plan.filter(d=>log[d.date]?.done).length;$('count').textContent=n+' of 46 workouts';$('meter').value=n;}
function choose(i, scroll=false){
 active=Math.min(plan.length-1,Math.max(0,i)); const d=plan[active], v=videos[d.vid], easy=d.kind==='Easy';month=d.date.slice(0,7);
 $('date').textContent=fmt.format(new Date(d.date))+' · DAY '+(active+1)+' OF 46';$('title').textContent=d.title;$('level').textContent=groups[d.kind]+' · '+d.ex.length+' moves';
 $('prev').disabled=active===0;$('next').disabled=active===plan.length-1;
 $('vtitle').textContent=v[1];$('vmeta').textContent=v[2]+' · '+(d.vid===13?'Play the first 5–10 min':v[3]+' min video')+' · '+v[4];
 $('yt').href='https://www.youtube.com/watch?v='+v[0];$('play').textContent='Play here';$('player').hidden=true;$('player').replaceChildren();
 $('play').onclick=()=>{let p=$('player');if(!p.hidden){p.hidden=true;p.replaceChildren();$('play').textContent='Play here';return}let f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+v[0]+'?autoplay=1&playsinline=1';f.title=v[1];f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;p.append(f);p.hidden=false;$('play').textContent='Close player';};
 $('vnote').textContent=easy?'Keep it easy enough to chat. Five minutes counts.':'Start easy for 5–10 minutes. Step instead of jumping.'; 
 if(v[4]==='Dance'){let a=document.createElement('a');a.href='https://www.youtube.com/watch?v='+videos[3][0];a.target='_blank';a.rel='noopener noreferrer';a.textContent='Use the no-jump alternative';$('vnote').append(' ',a);}
 $('lift-title').textContent=easy?'Easy movement':'Your circuit';$('sets').textContent=easy?'1 gentle round':active<14?'1–2 sets each':'2 sets each';
 $('cue').textContent=easy?'Skip anything uncomfortable. Rest as needed.':'Rest 45–90 seconds between sets. Add reps first, not strain.';
 const list=$('exercises');list.replaceChildren();
 d.ex.forEach((key,j)=>{const m=moves[key], item=document.createElement('div'), ch=document.createElement('input'), col=document.createElement('div'), lab=document.createElement('label'), tip=document.createElement('p'), r=document.createElement('span');
 item.className='exercise';ch.type='checkbox';ch.id='rep-'+j;ch.checked=!!log[d.date]?.moves?.[key];lab.htmlFor=ch.id;lab.textContent=m[0];tip.textContent=m[1]+' · '+m[3];r.className='reps';r.textContent=m[2];col.append(lab,tip);
 const demo=document.createElement('a');demo.href='https://www.youtube.com/watch?v='+formVideos[key];demo.target='_blank';demo.rel='noopener noreferrer';demo.textContent='Watch form on YouTube';demo.setAttribute('aria-label','Watch '+m[0]+' form on YouTube (opens in a new tab)');col.append(demo);
 item.append(ch,col,r);list.append(item);
 ch.onchange=()=>{const a=log[d.date]??={};(a.moves??={})[key]=ch.checked;persist();};
 });
 const b=$('done');b.setAttribute('aria-pressed',!!log[d.date]?.done);b.textContent=log[d.date]?.done?'Done ✓ · Undo':'Mark workout done';b.onclick=()=>{const a=log[d.date]??={};a.done=!a.done;persist();choose(active);$('say').textContent=a.done?'Workout marked complete.':'Workout completion cleared.';b.focus();};
 calendar();progress();if(scroll) $('workout').scrollIntoView({block:'start'});
}
$('today').onclick=()=>choose(base,true);$('prev').onclick=()=>choose(active-1);$('next').onclick=()=>choose(active+1);
$('dec').onclick=()=>{month='2026-12';calendar()};$('jan').onclick=()=>{month='2027-01';calendar()};choose(base);
