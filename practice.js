import {bank,nextDrill,present,hasCards,domains,domainSize,inDomain} from './drills.js';
import {topics as topicInfo} from './taxonomy.js';
const blurbs=new Map(topicInfo.map(([k,,b])=>[k,b])), shorts=new Map([['all','All'],...topicInfo.map(([k,,,sh])=>[k,sh])]);
import {principles,dispositions} from './curation.js';
const root=document.querySelector('#taste-practice'), storage=document.querySelector('#taste-storage');
const key='taste-progress-v2', oldKey='taste-progress-v1';
const known=id=>bank.some(q=>q.id===id), topics=new Map(domains);
// log: question id -> {n: times answered, at: turn last answered, first: right first time?, miss: times missed}
const fresh=()=>({turn:0,domain:'all',log:{},retry:[],review:null});
const count=n=>Number.isSafeInteger(n)&&n>=0;
let state=fresh(), canSave=true;
const cleanRetry=list=>Array.isArray(list)?list.filter(r=>r&&known(r.id)&&Number.isSafeInteger(r.at)):[];
const cleanLog=log=>log&&typeof log==='object'?Object.fromEntries(Object.entries(log).filter(([id,e])=>known(id)&&e&&count(e.n)&&count(e.at)&&count(e.miss))):{};
try {
 // Older saves kept a position instead of a log. They keep their question count and revisit queue.
 const s=JSON.parse(localStorage.getItem(key)??localStorage.getItem(oldKey)??'null');
 if(s&&count(s.turn)) state={turn:s.turn,domain:topics.has(s.domain)?s.domain:'all',log:cleanLog(s.log),retry:cleanRetry(s.retry),review:known(s.review)?s.review:null};
} catch {canSave=false;}
// A link such as ./?q=simpson opens that question first.
const asked=new URLSearchParams(location.search).get('q'); let linked=known(asked)?asked:null;
const unlink=()=>{ if(linked){linked=null;history.replaceState(null,'',location.pathname);} };
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));canSave=true;}catch{canSave=false;}};
const el=(tag,cls,text)=>{ const n=document.createElement(tag); if(cls)n.className=cls; if(text!==undefined)n.textContent=text;return n;};
const svg=(tag,attrs,text)=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag); for(const [k,v] of Object.entries(attrs)) n.setAttribute(k,v); if(text!==undefined)n.textContent=text; return n;};
const TONES={ink:'var(--ds-ink)',ink2:'var(--ds-ink-2)',ink4:'var(--ds-ink-4)',page:'var(--ds-page)',raised:'var(--ds-raised)',hairline:'var(--ds-hairline)',accent:'#23493e',good:'#2d6a4f',bad:'#b3261e',warn:'#8a4f00',goodBg:'#dcebe2',badBg:'#f6dcd8',warnBg:'#f5e3c2'};
const tone=c=>TONES[c]??c, MONO='ui-monospace,SFMono-Regular,Consolas,monospace';
function shape(s){
 let n;
 if(s.t==='rect') n=svg('rect',{x:s.x,y:s.y,width:s.w,height:s.h,rx:s.r??0});
 else if(s.t==='text'){ n=svg('text',{x:s.x,y:s.y,'text-anchor':s.anchor??'start'},s.s); n.style.font=`${s.weight??500} ${s.size??15}px ${s.mono?MONO:'system-ui,sans-serif'}`; }
 else if(s.t==='line') n=svg('line',{x1:s.x1,y1:s.y1,x2:s.x2,y2:s.y2});
 else if(s.t==='circle') n=svg('circle',{cx:s.cx,cy:s.cy,r:s.r});
 else if(s.t==='path') n=svg('path',{d:s.d});
 else return null;
 const fill=s.fill??(s.t==='text'?'ink':s.t==='rect'||s.t==='circle'?'page':'none'), stroke=s.stroke??(s.t==='line'?'ink4':undefined);
 n.style.fill=tone(fill); if(stroke){n.style.stroke=tone(stroke);n.style.strokeWidth=s.sw??1.5;} if(s.dash)n.style.strokeDasharray=s.dash;
 return n;
}
function picker(){
 // Topic chips. Every topic stays visible: short names (full name in the tooltip), in one row on wider screens and a three-column grid on phones.
 const wrap=el('div','taste-topic'); wrap.setAttribute('role','group'); wrap.setAttribute('aria-label','Topic');
 for(const [k,v] of domains){
  const b=el('button','taste-chip'); b.type='button'; b.dataset.domain=k; if(blurbs.has(k))b.title=`${v}: ${blurbs.get(k)}`; b.setAttribute('aria-pressed',String(k===state.domain));
  b.append(el('span','taste-dot'),el('span',null,shorts.get(k)??v)); b.setAttribute('aria-label',v);
  b.addEventListener('click',()=>{
   if(k===state.domain) return;
   // A pending revisit goes back in the queue.
   const retry=[...state.retry]; if(state.review)retry.push({at:state.turn,id:state.review});
   unlink(); state={...state,domain:k,retry,review:null};save();render(true);
  });
  wrap.append(b);
 }
 return wrap;
}
function summary(){
 // What the learner has done so far, and which principles catch them out. Shown once there is enough to say.
 const box=el('section','taste-progress'), seen=bank.filter(q=>state.log[q.id]);
 if(seen.length<3){box.hidden=true;return box;}
 const first=seen.filter(q=>state.log[q.id].first).length, back=state.retry.length+(state.review?1:0);
 box.append(el('h2',null,'Your practice'));
 const bar=el('div','taste-progress-bar'), fill=el('span'); fill.style.width=`${seen.length/domainSize('all')*100}%`; bar.setAttribute('aria-hidden','true'); bar.append(fill);
 box.append(bar,el('p',null,`${seen.length} of ${domainSize('all')} questions seen. ${first} right first time.${back?` ${back} coming back.`:''}`));
 const misses=new Map(); for(const q of seen) if(state.log[q.id].miss) misses.set(q.principle,(misses.get(q.principle)??0)+1);
 const top=[...misses].sort((a,b)=>b[1]-a[1]).slice(0,3);
 if(top.length){
  const p=el('p');p.append(el('strong',null,'What catches you out: '));
  top.forEach(([id,n],i)=>{const a=el('a',null,principles[id][0]);a.href=`./why.html#${id}`;p.append(document.createTextNode(i?', ':''),a,document.createTextNode(` (${n})`));});
  p.append(document.createTextNode('.'));box.append(p);
 }
 return box;
}
function render(focus=false){
 const d=present(bank.find(q=>q.id===(linked??state.review))??nextDrill(state.log,state.domain),state.turn), revisit=!linked&&!!state.review;
 const judgment=d.correct===undefined, label=`Question ${state.turn+1}${revisit?' · Revisit':''}`;
 const head=el('section','taste-visual'); head.tabIndex=-1; head.setAttribute('aria-labelledby','taste-question');
 const kicker=el('div','taste-kicker'), topic=el('span','taste-tag'); topic.dataset.domain=d.domain; topic.append(el('span','taste-dot'),document.createTextNode(topics.get(d.domain)));
 const level=el('span','taste-level'); level.setAttribute('aria-label',`Level ${d.level} of 3`); for(let i=1;i<=3;i++)level.append(el('i',i<=d.level?'on':null)); level.append(el('span',null,`Level ${d.level}`));
 kicker.append(el('span','taste-count',label),topic,el('span','taste-skill',d.skill),level);
 const title=el('h2',null,d.q);title.id='taste-question';
 head.append(kicker,title);
 // A judgment question asks for a reason; it sits above the choices so you can write it before you commit.
 let textarea=null;
 if(d.why){const r=el('label','taste-reason',`${d.why} `);r.append(el('span',null,'(optional, before you pick)'));textarea=el('textarea');textarea.rows=2;textarea.maxLength=400;textarea.placeholder='One sentence is enough.';r.append(textarea);head.append(r);}
 // Scenes titled "A · …" whose letter is also a choice become the answer buttons themselves.
 const letterOf=s=>/^([A-D]) · (.*)$/.exec(s.title), cards=hasCards(d);
 const sceneFor=d.choices.map((c,i)=>cards?i:-1);
 const controls=[]; // one element per choice
 const scenes=el('div',`taste-scenes${d.scenes.length>1?' taste-multi':''}`);
 d.scenes.forEach((s,si)=>{
  const ci=sceneFor.indexOf(si), m=letterOf(s), desc=`${s.title}. ${s.art?s.alt:s.lines.join(' ')}`;
  const f=ci>=0?el('button','taste-scene taste-scene-pick'):el('figure','taste-scene');
  if(ci>=0){f.type='button';f.setAttribute('aria-label',`Choose ${desc}`);controls[ci]=f;}
  const h=s.art?s.h:134, img=svg('svg',{class:`taste-art${s.code?' taste-art-code':''}`,viewBox:`0 0 360 ${h}`});
  if(ci>=0)img.setAttribute('aria-hidden','true'); else {img.setAttribute('role','img');img.setAttribute('aria-label',desc);}
  img.append(svg('rect',{class:'taste-art-bg',width:360,height:h,rx:13}),svg('path',{class:'taste-art-rule',d:'M19 41h322'}));
  if(m) img.append(svg('circle',{class:'taste-art-badge',cx:29,cy:22,r:10,'aria-hidden':'true'}),svg('text',{class:'taste-art-letter',x:29,y:26.5,'text-anchor':'middle','aria-hidden':'true'},m[1]),svg('text',{class:'taste-art-label',x:46,y:27,'aria-hidden':'true'},m[2]));
  else img.append(svg('text',{class:'taste-art-label',x:19,y:27,'aria-hidden':'true'},s.title));
  const body=svg('g',{'aria-hidden':'true'});
  if(s.art) for(const a of s.art){const n=shape(a); if(n)body.append(n);}
  else s.lines.forEach((l,i)=>body.append(svg('text',{class:'taste-art-line',x:19,y:69+i*23},l)));
  img.append(body);f.append(img);scenes.append(f);
 });
 const rest=d.choices.map((c,i)=>i).filter(i=>!controls[i]);
 const options=el('div','taste-options'); options.setAttribute('role','group'); options.setAttribute('aria-labelledby','taste-question');
 options.dataset.count=rest.length; if(rest.some(i=>d.choices[i].label.length>10))options.dataset.long='';
 for(const i of rest){const b=el('button','taste-choice');b.type='button';b.append(el('span',null,d.choices[i].label));controls[i]=b;options.append(b);}
 const hint=el('p','taste-hint',rest.length===d.choices.length?'Pick one to see the feedback.':rest.length?'Tap a card or an option below to answer.':'Tap the card you choose.');
 const after=el('div','taste-after'), actions=el('div','taste-actions');
 let chosen=null;
 const choose=i=>{
  if(chosen!==null) return; chosen=i;
  const note=textarea?.value.trim(); textarea?.closest('label')?.remove(); hint.remove();
  controls.forEach((c,k)=>{c.disabled=true;c.setAttribute('aria-pressed',String(k===i));c.classList.add('taste-done');if(k===i)c.classList.add('taste-picked');});
  if(!judgment){controls[d.correct].classList.add('taste-right');if(i!==d.correct)controls[i].classList.add('taste-wrong');}
  const feedback=el('div',`taste-feedback ${judgment?'taste-fb-judge':i===d.correct?'taste-fb-right':'taste-fb-wrong'}`);feedback.tabIndex=-1;feedback.setAttribute('role','status');
  const call=!!d.shifts, right=d.choices[d.correct];
  feedback.append(el('h3',null,judgment?`You picked ${d.choices[i].label}. Something to weigh`:i===d.correct?(call?'That’s the strongest call':'That’s right'):(call?`A stronger call: ${right.label}`:`Not quite: the answer is ${right.label}`)),el('p',null,d.choices[i].feedback));
  if(!judgment&&i!==d.correct){const p=el('p');p.append(el('strong',null,`Why ${right.label} is stronger: `),document.createTextNode(right.feedback.replace(/^Strongest\.\s*/,'')));feedback.append(p);}
  if(d.shifts){const p=el('p');p.append(el('strong',null,'What would change the call: '),document.createTextNode(d.shifts));feedback.append(p);}
  const why=el('p');why.append(el('strong',null,'What to look for: '),document.createTextNode(d.takeaway));feedback.append(why);
  const month=new Date(`${d.reviewed}-01T00:00:00`).toLocaleDateString('en-GB',{month:'short',year:'numeric'});
  const meta=el('p','taste-meta taste-meta-top'), link=el('a',null,principles[d.principle][0]);link.href=`./why.html#${d.principle}`;
  meta.append(el('strong',null,'Principle: '),link,document.createTextNode('. '),el('strong',null,'Disposition: '),document.createTextNode(`${dispositions[d.disposition][0]}.`));
  const fresh=el('p','taste-meta',d.currency==='current'?`Current practice, last reviewed ${month}. Standards and tools here may change.`:'Timeless: the reasoning should hold as tools change.');
  d.sources.forEach(([l,url],k)=>{fresh.append(document.createTextNode(k?' · ':' Source: '));const a=el('a',null,l);a.href=url;a.target='_blank';a.rel='noopener noreferrer';fresh.append(a);});
  const share=el('a',null,'Link to this question');share.href=`./?q=${d.id}`;fresh.append(document.createTextNode(' '),share);
  feedback.append(meta,fresh);
  if(note){const p=el('p');p.append(el('strong',null,'Your reason: '),document.createTextNode(note));feedback.append(p);}
  // Record the answer now, so closing the page doesn't lose it. The saved turn moves on with it.
  const missed=!judgment&&i!==d.correct, was=state.log[d.id], turn=state.turn+1;
  const log={...state.log,[d.id]:{n:(was?.n??0)+1,at:turn,first:was?was.first:!missed,miss:(was?.miss??0)+(missed?1:0)}};
  let retry=linked===d.id?state.retry.filter(r=>r.id!==d.id):state.retry;
  // Each further miss waits longer, and a new question always comes between revisits, so practice keeps moving.
  if(missed&&!retry.some(r=>r.id===d.id))retry=[...retry,{at:turn+([4,12,30][log[d.id].miss-1]??60),id:d.id}];
  const due=revisit?undefined:retry.find(r=>r.at<=turn&&r.id!==d.id&&inDomain(r.id,state.domain));
  // A linked question can interrupt a revisit; that revisit is still waiting.
  const waiting=linked&&state.review&&state.review!==d.id?state.review:null;
  state={...state,turn,log,retry:waiting?retry:retry.filter(r=>r!==due),review:waiting??due?.id??null};
  save(); unlink(); const done=summary(); root.querySelector('.taste-progress').replaceWith(done);
  const next=el('button',null,'Next question'); next.type='button';
  next.addEventListener('click',()=>render(true));
  after.append(feedback);actions.replaceChildren(next);
  feedback.focus({preventScroll:true}); feedback.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'nearest'});
 };
 controls.forEach((c,i)=>c.addEventListener('click',()=>choose(i)));
 const question=el('section','taste-question'); question.append(scenes); if(rest.length)question.append(options); question.append(hint,after,actions);
 root.replaceChildren(picker(),head,question,summary());
 storage.textContent=canSave?'Progress stays on this browser.':'This browser isn’t saving progress. You can still practise on this page.';
 if(focus){head.focus({preventScroll:true});head.scrollIntoView({block:'start'});}
}
render();
